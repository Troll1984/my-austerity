import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

import {
    getFirebaseAccessToken,
    sendFirebaseNotification
} from '../_shared/firebase.ts';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-cron-secret',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const projectId = Deno.env.get('FIREBASE_PROJECT_ID')!;

const supabase = createClient(supabaseUrl, serviceRoleKey);

// Получаем местную дату и время пользователя
function getLocalDateTime(timezone: string) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    });

    const parts = formatter.formatToParts(new Date());

    const values: Record<string, string> = {};

    for (const part of parts) {
        values[part.type] = part.value;
    }

    return {
        date: `${values.year}-${values.month}-${values.day}`,
        time: `${values.hour}:${values.minute}`
    };
}

Deno.serve(async (req) => {

    if (req.method === 'OPTIONS') {
        return new Response('ok', {
            headers: corsHeaders
        });
    }

    if (req.method !== 'POST') {
        return new Response('Method not allowed', {
            status: 405,
            headers: corsHeaders
        });
    }

    const cronSecret = Deno.env.get('CRON_SECRET');
    const providedSecret = req.headers.get('x-cron-secret');

    if (!cronSecret || providedSecret !== cronSecret) {
        return new Response(
            JSON.stringify({ error: 'Unauthorized' }),
            {
                status: 401,
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );
    }

    try {
        const { dry_run = false } = await req.json().catch(() => ({}));

        if (typeof dry_run !== 'boolean') {
            return new Response('Invalid dry_run value', {
                status: 400,
                headers: corsHeaders
            });
        }

        // Получаем настройки пользователей
        const { data: settings, error: settingsError } = await supabase
            .from('user_notification_settings')
            .select('user_id, push_enabled, reminder_time, timezone')
            .eq('push_enabled', true);

        if (settingsError) throw settingsError;

        if (!settings || settings.length === 0) {
            return Response.json(
                { success: true, message: 'No enabled notifications', processed: 0 },
                { headers: corsHeaders }
            );
        }

        const accessToken = await getFirebaseAccessToken();

        let sent = 0;
        let failed = 0;
        let skipped = 0;
        let devicesSent = 0;

        for (const setting of settings) {
            try {
                const timezone = setting.timezone || 'Europe/Kyiv';
                const local = getLocalDateTime(timezone);

                // Проверяем, наступило ли время напоминания
                if (local.time < String(setting.reminder_time).slice(0, 5)) {
                    continue;
                }

                // Проверяем, не отправляли ли уже сегодня
                const { data: existingLog, error: logCheckError } = await supabase
                    .from('push_notification_logs')
                    .select('id')
                    .eq('user_id', setting.user_id)
                    .eq('notification_type', 'daily_reminder')
                    .eq('notification_date', local.date)
                    .maybeSingle();

                if (logCheckError) throw logCheckError;

                if (existingLog) {
                    skipped++;
                    continue;
                }

                // Получаем устройства пользователя
                const { data: devices, error: devicesError } = await supabase
                    .from('user_push_tokens')
                    .select('id, token')
                    .eq('user_id', setting.user_id);

                if (devicesError) throw devicesError;

                if (!devices || devices.length === 0) {
                    skipped++;
                    continue;
                }

                // Режим проверки: ничего не отправляем и не записываем
                if (dry_run) {
                    sent++;
                    devicesSent += devices.length;
                    continue;
                }

                // Создаём запись до отправки.
                // UNIQUE защищает от параллельных повторных запусков.
                const { data: claim, error: claimError } = await supabase
                    .from('push_notification_logs')
                    .insert({
                        user_id: setting.user_id,
                        notification_type: 'daily_reminder',
                        notification_date: local.date,
                        status: 'processing'
                    })
                    .select('id')
                    .single();

                if (claimError) {
                    if (claimError.code === '23505') {
                        skipped++;
                        continue;
                    }

                    throw claimError;
                }

                let deviceSuccess = 0;
                const invalidIds: string[] = [];

                for (const device of devices) {
                    const response = await sendFirebaseNotification(
                        accessToken,
                        projectId,
                        device.token,
                        'Askeza 🔔',
                        'Не забудьте сегодня выполнить свою аскезу!',
                        'https://www.my-askesa.com'
                    );

                    if (response.ok) {
                        deviceSuccess++;
                        devicesSent++;
                    } else {
                        const errorData = await response.json();

                        const errorCode = errorData?.error?.details?.find(
                            (item: { errorCode?: string }) => item.errorCode
                        )?.errorCode;

                        if (
                            errorCode === 'UNREGISTERED' ||
                            response.status === 404
                        ) {
                            invalidIds.push(device.id);
                        }

                        console.error(
                            'FCM delivery failed:',
                            response.status,
                            errorData?.error?.status
                        );
                    }
                }

                // Удаляем недействительные токены
                if (invalidIds.length > 0) {
                    await supabase
                        .from('user_push_tokens')
                        .delete()
                        .in('id', invalidIds);
                }

                if (deviceSuccess > 0) {
                    await supabase
                        .from('push_notification_logs')
                        .update({
                            status: 'sent',
                            sent_at: new Date().toISOString()
                        })
                        .eq('id', claim.id);

                    sent++;
                } else {
                    // Если отправка не удалась, разрешаем повторную попытку
                    await supabase
                        .from('push_notification_logs')
                        .delete()
                        .eq('id', claim.id);

                    failed++;
                }

            } catch (userError) {
                console.error(
                    'User reminder error:',
                    setting.user_id,
                    userError
                );
                failed++;
            }
        }

        return Response.json(
            {
                success: true,
                dry_run,
                processed: settings.length,
                sent,
                failed,
                skipped,
                devicesSent
            },
            { headers: corsHeaders }
        );

    } catch (error) {
        console.error('Daily reminders error:', error);

        return Response.json(
            {
                success: false,
                error: 'Daily reminders processing failed'
            },
            {
                status: 500,
                headers: corsHeaders
            }
        );
    }
});