import { supabase } from '../supabase';
import { signOut } from './auth';
import {returnToOurMenu} from '../mainPanels/buttons';
const subscrip = document.querySelector<HTMLElement>('.subscrip');




// Смена никнейма
const nicknameChange = document.querySelector<HTMLElement>('#nickname-change');
nicknameChange?.addEventListener('click', async () => {
    try {
        // Получаем текущего пользователя
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user || user.is_anonymous || !user.email_confirmed_at) {
            alert('Необхідно увійти в підтверджений обліковий запис.');
            return;
        }
        // Запрашиваем новый никнейм
        const newNickname = prompt('Введіть новий нікнейм (від 3 до 20 символів):');
        if (newNickname === null) return;
        const cleanNickname = newNickname.trim();
        // Проверяем длину
        if (cleanNickname.length < 3 || cleanNickname.length > 20) {
            alert('Нікнейм повинен містити від 3 до 20 символів.');
            return;
        }
        // Обновляем никнейм в Auth metadata
        const { error: metadataError } = await supabase.auth.updateUser({
            data: { nickname: cleanNickname }
        });
        if (metadataError) {
            console.error('Ошибка обновления никнейма:', metadataError);
            alert('Не вдалося змінити нікнейм.');
            return;
        }
        // Обновляем никнейм в profiles
        const { error: profileError } = await supabase
            .from('profiles')
            .update({ nickname: cleanNickname })
            .eq('user_id', user.id);
        if (profileError) {
            console.error('Ошибка обновления профиля:', profileError);
            alert('Не вдалося оновити профіль.');
            return;
        }
        window.location.reload();
        alert('Нікнейм успішно змінено!');
    } catch (error) {
        console.error('Ошибка смены никнейма:', error);
        alert('Сталася помилка під час зміни нікнейму.');
    }
});



//Выход из акаунта
const logoutButton = document.querySelector<HTMLLIElement>('#logout-account');

logoutButton?.addEventListener('click', async () => {

    const confirmed = confirm('Ви впевнені, що хочете вийти з облікового запису?');
    if (!confirmed || !subscrip) return;
    logoutButton.style.pointerEvents = 'none';
    logoutButton.style.opacity = '0.5';
    returnToOurMenu()
   
    try {
        await signOut();
        alert('Ви успішно вийшли з облікового запису.');
    } catch (error) {
        console.error('Logout error:', error);
        alert('Не вдалося вийти з облікового запису.');
    } finally {
        logoutButton.style.pointerEvents = '';
        logoutButton.style.opacity = '';
    }
});
//Удаление акаунта
const deleteButton = document.querySelector<HTMLLIElement>('#delete-account');

deleteButton?.addEventListener('click', async () => {
    const confirmed = confirm('Ви впевнені, що хочете видалити обліковий запис?\n\n' + 'Усі ваші аскези та особисті дані будуть видалені без можливості відновлення.');
    if (!confirmed) return;
    deleteButton.style.pointerEvents = 'none';
    deleteButton.style.opacity = '0.5';
      returnToOurMenu()
    try {
        // Вызываем серверную функцию удаления
        const { data, error } = await supabase.functions.invoke('delete-account');
        if (error) {
            throw error;
        }
        if (!data?.success) {
            throw new Error(data?.error || 'Не вдалося видалити обліковий запис.');
        }
        alert('Ваш обліковий запис успішно видалено.');
        // Очищаем локальную сессию без повторного обращения
        // к серверу авторизации
        const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
        if (signOutError) {
            console.error('Session cleanup error:', signOutError);
        }
        // Возвращаемся на главную страницу
        window.location.href = './index.html';
    } catch (error) {
        console.error('Account deletion error:', error);
        alert(
            error instanceof Error ? 'Помилка видалення: ' + error.message : 'Не вдалося видалити обліковий запис.');
        deleteButton.style.pointerEvents = '';
        deleteButton.style.opacity = '';
    }
});