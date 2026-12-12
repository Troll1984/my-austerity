import { supabase } from '../supabase';
import { signOut } from './auth';
import { openSubscriptionOffer, returnToOurMenu, returnToSubMenu, openProfile } from '../mainPanels/buttons';
import { currentLanguage, translations } from '../componetsOur/lang';
const subscrip = document.querySelector<HTMLElement>('.subscrip');




//Профиль
const profile =  document.querySelector<HTMLElement>('#profile')
const  closeProfile =  document.querySelector<HTMLButtonElement>('.close-profile');
profile?.addEventListener('click', () => {
    openProfile();
})
closeProfile ?.addEventListener('click', () => {
     returnToSubMenu();
 })

// Смена подпискм
const getSubscrib =  document.querySelector<HTMLElement>('#get-subscrib');
const  closeSubAcount =  document.querySelector<HTMLButtonElement>('.close-subAcount');


 getSubscrib?.addEventListener('click', () => {
    openSubscriptionOffer();
 })
 closeSubAcount?.addEventListener('click', () => {
     returnToSubMenu();
 })

// Смена никнейма
const nicknameChange = document.querySelector<HTMLElement>('#nickname-change');
nicknameChange?.addEventListener('click', async () => {
    const t = translations[currentLanguage];
    try {
        // Получаем текущего пользователя
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user || user.is_anonymous || !user.email_confirmed_at) {
            alert(t.confirmedAccountRequired);
            return;
        }
        // Запрашиваем новый никнейм
        const newNickname = prompt(t.nicknamePrompt);
        if (newNickname === null) return;
        const cleanNickname = newNickname.trim();
        // Проверяем длину
        if (cleanNickname.length < 3 || cleanNickname.length > 20) {
            alert(t.nicknameLengthError);
            return;
        }
        // Обновляем никнейм в Auth metadata
        const { error: metadataError } = await supabase.auth.updateUser({
            data: { nickname: cleanNickname }
        });
        if (metadataError) {
            console.error('Ошибка обновления никнейма:', metadataError);
            alert(t.nicknameChangeFailed);
            return;
        }
        // Обновляем никнейм в profiles
        const { error: profileError } = await supabase
            .from('profiles')
            .update({ nickname: cleanNickname })
            .eq('user_id', user.id);
        if (profileError) {
            console.error('Ошибка обновления профиля:', profileError);
            alert(t.profileUpdateFailed);
            return;
        }
        window.location.reload();
        alert(t.nicknameChanged);
    } catch (error) {
        console.error('Ошибка смены никнейма:', error);
        alert(t.nicknameChangeError);
    }
});



//Выход из акаунта
const logoutButton = document.querySelector<HTMLLIElement>('#logout-account');

logoutButton?.addEventListener('click', async () => {
    const t = translations[currentLanguage];

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user || user.is_anonymous || !user.email_confirmed_at) {
        alert(t.signInBeforeLogout);
        return;
    }

    const confirmed = confirm(t.logoutConfirm);
    if (!confirmed || !subscrip) return;
    logoutButton.style.pointerEvents = 'none';
    logoutButton.style.opacity = '0.5';
    returnToOurMenu()
   
    try {
        await signOut();
        alert(t.logoutSuccess);
    } catch (error) {
        console.error('Logout error:', error);
        alert(t.logoutFailed);
    } finally {
        logoutButton.style.pointerEvents = '';
        logoutButton.style.opacity = '';
    }
});
//Удаление акаунта
const deleteButton = document.querySelector<HTMLLIElement>('#delete-account');

deleteButton?.addEventListener('click', async () => {
    const t = translations[currentLanguage];
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user || user.is_anonymous || !user.email_confirmed_at) {
        alert(t.signInBeforeDelete);
        return;
    }

    const confirmed = confirm(t.deleteConfirm);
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
            throw new Error(data?.error || t.deleteFailed);
        }
        alert(t.deleteSuccess);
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
        alert(error instanceof Error ? t.deleteErrorPrefix + error.message : t.deleteFailed);
        deleteButton.style.pointerEvents = '';
        deleteButton.style.opacity = '';
    }
});
