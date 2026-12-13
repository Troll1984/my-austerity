import { supabase } from '../supabase';
import { translations, toggleLanguage, updateLanguage, currentLanguage } from '../componetsOur/lang';

const authContainer = document.createElement('div');
authContainer.id = 'auth-container';

authContainer.innerHTML = `
  <div class="auth-card">
    <h2 id="auth-title" data-translate='titleAuth'>Askeza</h2>
    <p id="auth-subtitle"  data-translate='messAuth'>Log in to your account</p>

  <form id="auth-form">
    <label for="auth-nickname">Nickname</label>
    <input id="auth-nickname" type="text" placeholder="Your nickname" minlength="3" maxlength="20" autocomplete="nickname"/>
    <label for="auth-email" data-translate="emailAuth">Email</label>
    <input id="auth-email" type="email" placeholder="you@example.com" required/>
    <label for="auth-password" data-translate="passAuth">Password</label>
    <input id="auth-password" type="password" placeholder="Мінімум 8 символів" autocomplete="current-password" minlength="8" required/>
    <button id="auth-submit" type="submit" data-translate="btnAuth">Sign in</button>
  </form>
     <button id="language-button-auth"><span class="fi fi-gb"></span></button>
     <button id="auth-toggle" type="button">Sign in</button>
    
    <p id="auth-message" role="status"></p>
    <button id="auth-resend" type="button" hidden>Отправить письмо ещё раз</button>
    <span id="close"><i class="fa-solid fa-xmark"></i></span>
  </div>`;
const flags = {
  uk: 'ua',
  en: 'gb',
  nl: 'nl' 
};
function updateLanguageButton() {
  languageBtn.innerHTML =
    `<span class="fi fi-${flags[currentLanguage]}"></span> ${currentLanguage.toUpperCase()}`;
}
document.body.prepend(authContainer);
const nicknameInput = document.querySelector<HTMLInputElement>('#auth-nickname')!;
const nicknameLabel = nicknameInput.previousElementSibling as HTMLLabelElement;

updateLanguage();

const authForm = document.querySelector<HTMLFormElement>('#auth-form')!;
const emailInput = document.querySelector<HTMLInputElement>('#auth-email')!;
const passwordInput = document.querySelector<HTMLInputElement>('#auth-password')!;
const authTitle = document.querySelector<HTMLHeadingElement>('#auth-title')!;
const authSubtitle = document.querySelector<HTMLParagraphElement>('#auth-subtitle')!;
const authSubmit = document.querySelector<HTMLButtonElement>('#auth-submit')!;
const authToggle = document.querySelector<HTMLButtonElement>('#auth-toggle')!;
const authMessage = document.querySelector<HTMLParagraphElement>('#auth-message')!;
const resendButton = document.querySelector<HTMLButtonElement>('#auth-resend')!;
const languageBtn = document.querySelector<HTMLButtonElement>('#language-button-auth')!;

let isSignUp = false;
let pendingConfirmationType: 'signup' | 'email_change' = 'signup';
let resendCooldownUntil = 0;
let resendCooldownTimer: number | undefined;
let resendRevealTimer: number | undefined;
const RESEND_COOLDOWN_MS = 60_000;
const SENT_MESSAGE_DURATION_MS = 4_000;

function confirmationSentMessage(): string {
  const messages = {
    uk: 'Лист із підтвердженням надіслано. Перевірте пошту та папку «Спам».',
    en: 'Confirmation email sent. Check your inbox and spam folder.',
    nl: 'Bevestigingsmail verzonden. Controleer je inbox en map met ongewenste e-mail.',
  };
  return messages[currentLanguage];
}

function startResendCooldown(until: number): void {
  resendCooldownUntil = until;
  resendButton.disabled = true;
  resendButton.hidden = true;

  if (resendCooldownTimer !== undefined) {
    window.clearInterval(resendCooldownTimer);
  }

  const updateMessage = () => {
    const remaining = Math.max(0, Math.ceil((resendCooldownUntil - Date.now()) / 1000));
    if (remaining === 0) {
      if (resendCooldownTimer !== undefined) window.clearInterval(resendCooldownTimer);
      resendCooldownTimer = undefined;
      resendButton.disabled = false;
      resendButton.hidden = false;
      authMessage.textContent = '';
      return;
    }

    const messages = {
      uk: `Повторно надіслати лист можна через ${remaining} с.`,
      en: `You can request another email in ${remaining} sec.`,
      nl: `Je kunt over ${remaining} sec. opnieuw een e-mail aanvragen.`,
    };
    authMessage.textContent = messages[currentLanguage];
  };

  updateMessage();
  if (Date.now() < resendCooldownUntil) {
    resendCooldownTimer = window.setInterval(updateMessage, 1000);
  }
}

function showSentThenResendCountdown(): void {
  const cooldownUntil = Date.now() + RESEND_COOLDOWN_MS;
  resendButton.hidden = true;
  resendButton.disabled = true;
  authMessage.textContent = confirmationSentMessage();

  if (resendRevealTimer !== undefined) window.clearTimeout(resendRevealTimer);
  resendRevealTimer = window.setTimeout(() => {
    resendRevealTimer = undefined;
    startResendCooldown(cooldownUntil);
  }, SENT_MESSAGE_DURATION_MS);
}

function updateAuthTexts(): void {
  const language = currentLanguage;
  const t = translations[language];

  authTitle.textContent = isSignUp ? t.signUpTitle : t.signInTitle;
  authSubtitle.textContent = isSignUp ? t.signUpSubtitle : t.signInSubtitle;
  authSubmit.textContent = isSignUp ? t.signUpButton : t.signInButton;
  authToggle.textContent = isSignUp ? t.signInToggle : t.signUpToggle;
  nicknameLabel.textContent = t.nicknameAuth;
  nicknameInput.placeholder = t.nicknamePlaceholder;
 

  // Никнейм нужен только при регистрации
nicknameInput.style.display = isSignUp ? 'block' : 'none';
nicknameLabel.style.display = isSignUp ? 'block' : 'none';

nicknameInput.required = isSignUp;

passwordInput.autocomplete = isSignUp
  ? 'new-password'
  : 'current-password';
}
updateAuthTexts();


updateLanguageButton();
window.addEventListener('languageChanged', () => {
  updateAuthTexts();
  updateLanguageButton();
});

 languageBtn.addEventListener('click', () => { 
  toggleLanguage();
});

authToggle.addEventListener('click', () => { 
  isSignUp = !isSignUp;
  updateAuthTexts(); 
  authMessage.textContent = '';
  resendButton.hidden = true;
});

authForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const nickname = nicknameInput.value.trim();
  if (isSignUp && nickname.length < 3) {
  authMessage.textContent = 'Nickname must contain at least 3 characters.';
  return;
}
  authSubmit.disabled = true;
  authMessage.textContent = 'Wait...';
  try {
    if (isSignUp) {

   const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

if (sessionError) throw sessionError;

const currentUser = sessionData.session?.user ?? null;
  if (currentUser?.is_anonymous) {

    // Проверяем возможность регистрации
    const { data: registrationCheck, error: checkError } =
        await supabase.rpc('can_start_guest_registration');

    if (checkError) throw checkError;

    if (!registrationCheck?.allowed) {

        if (registrationCheck?.reason === 'pending') {
            const expiresAt = new Date(
                registrationCheck.expires_at
            ).toLocaleString();

            authMessage.textContent =
                `Вы уже начали регистрацию. Подтвердите прежнюю почту или дождитесь окончания 24-часового срока: ${expiresAt}.`;
        } else {
            authMessage.textContent =
                'Регистрация пока недоступна.';
        }

        return;
    }

    let updatedUser;

    // Если это повторная регистрация после 24 часов
  if (registrationCheck.reason === 'expired') {

    // Повторная регистрация после истечения 24 часов
    const { data, error } = await supabase.auth.updateUser({
        email,
        password,
        data: {
            nickname: nickname
        }
    });

    if (error) throw error;

    updatedUser = data.user;

} else {

        // Первоначальная регистрация гостя
        const { data, error } = await supabase.auth.updateUser({
            email,
            password,
            data: {
                nickname: nickname
            }
        });

        if (error) throw error;

        updatedUser = data.user;
    }

    if (!updatedUser) {
        throw new Error('Не удалось обновить гостевой аккаунт.');
    }

    // Записываем новую попытку регистрации
    const { error: recordError } = await supabase.rpc(
        'record_guest_registration_attempt'
    );

    if (recordError) {
        console.error('Registration tracking error:', recordError);

        authMessage.textContent =
            'Не удалось сохранить срок подтверждения. Обратитесь в поддержку.';
        return;
    }

    pendingConfirmationType = 'email_change';
    showSentThenResendCountdown();

} else {
        // Обычная регистрация нового пользователя
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    nickname: nickname
                }
            }
        });

        console.log('Ответ Supabase при регистрации:', { data, error });

        if (error) throw error;

        if (data.user && data.user.identities?.length === 0) {

            authMessage.textContent =
                'An account with this email may already exist. Sign in to use it; registration will not change its nickname.';

            resendButton.hidden = true;

        } else if (data.session) {

            await updateRegButton(data.session, nickname);

            authMessage.textContent = 'Registration successful!';

            resendButton.hidden = true;

        } else {

            pendingConfirmationType = 'signup';
            showSentThenResendCountdown();
        }
    }

} else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      authMessage.textContent = 'Вхід виконано!';
    }
  } catch (error) {
    authMessage.textContent =
      error instanceof Error
        ? error.message
        : 'Операція не вдала. Спробуйте ще раз.';
  } finally {
    authSubmit.disabled = false;
  }
});

resendButton.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  if (!email) {
    authMessage.textContent = 'Enter your email address first.';
    return;
  }

  resendButton.disabled = true;
  authMessage.textContent = 'Sending confirmation email...';
  try {
    if (pendingConfirmationType === 'email_change') {
      // Anonymous users have no current email for auth.resend(email_change)
      // to look up. Updating the pending email again issues a fresh confirmation.
      const { error } = await supabase.auth.updateUser({ email });
      if (error) throw error;
    } else {
      const { error } = await supabase.auth.resend({
        type: pendingConfirmationType,
        email,
        options: { emailRedirectTo: window.location.origin },
      });
      if (error) throw error;
    }
    showSentThenResendCountdown();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '';
    const cooldownMatch = errorMessage.match(/after\s+(\d+)\s+seconds?/i);
    if (cooldownMatch) {
      startResendCooldown(Date.now() + (Number(cooldownMatch[1]) + 1) * 1000);
    } else {
      authMessage.textContent = errorMessage || 'Could not resend the confirmation email. Please try again later.';
    }
  } finally {
    resendButton.disabled = Date.now() < resendCooldownUntil;
  }
});
let nicknameCheckInProgress = false;
async function checkUserNickname(userId: string) {
  if (nicknameCheckInProgress) return;

  nicknameCheckInProgress = true;

  try {
  
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user || user.id !== userId || user.is_anonymous || !user.email_confirmed_at) return;

  const { data, error } = await supabase
    .from('profiles')
    .select('nickname')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    console.error('Ошибка проверки никнейма:', error);
    return;
  }

  // Если никнейм уже есть, ничего не делаем
  if (data?.nickname?.trim()) return;

  // Use a nickname already stored in auth metadata before asking existing users.
  const savedNickname = user.user_metadata?.nickname?.trim();
  const nickname = savedNickname || prompt('Придумайте свой никнейм (от 3 до 20 символов):');

  if (!nickname) return;

  const cleanNickname = nickname.trim();

  if (cleanNickname.length < 3 || cleanNickname.length > 20) {
    alert('Никнейм должен содержать от 3 до 20 символов.');
    return;
  }

  const { error: metadataError } = await supabase.auth.updateUser({
    data: { nickname: cleanNickname },
  });
  if (metadataError) console.error('Ошибка сохранения никнейма в аккаунте:', metadataError);

  const profileWrite = data
    ? await supabase.from('profiles').update({ nickname: cleanNickname }).eq('user_id', userId)
    : await supabase.from('profiles').insert({ user_id: userId, nickname: cleanNickname });
  const updateError = profileWrite.error;

  if (updateError) {
    console.error('Ошибка сохранения никнейма:', updateError);
    alert('Не удалось сохранить никнейм. Попробуйте ещё раз.');
    return;
  }
  void updateRegButton();
   } finally {
    nicknameCheckInProgress = false;
  }
}



supabase.auth.onAuthStateChange((event, session) => {
  if (
    (event === 'SIGNED_IN' || event === 'USER_UPDATED' || event === 'TOKEN_REFRESHED') &&
    session &&
    !session.user.is_anonymous &&
    session.user.email_confirmed_at
  ) {
    void checkUserNickname(session.user.id);
    authContainer.style.display = 'none';
    authMessage.textContent = '';

    const appContainer = document.querySelector<HTMLElement>('.container');

  if (
    appContainer &&
    sessionStorage.getItem('activePanel') === null
) {
    appContainer.style.display = '';
}
  }
});

async function updateGuestActivity() {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session?.user.is_anonymous) {
        return;
    }

    const { error: activityError } = await supabase.rpc(
        'touch_guest_activity'
    );

    if (activityError) {
        console.error('Ошибка обновления активности гостя:', activityError);
    }
}

// Проверяем текущую сессию при загрузке приложения.
async function initializeAuth() {

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        authMessage.textContent = 'Не вдалося перевірити авторизацію.';
        return;
    }

    const session = data.session;

    if (session?.user.is_anonymous) {
    await updateGuestActivity();
}

    // Проверяем никнейм только у зарегистрированных пользователей
    if (session && !session.user.is_anonymous && session.user.email_confirmed_at) {
        await checkUserNickname(session.user.id);
    }

    // Скрываем окно авторизации
    authContainer.style.display = 'none';

    const appContainer = document.querySelector<HTMLElement>('.container');

    if (
        appContainer &&
        sessionStorage.getItem('activePanel') === null
    ) {
        appContainer.style.display = '';
    }
}

void initializeAuth();

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        void updateGuestActivity();
    }
});

export function openAuth() {
    authContainer.style.display = 'flex';
    authMessage.textContent = '';
    resendButton.hidden = true;
}

window.addEventListener('openGuestRegistration', () => {
    openAuth();
    isSignUp = true;
    updateAuthTexts();
    resendButton.hidden = true;
});

export async function signOut() {

    // Выходим из зарегистрированного аккаунта
    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
        alert('Не вдалося вийти з акаунта: ' + signOutError.message);
        return;
    }

    // Обновляем кнопку регистрации
    await updateRegButton(null);

    // Сбрасываем данные предыдущего аккаунта в интерфейсе профиля.
    sessionStorage.removeItem('activePanel');
    const profileAvatar = document.querySelector<HTMLImageElement>('#profile-avatar');
    if (profileAvatar) profileAvatar.src = './src/assets/img/icon0profile.png';

    const profileNickname = document.querySelector<HTMLElement>('#profile-nickname');
    if (profileNickname) profileNickname.textContent = translations[currentLanguage].nicknameAuth;

    for (const selector of [
        '#active-ascetics-count',
        '#completed-ascetics-count',
        '#total-days-count',
        '#total-progress-percent'
    ]) {
        const element = document.querySelector<HTMLElement>(selector);
        if (element) element.textContent = selector === '#total-progress-percent' ? '0%' : '0';
    }

    const progressFill = document.querySelector<HTMLElement>('#total-progress-fill');
    if (progressFill) progressFill.style.width = '0%';

    // Возвращаем пользователя в обычный режим
    authContainer.style.display = 'none';

    console.log('Выход выполнен. Гостевая сессия не создавалась.');
}
const reg = document.querySelector<HTMLButtonElement>('#reg'); 
const mainLanguageButton = document.querySelector<HTMLButtonElement>('#language-button');

mainLanguageButton?.addEventListener('click', () => {
  setTimeout(() => {
    void updateRegButton();
  }, 0);
});


async function updateRegButton(
  knownSession?: Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session'],
  submittedNickname?: string,
) { 
  if (!reg) return; 
  const session = knownSession ?? (await supabase.auth.getSession()).data.session;
  const language = currentLanguage; 
  const t = translations[language]; 
  if (!session || session.user.is_anonymous || !session.user.email_confirmed_at) {
    reg.dataset.translate = 'RegOpen';
    reg.textContent = t.RegOpen;
    return;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('nickname')
    .eq('user_id', session.user.id)
    .maybeSingle();
  const nickname = submittedNickname?.trim()
    || profile?.nickname?.trim()
    || session.user.user_metadata?.nickname?.trim();

  // A signed-in account without a nickname should still look unregistered
  // until the nickname prompt has successfully saved one.
  if (!nickname) {
    reg.dataset.translate = 'RegOpen';
    reg.textContent = t.RegOpen;
    return;
  }

  // Remove the translation key so language updates do not overwrite the nickname.
  delete reg.dataset.translate;
  reg.replaceChildren();
  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-user-check';
  const label = document.createElement('span');
  label.textContent = nickname;
  reg.append(icon, label);
}

reg?.addEventListener('click', async () => {  
   const { data, error } = await supabase.auth.getSession();
    if (error) { alert('Не вдалося перевірити авторизацію.');
       return; 
      } 
   if (
      data.session &&
      !data.session.user.is_anonymous &&
      data.session.user.email_confirmed_at
   ) {
      const wantToSignOut = confirm( 'Ви вже увійшли в свій акаунт, бажаєте вийти?');
    if (wantToSignOut) {
         await signOut(); 
        } 
        return; 
      }
         openAuth(); 
  });
  const menu = document.querySelector<HTMLElement>('#menu'); 
  const main = document.querySelector<HTMLElement>('#main'); 
  const close = document.querySelector<HTMLElement>('#close');
  menu?.addEventListener('click', async (event) => { 
    event.preventDefault(); 
    const { data, error } = await supabase.auth.getSession(); 
    if (error) { 
      console.error('Помилка перевірки авторизації:', error); 
      return; 
    }
     if (!data.session) { 
      alert('Увійдіть у свій акаунт, щоб переглядати збережені аскези.') 
      return;
     } 
     window.location.href = './ascetic.html'; 
    });

    supabase.auth.onAuthStateChange(() => {
  void updateRegButton();
});

void updateRegButton();
main?.addEventListener('click', () => {
  window.location.href = './index.html';
})

close?.addEventListener('click', () => {
  authContainer.style.display = 'none';
})

