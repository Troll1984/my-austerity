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
import { closeMenuBar, openMenuBar } from '../componetsIndex/menu-bar';
import sound2 from '../assets/sound/sound-2.mp3';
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
 