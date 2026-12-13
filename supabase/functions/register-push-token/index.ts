import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers':
        'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    if (req.method !== 'POST') {
        return new Response(
            JSON.stringify({ error: 'Method not allowed' }),
            {
                status: 405,
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );
    }

    try {
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

        const authorization = req.headers.get('Authorization');

        if (!authorization?.startsWith('Bearer ')) {
            throw new Error('Authorization required');
        }

        const jwt = authorization.replace('Bearer ', '');

        const supabase = createClient(
            supabaseUrl,
            serviceRoleKey,
            {
                auth: {
                    autoRefreshToken: false,
                    persistSession: false
                }
            }
        );

        // Проверяем настоящего пользователя
        const {
            data: { user },
            error: authError
        } = await supabase.auth.getUser(jwt);

        if (authError || !user) {
            throw new Error('Invalid user session');
        }

        const { token, platform } = await req.json();

        if (
            typeof token !== 'string' ||
            !token.trim() ||
            token.length > 4096
        ) {
            throw new Error('Invalid FCM token');
        }

        if (platform !== 'web') {
            throw new Error('Invalid platform');
        }

        // Сохраняем токен от имени проверенного пользователя
        const { error: saveError } = await supabase
            .from('user_push_tokens')
            .upsert({
                user_id: user.id,
                token: token.trim(),
                platform: platform,
                updated_at: new Date().toISOString()
            }, {
                onConflict: 'token'
            });

        if (saveError) {
            throw saveError;
        }

        return new Response(
            JSON.stringify({
                success: true,
                message: 'Push token registered'
            }),
            {
                status: 200,
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );

    } catch (error) {
        console.error('Push registration error:', error);

        return new Response(
            JSON.stringify({
                error: error instanceof Error
                    ? error.message
                    : 'Internal server error'
            }),
            {
                status: 400,
                headers: {
                    ...corsHeaders,
                    'Content-Type': 'application/json'
                }
            }
        );
    }
});