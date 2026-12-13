importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
apiKey: "AIzaSyBjoSKWcVb0aAD52oCzkwT5gZ08sXpHYHg",
authDomain: "askeza-1aea0.firebaseapp.com",
projectId: "askeza-1aea0",
storageBucket: "askeza-1aea0.firebasestorage.app",
messagingSenderId: "117727124570",
appId: "1:117727124570:web:444b7947a647cec87acc63"
});

const messaging = firebase.messaging();

// Обработка фоновых уведомлений
messaging.onBackgroundMessage((payload) => {
console.log('[firebase-messaging-sw.js] Background message:', payload);

// Уведомления с notification Firebase показывает автоматически.
// Для data-only сообщений создаём уведомление самостоятельно.
if (!payload.notification) {
    const title = payload.data?.title || 'Askeza';

    const options = {
        body: payload.data?.body || 'У вас новое уведомление',
        icon: '/favicon.ico',
        data: {
            url: payload.data?.url || '/'
        }
    };

    self.registration.showNotification(title, options);
}

});

// Обработка нажатия на уведомление
self.addEventListener('notificationclick', (event) => {
event.notification.close();

const url = event.notification.data?.url || '/';

event.waitUntil(
    clients.matchAll({
        type: 'window',
        includeUncontrolled: true
    }).then((windowClients) => {
        for (const client of windowClients) {
            if ('focus' in client) {
                client.navigate(url);
                return client.focus();
            }
        }

        return clients.openWindow(url);
    })
);

});