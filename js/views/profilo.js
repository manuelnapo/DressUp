// =====================================================================
// DressUp — Vista: Profilo & La Tua Foto (#profilo)
// =====================================================================

window.ViewProfilo = (function () {

  function render() {
    const state = window.DressUpState.get();
    const bio = state.biometrics;
    const photoSrc = state.userPhoto || 'assets/looks/base-studio.png';

    return `
<div class="flex flex-col w-full px-margin pb-6 gap-space-lg">

  <!-- Header -->
  <section class="flex flex-col gap-1 pt-2">
    <span class="font-label-sm text-label-sm uppercase text-secondary tracking-widest">Il Tuo Profilo</span>
    <h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">La Tua Foto</h1>
    <p class="font-body-md text-body-md text-on-surface-variant">Foto a figura intera per provare i vestiti del tuo armadio.</p>
  </section>

  <!-- Foto Card -->
  <section class="relative w-full rounded-lg overflow-hidden bg-surface-container-low shadow-sm flex flex-col">
    <div class="relative w-full aspect-[3/4] bg-surface-container overflow-hidden group">
      <img id="profilo-foto-display" src="${photoSrc}"
        alt="La tua foto profilo"
        class="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]" />

      <!-- Badge foto attiva -->
      <div class="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-sm">
        <span class="w-2 h-2 rounded-full ${state.userPhotoIsCustom ? 'bg-secondary' : 'bg-on-surface-variant'}"></span>
        <span class="font-label-sm text-label-sm text-on-surface uppercase tracking-wider">
          ${state.userPhotoIsCustom ? 'Foto Personale Attiva' : 'Foto Studio Demo'}
        </span>
      </div>

      <!-- Quick actions in alto destra -->
      <div class="absolute top-3 right-3 flex flex-col gap-2">
        <button id="btn-upload-photo-quick" type="button" aria-label="Carica nuova foto" class="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface active:scale-95 transition-transform">
          <span class="material-symbols-outlined text-[20px]">photo_camera</span>
        </button>
        <button id="btn-use-demo-photo" type="button" aria-label="Usa foto demo" class="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface-variant active:scale-95 transition-transform" title="Usa foto studio demo">
          <span class="material-symbols-outlined text-[20px]">person</span>
        </button>
      </div>
    </div>

    <!-- Panel azioni foto -->
    <div class="p-4 flex flex-col gap-3 bg-surface-container-lowest">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-2.5 h-2.5 rounded-full ${state.userPhotoIsCustom ? 'bg-secondary animate-pulse' : 'bg-on-surface-variant'}"></div>
          <span class="font-headline-sm text-headline-sm text-on-surface">Foto Attiva</span>
        </div>
        <span class="font-label-sm text-label-sm text-on-surface-variant uppercase">In uso</span>
      </div>
      <p class="font-body-sm text-body-sm text-on-surface-variant">
        Questa è la foto utilizzata per tutte le prove nel camerino virtuale.
        ${state.userPhotoIsCustom ? 'Stai usando la tua foto personale.' : 'Stai usando la foto studio demo — puoi sostituirla con la tua!'}
      </p>
      <div class="flex flex-col gap-1.5">
        <label id="label-upload-photo" class="w-full py-3 px-4 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer">
          <span class="material-symbols-outlined text-[20px]">photo_camera</span>
          <span>Carica la Tua Foto</span>
          <input id="input-photo-upload" type="file" accept="image/*" class="hidden" />
        </label>
        <button id="btn-use-demo-static" type="button" class="w-full py-2 px-4 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md flex items-center justify-center gap-2 active:scale-[0.98] transition-all">
          <span class="material-symbols-outlined text-[16px]">auto_awesome</span>
          Usa foto studio demo
        </button>
        <span class="font-body-sm text-body-sm text-center text-on-surface-variant">La nuova foto sovrascriverà quella attuale</span>
      </div>
    </div>
  </section>

  <!-- Profilo Biometrico -->
  <section class="flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-secondary text-[20px]">straighten</span>
        <h2 class="font-headline-sm text-headline-sm text-on-surface">Profilo Biometrico &amp; Taglia</h2>
      </div>
      <button id="btn-edit-biometrics" type="button" class="font-label-md text-label-md text-secondary font-semibold hover:underline">
        Modifica
      </button>
    </div>

    <div class="grid grid-cols-2 gap-2.5">
      <div class="p-3.5 rounded-DEFAULT bg-surface-container-lowest shadow-sm flex flex-col gap-1">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-sm text-label-sm uppercase tracking-wider">Altezza Reale</span>
          <span class="material-symbols-outlined text-[16px]">height</span>
        </div>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="font-headline-md text-headline-md text-on-surface font-semibold">${bio.height}</span>
          <span class="font-label-md text-label-md text-on-surface-variant">cm</span>
        </div>
        <span class="font-body-sm text-body-sm text-on-surface-variant/80">Proporzione 1:8 aurea</span>
      </div>

      <div class="p-3.5 rounded-DEFAULT bg-surface-container-lowest shadow-sm flex flex-col gap-1">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-sm text-label-sm uppercase tracking-wider">Taglia Riferimento</span>
          <span class="material-symbols-outlined text-[16px]">checkroom</span>
        </div>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="font-headline-sm text-headline-sm text-on-surface">${bio.size}</span>
        </div>
        <span class="font-body-sm text-body-sm text-on-surface-variant/80">Calzata regolare</span>
      </div>

      <div class="p-3.5 rounded-DEFAULT bg-surface-container-lowest shadow-sm flex flex-col gap-1">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-sm text-label-sm uppercase tracking-wider">Silhouette</span>
          <span class="material-symbols-outlined text-[16px]">accessibility</span>
        </div>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="font-headline-sm text-headline-sm text-on-surface">${bio.silhouette}</span>
        </div>
        <span class="font-body-sm text-body-sm text-on-surface-variant/80">Fianchi e spalle bilanciati</span>
      </div>

      <div class="p-3.5 rounded-DEFAULT bg-surface-container-lowest shadow-sm flex flex-col gap-1">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="font-label-sm text-label-sm uppercase tracking-wider">Guida Posa</span>
          <span class="material-symbols-outlined text-[16px]">wb_sunny</span>
        </div>
        <div class="flex items-baseline gap-1 mt-1">
          <span class="font-headline-sm text-headline-sm text-on-surface">${bio.pose}</span>
        </div>
        <span class="font-body-sm text-body-sm text-on-surface-variant/80">Illuminazione zenitale</span>
      </div>
    </div>
  </section>

  <!-- Consigli per uno scatto ottimale -->
  <section class="p-4 rounded-lg bg-surface-container-low shadow-sm flex flex-col gap-3">
    <div class="flex items-center gap-2">
      <div class="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
        <span class="material-symbols-outlined text-[18px]">tips_and_updates</span>
      </div>
      <div>
        <h3 class="font-headline-sm text-headline-sm text-on-surface leading-snug">Consigli per uno Scatto Ottimale</h3>
        <p class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Posa frontale • Figura intera • Buona luce</p>
      </div>
    </div>
    <div class="flex flex-col gap-2.5 pt-1">
      ${[
        { icon: 'accessibility_new', title: 'Posa Naturale e Frontale', desc: 'Resta in piedi a figura intera, braccia rilassate lungo i fianchi e sguardo dritto verso la fotocamera.' },
        { icon: 'styler', title: 'Abbigliamento Aderente', desc: 'Indossa abiti sagomati o sportivi per rilevare correttamente proporzioni, spalle e vita.' },
        { icon: 'light_mode', title: 'Luce Diffusa e Sfondo Neutro', desc: 'Scegli una parete pulita e una buona illuminazione frontale senza ombre marcate.' },
      ].map(tip => `
      <div class="flex items-start gap-3 p-2.5 rounded-DEFAULT bg-surface-container-lowest">
        <div class="w-7 h-7 rounded-full bg-surface-container flex-none flex items-center justify-center text-secondary">
          <span class="material-symbols-outlined text-[16px]">${tip.icon}</span>
        </div>
        <div class="flex flex-col">
          <span class="font-label-md text-label-md text-on-surface font-semibold">${tip.title}</span>
          <span class="font-body-sm text-body-sm text-on-surface-variant leading-tight">${tip.desc}</span>
        </div>
      </div>`).join('')}
    </div>
  </section>

  <!-- CTA Avvia Try-On -->
  <section>
    <a href="#camerino" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all">
      <span class="material-symbols-outlined text-[20px]">auto_fix_high</span>
      Vai al Camerino Virtuale
    </a>
  </section>

</div>`;
  }

  function bindEvents() {
    // Upload foto utente
    const inputUpload = document.getElementById('input-photo-upload');
    const profiloDisplay = document.getElementById('profilo-foto-display');

    function handlePhotoUpload(file) {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        const dataUrl = e.target.result;
        window.DressUpState.setUserPhoto(dataUrl, true);
        if (profiloDisplay) profiloDisplay.src = dataUrl;
        const headerAvatar = document.getElementById('header-avatar-img');
        if (headerAvatar) headerAvatar.src = dataUrl;
        window.DressUpApp.showToast('Foto personale caricata con successo!');
      };
      reader.readAsDataURL(file);
    }

    if (inputUpload) {
      inputUpload.addEventListener('change', (e) => handlePhotoUpload(e.target.files[0]));
    }

    // Pulsante quick upload (nell'immagine)
    const btnQuick = document.getElementById('btn-upload-photo-quick');
    if (btnQuick) {
      btnQuick.addEventListener('click', () => document.getElementById('input-photo-upload')?.click());
    }

    // Usa foto demo
    const btnDemoMain = document.getElementById('btn-use-demo-static');
    const btnDemoQuick = document.getElementById('btn-use-demo-photo');
    function useDemoPhoto() {
      window.DressUpState.setUserPhoto('assets/looks/base-studio.png', false);
      if (profiloDisplay) profiloDisplay.src = 'assets/looks/base-studio.png';
      const headerAvatar = document.getElementById('header-avatar-img');
      if (headerAvatar) headerAvatar.src = 'assets/looks/base-studio.png';
      window.DressUpApp.showToast('Foto studio demo impostata come attiva.');
    }
    if (btnDemoMain) btnDemoMain.addEventListener('click', useDemoPhoto);
    if (btnDemoQuick) btnDemoQuick.addEventListener('click', useDemoPhoto);

    // Modifica profilo biometrico
    const btnEditBio = document.getElementById('btn-edit-biometrics');
    if (btnEditBio) {
      btnEditBio.addEventListener('click', () => {
        const bio = window.DressUpState.get().biometrics;
        document.getElementById('bio-height').value = bio.height;
        document.getElementById('bio-size').value = bio.size;
        document.getElementById('bio-silhouette').value = bio.silhouette;
        document.getElementById('bio-pose').value = bio.pose;
        window.DressUpApp.openModal('modal-biometrics');
      });
    }

    // Salva profilo biometrico
    const formBio = document.getElementById('form-biometrics');
    if (formBio && !formBio.dataset.bound) {
      formBio.dataset.bound = '1';
      formBio.addEventListener('submit', (e) => {
        e.preventDefault();
        window.DressUpState.set((s) => {
          s.biometrics.height = parseInt(document.getElementById('bio-height').value) || s.biometrics.height;
          s.biometrics.size = document.getElementById('bio-size').value || s.biometrics.size;
          s.biometrics.silhouette = document.getElementById('bio-silhouette').value;
          s.biometrics.pose = document.getElementById('bio-pose').value;
        });
        window.DressUpApp.closeModal('modal-biometrics');
        window.DressUpApp.showToast('Profilo biometrico aggiornato.');
        // Re-render vista
        window.DressUpApp.navigate('profilo');
      });
    }
  }

  return { render, bindEvents };
})();
