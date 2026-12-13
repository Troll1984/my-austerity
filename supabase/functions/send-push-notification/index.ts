import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers':
        'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

// Base64 URL encoding
function base64url(data: Uint8Array): string {
    let binary = '';

    data.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary)
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

// Создание Firebase Access Token
async function getFirebaseAccessToken(): Promise<string> {

    const clientEmail = Deno.env.get('FIREBASE_CLIENT_EMAIL');
    const privateKey = Deno.env.get('FIREBASE_PRIVATE_KEY');

    if (!clientEmail || !privateKey) {
        throw new Error('Firebase credentials are missing');
    }

    const now = Math.floor(Date.now() / 1000);

    const header = {
        alg: 'RS256',
        typ: 'JWT'
    };

    const payload = {
        iss: clientEmail,
        scope: 'https://www.googleapis.com/auth/firebase.messaging',
        aud: 'https://oauth2.googleapis.com/token',
        iat: now,
        exp: now + 3600
    };

    const encodedHeader = base64url(
        new TextEncoder().encode(JSON.stringify(header))
    );

    const encodedPayload = base64url(
        new TextEncoder().encode(JSON.stringify(payload))
    );

    const unsignedToken = `${encodedHeader}.${encodedPayload}`;

    const pem = privateKey.replace(/\\n/g, '\n');

    const pemContents = pem
        .replace('-----BEGIN PRIVATE KEY-----', '')
        .replace('-----END PRIVATE KEY-----', '')
        .replace(/\s/g, '');

    const binaryKey = Uint8Array.from(
        atob(pemContents),
        char => char.charCodeAt(0)
    );

    const cryptoKey = await crypto.subtle.importKey(
        'pkcs8',
        binaryKey.buffer,
        {
            name: 'RSASSA-PKCS1-v1_5',
            hash: 'SHA-256'
        },
        false,
        ['sign']
    );

    const signature = await crypto.subtle.sign(
        'RSASSA-PKCS1-v1_5',
        cryptoKey,
        new TextEncoder().encode(unsignedToken)
    );

    const jwt = `${unsignedToken}.${base64url(new Uint8Array(signature))}`;

    const response = await fetch(
        'https://oauth2.googleapis.com/token',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
                assertion: jwt
            })
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error('Firebase authentication failed');
    }

    return result.access_token;
}

// Отправка одного уведомления
async function sendFirebaseNotification(
    accessToken: string,
    projectId: string,
    token: string,
    title: string,
    body: string,
    url: string
) {

    return await fetch(
        `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`,
        {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: {
                    token: token,

                    notification: {
                        title,
                        body
                    },

                    webpush: {
                        fcmOptions: {
                            link: url
                        },

                        notification: {
                            icon: '/favicon.ico'
                        }
                    }
                }
            })
        }
    );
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

    try {

        const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
        const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

        const adminEmail = Deno.env.get('ADMIN_EMAIL')?.trim().toLowerCase();

        const projectId = Deno.env.get('FIREBASE_PROJECT_ID');

        if (!adminEmail || !projectId) {
            throw new Error('Server configuration is incomplete');
        }

        // Проверяем авторизацию пользователя
        const authHeader = req.headers.get('Authorization');

        if (!authHeader?.startsWith('Bearer ')) {
            return new Response('Unauthorized', {
                status: 401,
                headers: corsHeaders
            });
        }

        const authClient = createClient(
            supabaseUrl,
            anonKey,
            {
                global: {
                    headers: {
                        Authorization: authHeader
                    }
                }
            }
        );

        const {
            data: { user },
            error: authError
        } = await authClient.auth.getUser();

        if (authError || !user || !user.email_confirmed_at) {
            return new Response('Unauthorized', {
                status: 401,
                headers: corsHeaders
            });
        }

        // Проверяем администратора
        if (user.email?.toLowerCase() !== adminEmail) {
            return new Response('Forbidden', {
                status: 403,
                headers: corsHeaders
            });
        }

        // Получаем сообщение
        const { title, body, url = '/' } = await req.json();

        if (
            typeof title !== 'string' ||
            typeof body !== 'string' ||
            !title.trim() ||
            !body.trim() ||
            title.length > 100 ||
            body.length > 500
        ) {
            return new Response('Invalid notification data', {
                status: 400,
                headers: corsHeaders
            });
        }

        // Получаем устройства
        const adminClient = createClient(
            supabaseUrl,
            serviceRoleKey
        );

        const { data: devices, error: devicesError } = await adminClient
            .from('user_push_tokens')
            .select('id, token');

        if (devicesError) {
            throw devicesError;
        }

        if (!devices || devices.length === 0) {
            return new Response(
                JSON.stringify({
                    success: true,
                    sent: 0,
                    message: 'No registered devices'
                }),
                {
                    headers: {
                        ...corsHeaders,
                        'Content-Type': 'application/json'
                    }
                }
            );
        }

        // Получаем Firebase Access Token
        const accessToken = await getFirebaseAccessToken();

        let sent = 0;
        let failed = 0;
        const invalidIds: string[] = [];

        // Отправляем уведомления
        for (const device of devices) {

            const response = await sendFirebaseNotification(
                accessToken,
                projectId,
                device.token,
                title.trim(),
                body.trim(),
                url
            );

            if (response.ok) {
                sent++;
            } else {
                failed++;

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
            await adminClient
                .from('user_push_tokens')
                .delete()
                .in('id', invalidIds);
        }

        return new Response(
            JSON.stringify({
                success: true,
                total: devices.length,
                sent,
                failed,
                removedInvalidTokens: invalidIds.length
            }),
            {
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );

    } catch (error) {

        console.error('Push notification error:', error);

        return new Response(
            JSON.stringify({
                success: false,
                error: 'Notification sending failed'
            }),
            {
                status: 500,
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );
    }
});