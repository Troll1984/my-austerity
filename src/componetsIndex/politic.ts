import { returnToBurgerMenu } from './buttons';

const privacyView = document.querySelector<HTMLElement>('#privacy-view');
const politic = privacyView?.querySelector<HTMLElement>('.politic');
const conditions = privacyView?.querySelector<HTMLElement>('.condit');
import sound2 from '../assets/sound/sound-2.mp3';
const policyClickSound = new Audio(sound2);
policyClickSound.volume = 0.5;

function updatePolicyPageIndicator(): void {
  const page = politic?.classList.contains('slide') ? '2 / 2' : '1 / 2';
  privacyView?.querySelectorAll<HTMLElement>('.page-indicator').forEach((indicator) => {
    indicator.textContent = page;
  });
}

function ensurePolicyPageIndicators(): void {
  privacyView?.querySelectorAll<HTMLElement>('.politic .button, .condit .button').forEach((buttonRow) => {
    let indicator = buttonRow.querySelector<HTMLElement>('.page-indicator');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'page-indicator';
      buttonRow.prepend(indicator);
    }
  });
  updatePolicyPageIndicator();
}

ensurePolicyPageIndicators();
window.addEventListener('languageChanged', ensurePolicyPageIndicators);

privacyView?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const arrow = event.target.closest<HTMLButtonElement>('.button-arrow-right, .button-arrow-left');
  if (!arrow || !politic || !conditions) return;

  policyClickSound.currentTime = 0;
  void policyClickSound.play().catch(() => undefined);
  politic.classList.toggle('slide', arrow.classList.contains('button-arrow-right'));
  conditions.classList.toggle('slide', arrow.classList.contains('button-arrow-right'));
  updatePolicyPageIndicator();
  politic.scrollTo({ top: 0, behavior: 'smooth' });
  conditions.scrollTo({ top: 0, behavior: 'smooth' });
});

privacyView?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const backButton = event.target.closest('.back');
  if (!backButton || !privacyView.contains(backButton)) return;
  event.stopPropagation();
  politic?.classList.remove('slide');
  conditions?.classList.remove('slide');
  if (politic) politic.scrollTop = 0;
  if (conditions) conditions.scrollTop = 0;
  returnToBurgerMenu();
});
 
