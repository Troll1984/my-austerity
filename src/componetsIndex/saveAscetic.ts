import {  getForm } from '../componetsOur/dom';
import { supabase } from '../supabase';
import '../componetsOur/lang';
//Выключатель света



function openGuestRegistrationModal(): void {
    const shouldRegister = confirm(
        'Ви вже створили одну аскезу. Щоб створювати більше аскез, зареєструйтеся. Перейти до реєстрації?'
    );

    if (shouldRegister) {
        window.dispatchEvent(new CustomEvent('openGuestRegistration'));
    }
}
// Код для сохранения
const formAscetic = getForm('#form-ascetic');

formAscetic.addEventListener('submit', async (event) => {
    event.preventDefault();

    let formData = new FormData(formAscetic);
    let nameAscetic = String(formData.get('name')) ?? '';
    let timeAscetic = String(formData.get('time')) ?? '';
    let resultAscetic = String(formData.get('result')) ?? '';

    // Проверяем заполнение полей
    if (!nameAscetic || !timeAscetic || !resultAscetic) {
        alert('Заполни все поля!');
        return;
    }

    // Проверяем, что выбраны обе даты
    let dates = timeAscetic.split(' to ');
  
    if (dates.length !== 2 || !dates[0] || !dates[1]) {
        alert('Выбери дату начала и окончания аскезы!');
        return;
    }

    // Проверяем корректность диапазона
    function parseDate(value: string): Date | null {
        let [day, month, year] = value.split('.').map(Number);
        let date = new Date(year, month - 1, day);

        if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
            return null;
        }
        return date;
    }
    let startDate = parseDate(dates[0]);
    let endDate = parseDate(dates[1]);
    if (!startDate || !endDate || endDate < startDate) {
        alert('Виберіть коректний період аскези!');
        return;
    }
    // Запрещаем начинать аскезу в прошлом
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    if (startDate < today) {
        alert('Дата початку не може бути в минулому!');
        return;
    }
    // Создаём аскезу только после успешных проверок
 try {
   // Проверяем существующую сессию
const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

if (sessionError) throw sessionError;

let session = sessionData.session;

// Если сессии нет — создаём гостевой аккаунт
if (!session) {

    const { data: anonymousData, error: anonymousError } =
        await supabase.auth.signInAnonymously();

    if (anonymousError) throw anonymousError;

    if (!anonymousData.session) {
        throw new Error('Не вдалося створити гостьову сесію.');
    }

    session = anonymousData.session;

    console.log('Создан новый гостевой аккаунт:', session.user.id);
}

// Получаем пользователя
const user = session.user;

// Обновляем активность гостя
if (user.is_anonymous) {
    const { error: activityError } = await supabase.rpc(
        'touch_guest_activity'
    );

    if (activityError) {
        console.error(
            'Ошибка обновления активности гостя:',
            activityError
        );
    }
}

    if (user.is_anonymous) {

        const { count, error: countError } = await supabase
            .from('ascetics')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id);

        if (countError) throw countError;

        if (count !== 0) {
            openGuestRegistrationModal();
            return;
        }
    }


    // Шифруем данные аскезы
    const { data: encryptionData, error: encryptionError } =
        await supabase.functions.invoke('smooth-worker', {
            body: {
                action: 'encrypt',
                data: {
                    name: nameAscetic,
                    duration: timeAscetic,
                    expected_result: resultAscetic,
                    completed_days: [],
                    status: 'active'
                }
            }
        });
        console.log('Результат шифрования:', encryptionData);
console.log('Ошибка шифрования:', encryptionError);

    if (encryptionError) throw encryptionError;

    // Сохраняем зашифрованные данные в Supabase
    const { error: insertError } = await supabase
        .from('ascetics')
        .insert({
            user_id: user.id,
            encrypted_data: encryptionData.encrypted_data,
            encryption_version: 1
        });

    if (insertError) throw insertError;

    window.location.href = './ascetic.html';

} catch (error) {
    console.error('Помилка збереження аскези:', error);

    const errorMessage =
        error instanceof Error
            ? error.message
            : String((error as { message?: string })?.message ?? '');

  // Гостьовий акаунт досяг ліміту
if (errorMessage.includes('Гостьовий акаунт може створити лише одну аскезу.')) {
    openGuestRegistrationModal();
    return;
}

// Безкоштовний акаунт досяг ліміту
if (errorMessage.includes('Безкоштовний акаунт може мати максимум 5 аскез. Щоб створювати більше, перейдіть на Premium.')) {
    alert('Ви досягли ліміту безкоштовної версії — 5 аскез. Щоб створювати більше, перейдіть на Premium.');
    return;
}

    alert('Не вдалося зберегти аскезу. Спробуйте ще раз.');
}
});
