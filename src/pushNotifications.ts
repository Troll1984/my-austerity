import { getToken } from 'firebase/messaging';

import { messagingPromise, VAPID_KEY } from './firebase';
import { supabase } from './supabase';

export async function enablePushNotifications() {
    try {
        // 1. Проверяем поддержку уведомлений
        if (!('Notification' in window)) {
            throw new Error('Ваш браузер не поддерживает уведомления');
        }

        if (!('serviceWorker' in navigator)) {
            throw new Error('Service Worker не поддерживается');
        }

        if (!window.isSecureContext) {
            throw new Error('Для уведомлений требуется HTTPS');
        }

        // 2. Проверяем авторизацию
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            throw new Error('Пользователь не авторизован');
        }

        // 3. Запрашиваем разрешение
        const permission = await Notification.requestPermission();

        if (permission !== 'granted') {
            console.log('Пользователь не разрешил уведомления');
            return null;
        }

        // 4. Получаем Firebase Messaging
        const messaging = await messagingPromise;

        if (!messaging) {
            throw new Error('Firebase Messaging недоступен');
        }

        // 5. Регистрируем Service Worker
        const registration = await navigator.serviceWorker.register(
            '/firebase-messaging-sw.js'
        );

        await navigator.serviceWorker.ready;

        // 6. Получаем FCM-токен
        const token = await getToken(messaging, {
            vapidKey: VAPID_KEY,
            serviceWorkerRegistration: registration
        });

        if (!token) {
            throw new Error('Не удалось получить FCM-токен');
        }

        // 7. Сохраняем токен через Edge Function
            const { data, error } = await supabase.functions.invoke(
                'register-push-token',
                {
                    body: {
                        token,
                        platform: 'web'
                    }
                }
            );

            if (error) {
                throw error;
            }

            if (!data?.success) {
                throw new Error(data?.error || 'Не удалось сохранить FCM-токен');
            }

        console.log('Push-уведомления успешно подключены!');

        return token;

    } catch (error) {
        console.error('Ошибка подключения уведомлений:', error);
        return null;
    }
}