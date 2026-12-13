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

export async function getFirebaseAccessToken(): Promise<string> {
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
        console.error('Firebase authentication failed:', result);
        throw new Error('Firebase authentication failed');
    }

    return result.access_token;
}

export async function sendFirebaseNotification(
    accessToken: string,
    projectId: string,
    token: string,
    title: string,
    body: string,
    url = '/'
): Promise<Response> {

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
                    token,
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