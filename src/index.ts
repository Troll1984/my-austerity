import '@fortawesome/fontawesome-free/css/all.min.css';
import 'flag-icons/css/flag-icons.min.css';
import sound2 from './assets/sound/sound-2.mp3';
import './style.scss'
import { datePicker } from './componetsIndex/calendar';
import { asceticTemplates, templateStorageKey } from './componetsExample/templateAscesa';
import { currentLanguage, translations } from './componetsOur/lang';
import './componetsIndex/saveAscetic';
import './componetsIndex/auth'; 
 
import { closeMenuBar, openMenuBar } from './componetsIndex/menu-bar';
import './componetsOur/pageLanguage';
import './mainPanels/buttons';
import './mainPanels/comments';





 
// Вставка шаблонов в форму и клендарь

const selectedTemplateId = sessionStorage.getItem(templateStorageKey);

if (selectedTemplateId) {
  const selectedTemplate = asceticTemplates.find(
    (template) => template.id === selectedTemplateId
  );

  const nameInput = document.querySelector<HTMLTextAreaElement>('#name');
  const resultInput = document.querySelector<HTMLTextAreaElement>('#result');

  if (selectedTemplate && nameInput && resultInput) {
    const templateDescription = currentLanguage === 'uk' ? selectedTemplate.description : currentLanguage === 'nl' ? selectedTemplate.descriptionNl : selectedTemplate.descriptionEn;
    nameInput.value = `${translations[currentLanguage].templateIntent} ${templateDescription}`;
    resultInput.value = currentLanguage === 'uk' ? selectedTemplate.result : currentLanguage === 'nl' ? selectedTemplate.resultNl : selectedTemplate.resultEn;

    // Начало — завтра; длительность берётся из шаблона.
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    startDate.setDate(startDate.getDate() + 1);

    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + selectedTemplate.durationDays - 1);

    datePicker?.setDate([startDate, endDate], false);
  }

  sessionStorage.removeItem(templateStorageKey);
}

const politics = document.querySelector<HTMLButtonElement>('#politics');
const privacyView = document.querySelector<HTMLElement>('#privacy-view');
const appContainer = document.querySelector<HTMLElement>('.container');
const menuBarOpen = document.querySelector<HTMLElement>('.menu-barOpen');
const infoBlock = document.querySelector<HTMLElement>('.info-block');
const commentsPanel = document.querySelector<HTMLElement>('.comments');
const contactPanel = document.querySelector<HTMLElement>('.contact');
const donationPanel = document.querySelector<HTMLElement>('.donat-block');
const politic = privacyView?.querySelector<HTMLElement>('.politic');
const conditions = privacyView?.querySelector<HTMLElement>('.condit');
const policyClickSound = new Audio(sound2);
policyClickSound.volume = 0.5;

politics?.addEventListener('click', () => {
  if (!privacyView || !appContainer || !menuBarOpen) return;
  privacyView.style.display = 'flex';
  appContainer.style.display = 'none';
  if (infoBlock) infoBlock.style.display = 'none';
  if (commentsPanel) commentsPanel.style.display = 'none';
  if (contactPanel) contactPanel.style.display = 'none';
  if (donationPanel) donationPanel.style.display = 'none';
  if (politic) politic.scrollTop = 0;
  if (conditions) conditions.scrollTop = 0;
  closeMenuBar();
});

privacyView?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const arrow = event.target.closest<HTMLButtonElement>('.button-arrow-right, .button-arrow-left');
  if (!arrow || !politic || !conditions) return;

  policyClickSound.currentTime = 0;
  void policyClickSound.play().catch(() => undefined);
  politic.classList.toggle('slide', arrow.classList.contains('button-arrow-right'));
  conditions.classList.toggle('slide', arrow.classList.contains('button-arrow-right'));
  politic.scrollTo({ top: 0, behavior: 'smooth' });
  conditions.scrollTo({ top: 0, behavior: 'smooth' });
});

privacyView?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const backButton = event.target.closest('.back');
  if (!backButton || !privacyView.contains(backButton)) return;
  event.stopPropagation();
  if (!privacyView || !appContainer) return;
  privacyView.style.display = 'none';
  appContainer.style.display = 'none';
  openMenuBar();
  politic?.classList.remove('slide');
  conditions?.classList.remove('slide');
});
 
