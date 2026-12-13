import { initializeApp } from 'firebase/app';
import { getMessaging, isSupported } from 'firebase/messaging';

// Конфигурация Firebase
const firebaseConfig = {
    apiKey: "AIzaSyBjoSKWcVb0aAD52oCzkwT5gZ08sXpHYHg",
    authDomain: "askeza-1aea0.firebaseapp.com",
    projectId: "askeza-1aea0",
    storageBucket: "askeza-1aea0.firebasestorage.app",
    messagingSenderId: "117727124570",
    appId: "1:117727124570:web:444b7947a647cec87acc63"
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// VAPID-ключ для Web Push
export const VAPID_KEY = "BB_sIprUwMgjNdaeh-uA-TovEVT_md2Dbqf6Qq3Zt5RX1EqfMhdqfq2tzGPnxNMOravetjoWbJIQOke8klkBYqQ";

// Проверка поддержки Firebase Messaging
export const messagingPromise = isSupported().then((supported) => {
    if (!supported) {
        console.warn('Firebase Messaging не поддерживается браузером');
        return null;
    }

    return getMessaging(app);
});

export default app;