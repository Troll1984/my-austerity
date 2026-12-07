import { supabase } from '../supabase';
import { signOut } from './auth';
import {returnToOurMenu} from '../mainPanels/buttons';
const subscrip = document.querySelector<HTMLElement>('.subscrip');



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