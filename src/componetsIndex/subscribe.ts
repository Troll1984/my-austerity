import { supabase } from '../supabase';
import { signOut } from './auth';
import { openSubscriptionOffer, returnToOurMenu, returnToSubMenu, openProfile, openPushMessage } from './buttons';
import { currentLanguage, translations } from '../componetsOur/lang';
import { uploadAvatar, loadProfileStatistics, loadProfileNickname } from './functionSubscrip';
const accountManagementPanel = document.querySelector<HTMLElement>('.account-management');

//Профиль
const profile =  document.querySelector<HTMLElement>('#profile')
const  closeProfile =  document.querySelector<HTMLButtonElement>('.close-profile');
const profilePanel = document.querySelector<HTMLElement>('.block-profile');
const profileAvatar = document.querySelector<HTMLImageElement>('#profile-avatar');
const avatarFileInput = document.querySelector<HTMLInputElement>('#avatar-file')
//Открытие 
profile?.addEventListener('click', async () => {
    openProfile();
    await Promise.all([
        loadAvatar(),
        loadProfileNickname(),
        loadProfileStatistics()
    ]);   
})
//Закрытие
closeProfile ?.addEventListener('click', () => {
     returnToSubMenu();
})
// Выбор фотографии профиля
avatarFileInput?.addEventListener('change', async () => {
    const file = avatarFileInput.files?.[0];
    if (!file) return;
    // Проверяем формат
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        alert('Виберіть фотографію у форматі JPG, PNG або WebP');
        return;
    }
    // Проверяем размер (максимум 5 МБ)
    if (file.size > 5 * 1024 * 1024) {
        alert('Розмір фотографії не повинен перевищувати 5 МБ');
        return;
    }
    try {
    const publicUrl = await uploadAvatar(file);
    if (profileAvatar) {
        profileAvatar.src = publicUrl + '?t=' + Date.now();
    }
    alert('Фотографію профілю успішно оновлено!');
} catch (error) {
    console.error(error);
    alert('Не вдалося завантажити фотографію. Спробуйте ще раз.');
}
});
// Автоматизируем загрузку фото из supabase
const loadAvatar = async () => {   
    try {
    // Получаем текущего пользователя
        const { data: { user }, error: userError } = await supabase.auth.getUser();    
        if (userError || !user) {
              throw new Error('Користувача не знайдено');               
        }      
        const { data, error } = await supabase
        .from('profiles')
        .select('avatar_path')
        .eq('user_id', user.id)
        .maybeSingle();
        if (error) throw error;    
    // Проверяем, есть ли фотография
        if (!data?.avatar_path) return;
    // Получаем публичную ссылку
        const { data: imageData } = supabase.storage
            .from('avatars')
            .getPublicUrl(data.avatar_path);
    // Отображаем фотографию
        if (profileAvatar) {
            profileAvatar.src = imageData.publicUrl + '?t=' + Date.now();
        }
    }catch (error) {
             console.error('Помилка завантаження аватара:', error);
    }
}
// Подтягиваем фото и при восстановлении страницы после перезагрузки.
void loadAvatar();

const loadRestoredProfileData = () => {
    if (!profilePanel || getComputedStyle(profilePanel).display === 'none') return;
    void loadProfileNickname();
    void loadProfileStatistics();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadRestoredProfileData, { once: true });
} else {
    loadRestoredProfileData();
}
//Push-уведомления
const pushMessageElement = document.querySelector<HTMLElement>('#push-message')
const closePush = document.querySelector<HTMLButtonElement>('.close-push')
pushMessageElement?.addEventListener('click',  () => {
   openPushMessage();
})
closePush?.addEventListener('click', () => {
    returnToSubMenu();
})
// Смена подпискм
const subscriptionButon =  document.querySelector<HTMLElement>('#subscription-btn');
const  closeSubscriptionAcount =  document.querySelector<HTMLButtonElement>('.close-subscriptionAcount');
 subscriptionButon?.addEventListener('click', () => {
    openSubscriptionOffer();
 })
 closeSubscriptionAcount?.addEventListener('click', () => {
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
    if (!confirmed || !accountManagementPanel) return;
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
