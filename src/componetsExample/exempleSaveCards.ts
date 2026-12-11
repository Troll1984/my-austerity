import { asceticTemplates, templateSections } from './templateAscesa';
import { currentLanguage, translations } from '../componetsOur/lang';
import { supabase } from '../supabase';

const selectedDurations = new Map<string, number>();
const durationOptions = [7, 14, 21, 30, 90];
const selectedTitler = new Map<string, string>();
const legacyTemplateGoalPrefix = 'askesis-template-goal:';
const templateGoals = new Map<string, string>();

for (let index = localStorage.length - 1; index >= 0; index--) {
  const key = localStorage.key(index);
  if (key?.startsWith(legacyTemplateGoalPrefix)) localStorage.removeItem(key);
}
 function openGuestRegistrationModal(): void {
  const shouldRegister = confirm(
    currentLanguage === 'uk'
      ? 'Ви вже створили одну аскезу. Щоб створювати більше аскез, зареєструйтеся. Перейти до реєстрації?'
      : currentLanguage === 'nl'
        ? 'U hebt al één askesis aangemaakt. Registreer om er meer aan te maken. Wilt u zich registreren?'
        : 'You have already created one austerity. Please register to create more. Would you like to register?'
  );

  if (shouldRegister) {
    window.dispatchEvent(new CustomEvent('openGuestRegistration'));
  }
}

const templateGrid = document.querySelector<HTMLElement>('#template-grid');

function renderTemplates(): void {
  if (!templateGrid) return;
  const t = translations[currentLanguage];
  const localizedTitle = (template: typeof asceticTemplates[number]) =>
    currentLanguage === 'uk' ? template.title : currentLanguage === 'nl' ? template.titleNl : template.titleEn;
  const localizedSectionTitle = (title: [string, string, string]) =>
    currentLanguage === 'uk' ? title[0] : currentLanguage === 'nl' ? title[2] : title[1];
  templateGrid.innerHTML = templateSections.map((section) => {
    const template = asceticTemplates.find(item => item.id === section.id);
    if (!template) return '';
    const sectionOptions = section.optionIds
      .map(id => asceticTemplates.find(item => item.id === id))
      .filter((item): item is typeof asceticTemplates[number] => Boolean(item));
    const selectedTitleId = selectedTitler.get(section.id) ?? section.id;
    const selectedTitleTemplate = sectionOptions.find(item => item.id === selectedTitleId) ?? template;
    return `
    <article class="template-card">
      <h2 class="template-section-title">
        ${localizedSectionTitle(section.title)}
        <button class="section-menu" type="button" data-btn-id="${template.id}" aria-label="${currentLanguage === 'uk' ? 'Обрати категорію' : currentLanguage === 'nl' ? 'Categorie kiezen' : 'Choose category'}" aria-expanded="false">
          <i class="fa-solid fa-sliders" aria-hidden="true"></i>
        </button>
      </h2>
      <div class="image"> <img src="${selectedTitleTemplate.img}" alt="${localizedTitle(selectedTitleTemplate)}"></div>


      <h3 class="template-selected-title">${localizedTitle(selectedTitleTemplate)}</h3>
      <div class="duration-titler" data-titler-id="${template.id}" hidden>
        ${sectionOptions.map(titleTemplate => `
         <button
          type="button"
          class="titler-option ${selectedTitleTemplate.id === titleTemplate.id ? 'active' : ''}"
          data-title-template-id="${titleTemplate.id}"
          data-template-id="${template.id}">
          ${localizedTitle(titleTemplate)}
        </button>
       
        `).join('')}
      </div>



     <div class="title-icon">
        <button class="template-calendar" type="button" data-template-id="${template.id}">
          <i class="fa-regular fa-calendar"></i>
        </button>

        <span class="template-duration">
             ${selectedDurations.get(template.id) ?? selectedTitleTemplate.durationDays} ${t.templateDays}
        </span>
    </div>

      <div class="duration-popup" data-popup-id="${template.id}" hidden>
        ${durationOptions.map(days => `
         <button
          type="button"
          class="duration-option ${(selectedDurations.get(template.id) ?? template.durationDays) === days ? 'active' : ''}"
          data-days="${days}"
          data-template-id="${template.id}">
          ${days}
        </button>
        `).join('')}
      </div>
      
      <p class="template-description"><span>${t.templateIntent}</span> ${currentLanguage === 'uk' ? selectedTitleTemplate.description : currentLanguage === 'nl' ? selectedTitleTemplate.descriptionNl : selectedTitleTemplate.descriptionEn}</p>  
      <hr>
      <label class="template-goal-label"><strong>${t.templateGoal}</strong>
        <textarea class="template-result" data-goal-template-id="${selectedTitleTemplate.id}" rows="2" aria-label="${t.templateGoal.replace(':', '')}">${escapeHtml(templateGoals.get(selectedTitleTemplate.id) ?? '')}</textarea>
      </label>

      <div class="btnTemp"><button class="template-use" type="button" data-template-id="${template.id}">${t.templateChoose}</button></div>
    </article>
  `;
  }).join('');
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]!);
}

if (templateGrid) {
  renderTemplates();
  window.addEventListener('languageChanged', renderTemplates);

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('.section-menu, .duration-titler, .template-calendar, .duration-popup')) return;

    templateGrid.querySelectorAll<HTMLElement>('.duration-titler, .duration-popup').forEach((popup) => {
      popup.hidden = true;
    });
    templateGrid.querySelectorAll<HTMLButtonElement>('.section-menu').forEach((button) => {
      button.setAttribute('aria-expanded', 'false');
    });
  });

  templateGrid.addEventListener('input', (event) => {
    if (!(event.target instanceof HTMLTextAreaElement) || !event.target.matches('.template-result')) return;
    const goalTemplateId = event.target.dataset.goalTemplateId;
    if (goalTemplateId) templateGoals.set(goalTemplateId, event.target.value);
  });

  templateGrid.addEventListener('click', async (event) => {
    if (!(event.target instanceof Element)) return;

    const sectionMenu = event.target.closest<HTMLButtonElement>('.section-menu');
    if (sectionMenu) {
      const templateId = sectionMenu.dataset.btnId;
      const popup = templateGrid.querySelector<HTMLElement>(`.duration-titler[data-titler-id="${templateId}"]`);
      if (popup) {
        popup.hidden = !popup.hidden;
        sectionMenu.setAttribute('aria-expanded', String(!popup.hidden));
      }
      return;
    }

    const titleOption = event.target.closest<HTMLButtonElement>('.titler-option');
    if (titleOption) {
      const templateId = titleOption.dataset.templateId;
      const titleTemplateId = titleOption.dataset.titleTemplateId;
      if (!templateId || !titleTemplateId) return;
      selectedTitler.set(templateId, titleTemplateId);
      selectedDurations.delete(templateId);
      const card = titleOption.closest('.template-card');
      const titleTemplate = asceticTemplates.find(item => item.id === titleTemplateId);
      const categoryImage = card?.querySelector<HTMLImageElement>('.image img');
      if (categoryImage && titleTemplate) {
        categoryImage.src = titleTemplate.img;
        categoryImage.alt = currentLanguage === 'uk' ? titleTemplate.title
          : currentLanguage === 'nl' ? titleTemplate.titleNl : titleTemplate.titleEn;
      }
      const heading = card?.querySelector('.template-selected-title');
      if (heading && titleTemplate) {
        heading.textContent = currentLanguage === 'uk' ? titleTemplate.title
          : currentLanguage === 'nl' ? titleTemplate.titleNl : titleTemplate.titleEn;
      }
      const description = card?.querySelector<HTMLElement>('.template-description');
      const result = card?.querySelector<HTMLTextAreaElement>('.template-result');
      if (titleTemplate && description) {
        description.innerHTML = `<span>${translations[currentLanguage].templateIntent}</span> ${currentLanguage === 'uk' ? titleTemplate.description
          : currentLanguage === 'nl' ? titleTemplate.descriptionNl : titleTemplate.descriptionEn}`;
      }
      if (titleTemplate && result) {
        result.value = templateGoals.get(titleTemplate.id) ?? '';
        result.dataset.goalTemplateId = titleTemplate.id;
      }
      const durationLabel = card?.querySelector<HTMLElement>('.template-duration');
      if (durationLabel && titleTemplate) {
        durationLabel.textContent = `${titleTemplate.durationDays} ${translations[currentLanguage].templateDays}`;
      }
      card?.querySelectorAll<HTMLButtonElement>('.duration-option').forEach(option => {
        option.classList.toggle('active', Number(option.dataset.days) === titleTemplate?.durationDays);
      });
      card?.querySelectorAll('.titler-option').forEach(option => {
        option.classList.toggle('active', (option as HTMLButtonElement).dataset.titleTemplateId === titleTemplateId);
      });
      card?.querySelector<HTMLElement>('.duration-titler')?.setAttribute('hidden', '');
      card?.querySelector<HTMLButtonElement>('.section-menu')?.setAttribute('aria-expanded', 'false');
      return;
    }

    // Открытие и закрытие выбора периода
const calendar = event.target.closest<HTMLButtonElement>('.template-calendar');

if (calendar) {
  const templateId = calendar.dataset.templateId;
  const popup = templateGrid.querySelector<HTMLElement>(
    `.duration-popup[data-popup-id="${templateId}"]`
  );

  if (popup) {
    popup.hidden = !popup.hidden;
  }

  return;
}

// Выбор продолжительности
const durationButton = event.target.closest<HTMLButtonElement>('.duration-option');

if (durationButton) {
  const templateId = durationButton.dataset.templateId;
  const days = Number(durationButton.dataset.days);

  if (!templateId || !durationOptions.includes(days)) return;

  selectedDurations.set(templateId, days);

  const card = durationButton.closest('.template-card');
  const durationLabel = card?.querySelector('.template-duration');
  const popup = card?.querySelector('.duration-popup');

  if (durationLabel) {
    durationLabel.textContent = `${days} ${translations[currentLanguage].templateDays}`;
  }

  popup?.querySelectorAll('.duration-option').forEach(option => {
    option.classList.toggle(
      'active',
      Number((option as HTMLButtonElement).dataset.days) === days
    );
  });

  popup?.setAttribute('hidden', '');

  return;
}

     const imageBlock = event.target.closest<HTMLElement>('.image');
    if (imageBlock && templateGrid.contains(imageBlock)) {
      imageBlock.classList.toggle('light');
      return;
    }

    const button = event.target.closest<HTMLButtonElement>('.template-use');
    const templateId = button?.dataset.templateId;

    if (!templateId) return;
    const selectedTemplateId = selectedTitler.get(templateId) ?? templateId;
    const selectedTemplate = asceticTemplates.find((template) => template.id === selectedTemplateId);
    if (!selectedTemplate || !button) return;

    button.disabled = true;
    const originalText = button.textContent;
    button.textContent = currentLanguage === 'uk' ? 'Створюємо…' : currentLanguage === 'nl' ? 'Aanmaken…' : 'Creating…';

    

    try {
         const resultInput = button.closest<HTMLElement>('.template-card')?.querySelector<HTMLTextAreaElement>('.template-result');
      const result = resultInput?.value.trim() ?? '';
      if (!result) {
        alert(currentLanguage === 'uk' ? 'Вкажіть мету аскези.' : currentLanguage === 'nl' ? 'Vul het doel van de askesis in.' : 'Enter an askesis goal.');
        return;
      }
  // Проверяем существующую сессию
let { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

if (sessionError) throw sessionError;

// Если сессии нет — создаём гостя
if (!sessionData.session) {
    const { data: anonymousData, error: anonymousError } =
        await supabase.auth.signInAnonymously();

    if (anonymousError) throw anonymousError;

    sessionData = {
        session: anonymousData.session
    };
}

const user = sessionData.session?.user;

if (!user) {
    throw new Error('Не удалось получить пользователя');
}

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

// Проверяем лимит гостя
if (user.is_anonymous) {
    const { count, error: countError } = await supabase
        .from('ascetics')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

    if (countError) throw countError;

    if ((count ?? 0) >= 1) {
        openGuestRegistrationModal();
        return;
    }
}

      const startDate = new Date();
      startDate.setHours(0, 0, 0, 0);
      startDate.setDate(startDate.getDate() + 1);
     const duration = selectedDurations.get(templateId) ?? selectedTemplate.durationDays;
      const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + duration - 1);
      const formatDate = (date: Date) =>
        `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;

      const templateDescription = currentLanguage === 'uk' ? selectedTemplate.description
        : currentLanguage === 'nl' ? selectedTemplate.descriptionNl
          : selectedTemplate.descriptionEn;
      const name = `${translations[currentLanguage].templateIntent} ${templateDescription}`;
   

     // Шифруем данные выбранного шаблона
const { data: encryptionData, error: encryptionError } =
  await supabase.functions.invoke('smooth-worker', {
    body: {
      action: 'encrypt',
      data: {
        name,
        duration: `${formatDate(startDate)} to ${formatDate(endDate)}`,
        expected_result: result,
        completed_days: [],
        status: 'active'
      }
    }
  });

if (encryptionError) throw encryptionError;

// Сохраняем зашифрованные данные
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
  console.error('Помилка створення аскези із шаблону:', error);

  const errorMessage =
    error instanceof Error
      ? error.message
      : String((error as { message?: string })?.message ?? '');

  if (
    errorMessage.includes('Гостевой аккаунт может создать только одну аскезу.') ||
    errorMessage.includes('Гостьовий акаунт може створити лише одну аскезу.')
  ) {
    openGuestRegistrationModal();
    return;
  }

  if (errorMessage.includes('Безкоштовний акаунт може мати максимум 5 аскез. Щоб створювати більше, перейдіть на Premium.')) {
    alert(currentLanguage === 'uk'
      ? 'Ви досягли ліміту безкоштовної версії — 5 аскез. Щоб створювати більше, перейдіть на Premium.'
      : currentLanguage === 'nl'
        ? 'Je hebt de limiet van de gratis versie bereikt: 5 askeses. Upgrade naar Premium om er meer te maken.'
        : 'You have reached the free plan limit of 5 austerities. Upgrade to Premium to create more.');
    return;
  }

  alert(currentLanguage === 'uk'
    ? 'Не вдалося створити аскезу. Спробуйте ще раз.'
    : currentLanguage === 'nl'
      ? 'Askesis aanmaken is mislukt. Probeer het opnieuw.'
      : 'Could not create the austerity. Please try again.');
}
    finally {
      if (button.isConnected) {
        button.disabled = false;
        button.textContent = originalText ?? translations[currentLanguage].templateChoose;
      }
    }
  });
}

