// =====================================================================
// DressUp — App Shell: Router, Nav, Modali, Toast
// Punto d'ingresso principale — si carica per ultimo
// =====================================================================

(function () {
  // ---- Mappa delle viste ----
  const VIEWS = {
    profilo: { view: () => window.ViewProfilo, label: 'Profilo', subtitle: 'Body Scan' },
    armadio: { view: () => window.ViewArmadio, label: 'Armadio', subtitle: 'Guardaroba' },
    camerino: { view: () => window.ViewCamerino, label: 'Camerino', subtitle: 'Atelier' },
    lookbook: { view: () => window.ViewLookbook, label: 'Lookbook', subtitle: 'Archivio' },
  };

  const NAV_ITEMS = [
    { key: 'armadio', icon: 'checkroom', label: 'Armadio' },
    { key: 'camerino', icon: 'auto_fix_high', label: 'Camerino' },
    { key: 'lookbook', icon: 'style', label: 'Lookbook' },
    { key: 'profilo', icon: 'accessibility_new', label: 'Profilo' },
  ];

  let _currentView = null;
  let _toastTimeout = null;
  let _navTimeout = null;

  // ---- Navigazione ----
  function navigate(viewKey, pushHistory) {
    if (!VIEWS[viewKey]) viewKey = 'camerino';
    _currentView = viewKey;

    // Aggiorna subito nav e sottotitolo header per feedback visivo immediato
    renderNav(viewKey);
    const subtitle = document.getElementById('header-subtitle');
    if (subtitle) subtitle.textContent = VIEWS[viewKey].subtitle || 'Atelier';

    // Render HTML della vista
    const viewModule = VIEWS[viewKey].view();
    const main = document.getElementById('app-main');
    if (!main || !viewModule) return;

    // Smooth out (annulla eventuali transizioni precedenti in corso)
    clearTimeout(_navTimeout);
    main.style.opacity = '0';
    main.style.transition = 'opacity 0.15s ease';

    _navTimeout = setTimeout(() => {
      main.innerHTML = viewModule.render();
      main.style.opacity = '1';

      // Bind eventi della vista
      if (typeof viewModule.bindEvents === 'function') {
        viewModule.bindEvents();
      }

      // Bind eventi modali globali (ri-bind a ogni navigazione)
      bindGlobalModalTriggers();

      // Scrolla in cima
      main.scrollTop = 0;
      window.scrollTo(0, 0);
    }, 150);

    // History
    if (pushHistory !== false) {
      history.pushState({ view: viewKey }, '', '#' + viewKey);
    }
  }

  // ---- Bottom Nav ----
  function bindNavEvents() {
    const nav = document.getElementById('bottom-nav');
    if (!nav || nav.dataset.bound) return;
    nav.dataset.bound = '1';
    nav.addEventListener('click', (e) => {
      const item = e.target.closest('.nav-item');
      if (!item) return;
      e.preventDefault();
      navigate(item.dataset.navKey);
    });
  }

  function renderNav(activeKey) {
    const nav = document.getElementById('bottom-nav');
    if (!nav) return;
    nav.innerHTML = NAV_ITEMS.map((item) => {
      const isActive = item.key === activeKey;
      if (isActive) {
        return `<a href="#${item.key}" data-nav-key="${item.key}" aria-current="page" class="nav-item flex-1 h-full flex flex-col items-center justify-center -mt-3.5 group">
          <div class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.22)] transition-transform active:scale-95 group-hover:scale-105">
            <span class="material-symbols-outlined text-[24px] text-on-primary">${item.icon}</span>
          </div>
          <span class="nav-label font-label-sm text-label-sm mt-1 text-secondary font-bold">${item.label}</span>
        </a>`;
      }
      return `<a href="#${item.key}" data-nav-key="${item.key}" class="nav-item flex-1 h-full flex flex-col items-center justify-center gap-0.5 text-on-surface-variant transition-all hover:text-on-surface">
        <span class="material-symbols-outlined text-[22px]">${item.icon}</span>
        <span class="nav-label font-label-sm text-label-sm">${item.label}</span>
      </a>`;
    }).join('');
  }

  // ---- Toast ----
  function showToast(message, duration) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.remove('opacity-0', 'pointer-events-none');
    toast.classList.add('opacity-100');

    clearTimeout(_toastTimeout);
    _toastTimeout = setTimeout(() => {
      toast.classList.remove('opacity-100');
      toast.classList.add('opacity-0', 'pointer-events-none');
    }, duration || 2600);
  }

  // ---- Modali ----
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('modal-open');
    document.body.style.overflow = '';
  }

  function bindGlobalModalTriggers() {
    // Pulsanti close generici
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    // Click fuori dal pannello modale chiude
    document.querySelectorAll('[id^="modal-"]').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal.id);
      });
    });

    // Pulsante campanella notifiche
    const btnNotif = document.getElementById('btn-atelier-status');
    if (btnNotif && !btnNotif.dataset.bound) {
      btnNotif.dataset.bound = '1';
      btnNotif.addEventListener('click', () => {
        renderActivityLog();
        openModal('modal-notifications');
      });
    }

    // Reset demo
    const btnReset = document.getElementById('btn-reset-demo');
    if (btnReset && !btnReset.dataset.bound) {
      btnReset.dataset.bound = '1';
      btnReset.addEventListener('click', () => {
        window.DressUpState.reset();
        const headerAvatar = document.getElementById('header-avatar-img');
        if (headerAvatar) headerAvatar.src = 'assets/looks/base-studio.png';
        closeModal('modal-notifications');
        showToast('Demo ripristinata con successo!');
        navigate('camerino');
      });
    }

    // Inizia da zero
    const btnFresh = document.getElementById('btn-start-fresh');
    if (btnFresh && !btnFresh.dataset.bound) {
      btnFresh.dataset.bound = '1';
      btnFresh.addEventListener('click', () => {
        window.DressUpState.fresh();
        const headerAvatar = document.getElementById('header-avatar-img');
        if (headerAvatar) headerAvatar.src = 'assets/looks/base-studio.png';
        closeModal('modal-notifications');
        showToast('Nuovo profilo creato. Carica la tua foto per iniziare.');
        navigate('profilo');
      });
    }

    // Link <a href="#..."> intercettati per navigazione SPA
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const hash = link.getAttribute('href').replace('#', '');
      if (VIEWS[hash] && !link.dataset.bound) {
        link.dataset.bound = '1';
        link.addEventListener('click', (e) => {
          e.preventDefault();
          navigate(hash);
        });
      }
    });
  }

  function renderActivityLog() {
    const log = window.DressUpState.get().activityLog || [];
    const list = document.getElementById('activity-log-list');
    if (!list) return;

    if (log.length === 0) {
      list.innerHTML = `<p class="font-body-sm text-body-sm text-on-surface-variant text-center py-4">Nessuna attività registrata.</p>`;
      return;
    }

    list.innerHTML = log.map((entry) => {
      const d = new Date(entry.ts);
      const time = d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
      return `
<div class="flex items-start gap-3 p-2.5 rounded-DEFAULT bg-surface-container-low">
  <div class="w-7 h-7 rounded-full bg-surface-container flex-none flex items-center justify-center text-secondary">
    <span class="material-symbols-outlined text-[14px]">check_circle</span>
  </div>
  <div class="flex flex-col min-w-0">
    <span class="font-body-sm text-body-sm text-on-surface leading-snug">${entry.msg}</span>
    <span class="font-label-sm text-label-sm text-on-surface-variant uppercase">${time}</span>
  </div>
</div>`;
    }).join('');
  }

  // ---- Aggiorna avatar header dinamicamente ----
  function syncHeaderAvatar() {
    const state = window.DressUpState.get();
    const headerAvatar = document.getElementById('header-avatar-img');
    if (headerAvatar && state.userPhoto) {
      headerAvatar.src = state.userPhoto;
    }
  }

  // ---- Init ----
  function init() {
    bindNavEvents();
    syncHeaderAvatar();

    // Leggi hash iniziale
    const hash = window.location.hash.replace('#', '') || 'camerino';
    navigate(hash in VIEWS ? hash : 'camerino', false);

    // Gestisci back/forward del browser
    window.addEventListener('popstate', (e) => {
      const key = (e.state && e.state.view) || window.location.hash.replace('#', '') || 'camerino';
      navigate(key in VIEWS ? key : 'camerino', false);
    });

    // Esponi globalmente (per onclick inline)
    window.DressUpApp = { navigate, showToast, openModal, closeModal };

    // Log avvio
    window.DressUpState.log('App DressUp avviata — versione demo.');
  }

  // Esponi globalmente prima dell'init (per onclick inline in template render)
  window.DressUpApp = { navigate, showToast, openModal, closeModal };
  // Esponi ViewCamerino._setMode globalmente (per onclick inline nel camerino)
  // (già su window.ViewCamerino, viene usato nei template)

  // Attendi che il DOM sia pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
