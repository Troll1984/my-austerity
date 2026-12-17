

import { closeMenuBar, openMenuBar } from './menu-bar';
import { enablePushNotifications } from '../pushNotifications';
import { currentLanguage, translations } from '../componetsOur/lang';
import sound2 from '../assets/sound/sound-2.mp3';

const pageTurnSound = new Audio(sound2);
pageTurnSound.volume = 0.5;

const btnApp = document.querySelector<HTMLButtonElement>('.btn-app');
const btnComments = document.querySelector<HTMLButtonElement>('.btn-comments');
const btnBarClose = document.querySelector<HTMLButtonElement>('.btn-barClose');
const temple = document.querySelector<HTMLButtonElement>('.temple');
const infoBlock = document.querySelector<HTMLElement>('.info-block');
const asceticGuide = document.querySelector<HTMLElement>('.ascetic-guide');
const btnAsceticGuide = document.querySelector<HTMLButtonElement>('.btn-ascetic-guide');
const guidePages = document.querySelector<HTMLElement>('.ascetic-guide .info-pages');
const guidePageCount = document.querySelector<HTMLElement>('.ascetic-guide .info-page-count');
const guidePagePrev = document.querySelector<HTMLButtonElement>('.ascetic-guide .info-page-prev');
const guidePageNext = document.querySelector<HTMLButtonElement>('.ascetic-guide .info-page-next');
const comments = document.querySelector<HTMLElement>('.comments');
const privacyView = document.querySelector<HTMLElement>('#privacy-view');
const politicsButton = document.querySelector<HTMLButtonElement>('#politics');
const blockMenu = document.querySelector<HTMLElement>('.block-menu');
const accountManagementButton = document.querySelector<HTMLElement>('.account-management-button');
const btnSupport = document.querySelector<HTMLButtonElement>('.btn-support');
const donatBlock = document.querySelector<HTMLElement>('.donat-block');
const container = document.querySelector<HTMLElement>('.container');
const contact = document.querySelector<HTMLElement>('.contact');
const btnContact = document.querySelector<HTMLButtonElement>('.btn-contact');
const closeSubscriptionBtn = document.querySelector<HTMLButtonElement>('.close-subscription-btns');
const accountManagementPanel = document.querySelector<HTMLElement>('.account-management');
const blockSubscriptionAccount = document.querySelector<HTMLElement>('.block-subscription-account');
const blockProfile =  document.querySelector<HTMLElement>('.block-profile')
const pushMessageBlock = document.querySelector<HTMLElement>('.push-message');
//Фугкция закрытие према
export function returnToSubMenu(): void {
    if (accountManagementPanel) openContentPanel(accountManagementPanel);
}


 export function returnToOurMenu(): void {
    hideContentPanels();
    sessionStorage.removeItem('activePanel');

    if (container) container.style.display = 'flex';
     closeMenuBar();
   
}

const contentPanels = [infoBlock, comments, contact, donatBlock, privacyView, accountManagementPanel, blockSubscriptionAccount, blockProfile, pushMessageBlock, asceticGuide]
    .filter((panel): panel is HTMLElement => panel !== null);

    function saveActivePanel(panel: HTMLElement): void {
    const index = contentPanels.indexOf(panel);
    if (index !== -1) {
        sessionStorage.setItem('activePanel', String(index));
    }
}

function hideContentPanels(): void {
    contentPanels.forEach((panel) => { panel.style.display = 'none'; });
}

function openContentPanel(panel: HTMLElement, display: 'flex' | 'block' = 'flex'): void {
    hideContentPanels();
    if (panel === privacyView) {
        const politic = panel.querySelector<HTMLElement>('.politic');
        const conditions = panel.querySelector<HTMLElement>('.condit');
        politic?.classList.remove('slide');
        conditions?.classList.remove('slide');
        if (politic) politic.scrollTop = 0;
        if (conditions) conditions.scrollTop = 0;
        panel.querySelectorAll<HTMLElement>('.page-indicator').forEach((indicator) => {
            indicator.textContent = '1 / 2';
        });
    }
    panel.style.display = display;

      saveActivePanel(panel); 

    if (blockMenu) blockMenu.style.display = 'none';
    if (container) container.style.display = 'none';
    
    closeMenuBar();
}

export function openSubscriptionOffer(): void {
    if (blockSubscriptionAccount) openContentPanel(blockSubscriptionAccount);
}
export function openProfile(): void {
    if (blockProfile) openContentPanel(blockProfile);
}
export function openPushMessage(): void {
    if (pushMessageBlock) openContentPanel(pushMessageBlock);
}

 export function returnToBurgerMenu(): void {
    hideContentPanels();
    sessionStorage.removeItem('activePanel');

    if (container) container.style.display = 'none';
   
    openMenuBar();
}

function returnToHomePage(): void {
    hideContentPanels();
     sessionStorage.removeItem('activePanel');

    if (blockMenu) blockMenu.style.display = 'none';
    if (container) container.style.display = 'flex';
  
    closeMenuBar();
}

btnBarClose?.addEventListener('click', (event) => {
    event.preventDefault();
    returnToHomePage();
});



btnSupport?.addEventListener('click', () => {
    if (donatBlock) openContentPanel(donatBlock);
})



accountManagementButton?.addEventListener('click', () => {
    if (accountManagementPanel) openContentPanel(accountManagementPanel);
})

closeSubscriptionBtn?.addEventListener('click', () => {
    returnToBurgerMenu();
})

//Про додаток
btnApp?.addEventListener('click', () => {
    if (infoBlock) openContentPanel(infoBlock);
})
politicsButton?.addEventListener('click', () => {
    if (privacyView) openContentPanel(privacyView);
})
btnAsceticGuide?.addEventListener('click', () => {
    if (asceticGuide) {
        setGuidePage(1);
        openContentPanel(asceticGuide);
    }
})

function setGuidePage(page: 1 | 2): void {
    if (!guidePages || !guidePageCount || !guidePagePrev || !guidePageNext) return;
    guidePages.classList.toggle('show-second-page', page === 2);
    guidePageCount.textContent = `${page} / 2`;
    guidePagePrev.disabled = page === 1;
    guidePageNext.disabled = page === 2;
    if (asceticGuide) asceticGuide.scrollTop = 0;
}

const playGuidePageTurnSound = (): void => {
    pageTurnSound.currentTime = 0;
    void pageTurnSound.play().catch(() => undefined);
};

guidePagePrev?.addEventListener('click', () => {
    playGuidePageTurnSound();
    setGuidePage(1);
});
guidePageNext?.addEventListener('click', () => {
    playGuidePageTurnSound();
    setGuidePage(2);
});
//Назад
document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const btn = event.target.closest<HTMLElement>('.back');
    if (!btn || privacyView?.contains(btn)) return;

    if (!contentPanels.some((panel) => panel.contains(btn))) return;
    returnToBurgerMenu();
});

//Коменти
btnComments?.addEventListener('click', () => {
    if (comments) openContentPanel(comments, 'block');
})
//Контакти
btnContact?.addEventListener('click', () => {
    if (contact) openContentPanel(contact);
})
//Шаблони
temple?.addEventListener('click', () => {
      window.location.href = './example.html?from=buttons&showTemplates=1';
})

const savetemple = document.querySelector<HTMLElement>('.savetemple');

savetemple?.addEventListener('click', () => {
    window.location.href = './ascetic.html?from=buttons';
});


function restoreActivePanel(): void {
    const savedIndex = sessionStorage.getItem('activePanel');

    if (savedIndex === null) return;

    const panel = contentPanels[Number(savedIndex)];

    if (!panel) return;

    openContentPanel(panel, panel === comments ? 'block' : 'flex');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreActivePanel);
} else {
    restoreActivePanel();
}

// Push-уведомления

const enablePush = document.querySelector<HTMLButtonElement>('#enable-push');
const pushStatus = document.querySelector<HTMLElement>('#push-status');

enablePush?.addEventListener('click', async () => {
    const t = translations[currentLanguage];

    if (pushStatus) {
        pushStatus.textContent = t.pushConnecting;
    }

    enablePush.disabled = true;

    try {
        const token = await enablePushNotifications();

        if (pushStatus) {
            pushStatus.textContent = token
                ? t.pushEnabled
                : t.pushFailed;
        }

    } catch (error) {
        console.error('Push notification setup failed:', error);
        if (pushStatus) pushStatus.textContent = t.pushFailed;
    } finally {
        enablePush.disabled = false;
    }
});

