// =====================================================================
// DressUp — Vista: Camerino Virtuale (#camerino)
// =====================================================================

window.ViewCamerino = (function () {

  let _activeRailCat = 'Tutti';

  const LIGHT_OPTIONS = [
    { key: 'studio', label: 'Studio', icon: 'light_mode' },
    { key: 'warm', label: 'Calda', icon: 'wb_sunny' },
    { key: 'evening', label: 'Sera', icon: 'nights_stay' },
  ];

  function renderMetadataStrip(wardrobe, activeIds) {
    const firstG = wardrobe.find((g) => g.id === activeIds[0]);
    if (activeIds.length > 0 && firstG) {
      return `
      <div class="absolute bottom-3 inset-x-3 z-20 bg-surface-container-lowest/92 backdrop-blur-xl p-3 shadow-lg flex items-center justify-between rounded-lg">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-DEFAULT bg-surface-container-high overflow-hidden flex-shrink-0">
            <img src="${firstG.img}" alt="${firstG.name}" class="w-full h-full object-contain mix-blend-multiply" />
          </div>
          <div class="flex flex-col min-w-0">
            <span id="camerino-garment-label" class="font-headline-sm text-headline-sm leading-tight text-on-surface truncate">${activeIds.length > 1 ? window.TryOnEngine.resolveOutfitLabel(activeIds) : firstG.name}</span>
            <span id="camerino-garment-brand" class="font-body-sm text-body-sm text-on-surface-variant truncate">${firstG.brand} • ${firstG.size}</span>
          </div>
        </div>
        <div class="flex flex-col items-end flex-shrink-0 ml-2">
          <span class="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">Disponibilità</span>
          <span class="font-headline-sm text-headline-sm text-on-surface leading-tight text-[15px]">In Armadio</span>
        </div>
      </div>`;
    }
    return `
      <div class="absolute bottom-3 inset-x-3 z-20 bg-surface-container-lowest/92 backdrop-blur-xl p-3 shadow-lg flex items-center justify-center rounded-lg">
        <span class="font-body-sm text-body-sm text-on-surface-variant">Seleziona un capo dall'armadio per iniziare</span>
      </div>`;
  }

  function updateMetadataStrip() {
    const state = window.DressUpState.get();
    const container = document.getElementById('camerino-metadata-strip');
    if (container) {
      container.innerHTML = renderMetadataStrip(state.wardrobe, state.camerino.activeGarmentIds || []);
    }
  }

  function renderWardrobeRail(wardrobe, activeIds) {
    const items = wardrobe.map((g) => {
      const isActive = activeIds.includes(g.id);
      return `
<div class="w-28 flex-shrink-0 flex flex-col gap-1.5 cursor-pointer relative garment-rail-item ${isActive ? 'active' : ''}" data-garment-id="${g.id}">
  <div class="w-full aspect-[3/4] rounded-DEFAULT bg-surface-container relative overflow-hidden ${isActive ? 'shadow-md ring-2 ring-secondary' : 'shadow-sm transition-all hover:shadow-md'}">
    <img src="${g.img}" alt="${g.name}" class="w-full h-full object-contain mix-blend-multiply" />
    ${isActive ? `
    <div class="absolute inset-0 bg-secondary/12 flex items-center justify-center">
      <div class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-md">
        <span class="material-symbols-outlined text-[16px]">done</span>
      </div>
    </div>
    <div class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-primary/80 backdrop-blur-sm">
      <span class="font-label-sm text-label-sm text-on-primary text-[9px] uppercase">Indossato</span>
    </div>` : `
    <div class="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-sm">
      <span class="font-label-sm text-label-sm text-on-surface text-[9px]">${g.fabric ? g.fabric.split(' ').slice(0,2).join(' ') : g.category}</span>
    </div>`}
  </div>
  <div class="flex flex-col">
    <span class="font-label-md text-label-md text-on-surface font-semibold truncate">${g.name.split(' ').slice(0, 2).join(' ')}</span>
    <span class="font-body-sm text-body-sm text-on-surface-variant truncate">${g.brand}</span>
  </div>
</div>`;
    });

    // Aggiungi pulsante "Aggiungi capo"
    items.push(`
<button id="rail-add-garment" class="w-28 flex-shrink-0 flex flex-col items-center justify-center aspect-[3/4] rounded-DEFAULT bg-surface-container-low hover:bg-surface-container transition-colors gap-2 text-on-surface-variant" type="button">
  <div class="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface shadow-sm">
    <span class="material-symbols-outlined text-[20px]">add</span>
  </div>
  <span class="font-label-sm text-label-sm text-center uppercase tracking-wider">Aggiungi Capo</span>
</button>`);

    return items.join('');
  }

  function render() {
    _activeRailCat = 'Tutti';
    const state = window.DressUpState.get();
    const { camerino, wardrobe, userPhoto } = state;
    const activeIds = camerino.activeGarmentIds || [];
    const lookKey = window.TryOnEngine.resolveLookKey(activeIds);
    const lookData = window.DRESSUP_ASSETS.LOOKS[lookKey] || window.DRESSUP_ASSETS.LOOKS['base-studio'];
    const baseSrc = userPhoto || 'assets/looks/base-studio.png';
    const lightClass = `light-${camerino.lighting || 'studio'}`;

    const hasGarment = activeIds.length > 0;
    const displaySrc = hasGarment ? lookData.src : baseSrc;
    const displayAlt = hasGarment ? lookData.label : 'La tua foto base';

    // Check prerequisiti
    const hasPhoto = !!userPhoto;
    const hasWardrobe = wardrobe.length > 0;

    if (!hasPhoto || !hasWardrobe) {
      return `
<div class="flex flex-col w-full px-margin py-8 gap-6 items-center">
  <div class="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center">
    <span class="material-symbols-outlined text-[40px] text-secondary">auto_fix_high</span>
  </div>
  <div class="flex flex-col items-center gap-2 text-center">
    <span class="font-label-sm text-label-sm uppercase text-secondary tracking-widest">Camerino Virtuale</span>
    <h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Prima di iniziare</h1>
    <p class="font-body-md text-body-md text-on-surface-variant max-w-xs">
      ${!hasPhoto ? 'Carica la tua foto profilo e aggiungi almeno un capo all\'armadio per avviare la prova virtuale.' : 'Aggiungi almeno un capo al tuo armadio per avviare il try-on.'}
    </p>
  </div>
  <div class="flex flex-col w-full gap-2.5 max-w-xs">
    ${!hasPhoto ? `<a href="#profilo" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md">
      <span class="material-symbols-outlined text-[20px]">photo_camera</span> Carica la Tua Foto
    </a>` : ''}
    ${!hasWardrobe ? `<a href="#armadio" class="w-full h-12 rounded-full ${hasPhoto ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container text-on-surface'} font-label-lg text-label-lg flex items-center justify-center gap-2">
      <span class="material-symbols-outlined text-[20px]">checkroom</span> Aggiungi Capi all'Armadio
    </a>` : ''}
    <button id="btn-load-demo-state" type="button" class="w-full h-12 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-surface-container-high transition-colors">
      <span class="material-symbols-outlined text-[18px]">auto_awesome</span> Attiva Demo Completa
    </button>
  </div>
</div>`;
    }

    return `
<div class="flex flex-col w-full relative">

  <!-- Viewport Stage -->
  <section class="relative w-full px-margin pt-2 pb-6">

    <!-- Intestazione Prova Virtuale (statica) + Luce -->
    <div class="w-full flex items-center justify-between mb-3">
      <div class="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-surface-container rounded-full text-on-surface select-none">
        <span class="material-symbols-outlined text-[15px] text-secondary">checkroom</span>
        <span class="font-label-md text-label-md">Prova Virtuale</span>
      </div>
      <!-- Luce atelier -->
      <div class="relative">
        <button id="btn-lighting-toggle" type="button" aria-label="Cambia luce atelier" class="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface transition-transform active:scale-90">
          <span class="material-symbols-outlined text-[18px]">${LIGHT_OPTIONS.find(l => l.key === (camerino.lighting||'studio'))?.icon || 'light_mode'}</span>
        </button>
        <div id="lighting-menu" class="hidden absolute right-0 top-11 bg-surface-container-lowest rounded-lg shadow-xl border border-on-surface/8 p-1.5 flex flex-col gap-0.5 z-30 min-w-[130px]">
          ${LIGHT_OPTIONS.map(l => `
          <button class="light-opt flex items-center gap-2 px-3 py-2 rounded-DEFAULT text-left font-body-sm text-body-sm ${camerino.lighting === l.key ? 'bg-surface-container text-on-surface' : 'text-on-surface-variant hover:bg-surface-container/50'}" data-light="${l.key}" type="button">
            <span class="material-symbols-outlined text-[16px]">${l.icon}</span> ${l.label}
          </button>`).join('')}
        </div>
      </div>
    </div>

    <!-- Specchio Virtuale Canvas -->
    <div id="camerino-frame" class="relative w-full aspect-[9/14] rounded-lg overflow-hidden bg-surface-container shadow-xl flex items-center justify-center select-none group ${lightClass} transition-filter duration-500">

      <!-- Layer Principale (foto base o look indossato) -->
      <div id="ai-layer" class="absolute inset-0 w-full h-full">
        <img id="camerino-ai-img" src="${displaySrc}" alt="${displayAlt}" class="w-full h-full object-cover object-top" />
        <!-- Gradient AI (solo con capo indossato) -->
        <div id="ai-gradient" class="absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent pointer-events-none transition-opacity duration-300 ${hasGarment ? 'opacity-100' : 'opacity-0'}"></div>
      </div>

      <!-- Neural Scan Beam -->
      <div id="neural-scan-beam" class="hidden absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-80 z-20 pointer-events-none"></div>

      <!-- Badge stato -->
      <div class="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-sm">
        <span id="camerino-status-dot" class="w-2 h-2 rounded-full ${hasGarment ? 'bg-secondary animate-pulse' : 'bg-on-surface-variant'}"></span>
        <span id="camerino-status-text" class="font-label-sm text-label-sm text-on-surface uppercase tracking-wider">${hasGarment ? 'Anteprima Indossata' : 'Foto Originale'}</span>
      </div>

      <!-- Fit Pins (solo con capo indossato) -->
      <div id="fit-pins" class="absolute inset-0 pointer-events-none transition-opacity duration-300 ${hasGarment ? '' : 'hidden'}">
        ${window.DRESSUP_ASSETS.FIT_PINS.map(pin => `
        <div class="absolute pointer-events-auto" style="top:${pin.posTop};left:${pin.posLeft}">
          <button class="fit-pin-btn w-7 h-7 rounded-full bg-surface-container-lowest/95 backdrop-blur-md shadow-md flex items-center justify-center group-hover:scale-110 transition-transform"
            data-pin-title="${pin.title}" data-pin-desc="${pin.desc}" type="button">
            <span class="material-symbols-outlined text-[15px] text-secondary">${pin.icon}</span>
          </button>
        </div>`).join('')}
      </div>

      <!-- Strumenti laterali -->
      <div class="absolute top-4 right-4 z-20 flex flex-col gap-2.5">
        <button id="btn-zoom" aria-label="Zoom" type="button" class="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface transition-transform active:scale-95">
          <span class="material-symbols-outlined text-[20px]">zoom_in</span>
        </button>
        <button id="btn-bookmark-outfit" aria-label="Salva outfit" type="button" class="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface active:scale-95 hover:text-secondary transition-all">
          <span class="material-symbols-outlined text-[20px]">bookmark_add</span>
        </button>
        <button id="btn-share-look" aria-label="Condividi" type="button" class="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface transition-transform active:scale-95">
          <span class="material-symbols-outlined text-[20px]">ios_share</span>
        </button>
      </div>

      <!-- Metadata strip bottom -->
      <div id="camerino-metadata-strip">
        ${renderMetadataStrip(wardrobe, activeIds)}
      </div>

    </div>
  </section>

  <!-- Rail Armadio -->
  <section class="w-full px-margin pb-4">
    <div class="w-full bg-surface-container-lowest rounded-lg p-4 shadow-sm flex flex-col gap-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[20px] text-secondary">checkroom</span>
          <h2 class="font-headline-sm text-headline-sm text-on-surface">Scegli dall'Armadio</h2>
        </div>
        <span class="font-label-md text-label-md text-on-surface-variant uppercase">${wardrobe.length} Capi</span>
      </div>

      <!-- Filtri categoria rail -->
      <div class="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
        ${['Tutti','Giacche','Capospalla','Maglie & Knit','Pantaloni'].map((cat, i) => `
        <button class="rail-cat-btn px-3.5 py-1 rounded-full font-label-md text-label-md whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}" data-rail-cat="${cat}" type="button">
          ${cat}
        </button>`).join('')}
      </div>

      <!-- Rail capi -->
      <div id="garment-rail" class="flex gap-3 overflow-x-auto pt-1 pb-2 no-scrollbar">
        ${renderWardrobeRail(wardrobe, activeIds)}
      </div>
    </div>
  </section>

  <!-- Bottom Actions -->
  <section class="sticky bottom-0 z-30 w-full px-margin pb-4 pt-2 bg-gradient-to-t from-surface via-surface/95 to-transparent">
    <div class="w-full flex items-center gap-2.5">
      <button id="btn-combina" type="button" class="flex-1 h-12 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm">
        <span class="material-symbols-outlined text-[18px]">layers</span>
        <span>Combina</span>
      </button>
      <button id="btn-salva-lookbook" type="button" class="flex-[1.4] h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all">
        <span class="material-symbols-outlined text-[18px]" style="font-variation-settings:'FILL' 1">bookmark</span>
        <span>Salva nel Lookbook</span>
      </button>
    </div>
  </section>

</div>`;
  }

  function bindEvents() {
    const state = window.DressUpState.get();

    // Load demo state button
    const btnDemo = document.getElementById('btn-load-demo-state');
    if (btnDemo) {
      btnDemo.addEventListener('click', () => {
        window.DressUpState.reset();
        window.DressUpApp.showToast('Demo ripristinata — tutto pronto!');
        window.DressUpApp.navigate('camerino');
      });
    }

    // Fit pins
    document.querySelectorAll('.fit-pin-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.dataset.pinTitle;
        const desc = btn.dataset.pinDesc;
        document.getElementById('fabric-modal-title').textContent = title;
        document.getElementById('fabric-modal-desc').textContent = desc;
        window.DressUpApp.openModal('modal-fabric-detail');
      });
    });

    // Zoom
    let isZoomed = window.DressUpState.get().camerino.zoomed || false;
    const btnZoom = document.getElementById('btn-zoom');
    if (btnZoom) {
      btnZoom.addEventListener('click', () => {
        isZoomed = !isZoomed;
        const aiLayer = document.getElementById('ai-layer');
        const scale = isZoomed ? 'scale(1.35) translateY(5%)' : 'scale(1)';
        const trans = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        if (aiLayer) { aiLayer.style.transform = scale; aiLayer.style.transition = trans; }
        btnZoom.querySelector('span').textContent = isZoomed ? 'zoom_out' : 'zoom_in';
        window.DressUpState.set((s) => { s.camerino.zoomed = isZoomed; });
      });
    }

    // Bookmark
    const btnBook = document.getElementById('btn-bookmark-outfit');
    if (btnBook) {
      btnBook.addEventListener('click', () => openSaveLookModal());
    }

    // Share
    const btnShare = document.getElementById('btn-share-look');
    if (btnShare) {
      btnShare.addEventListener('click', () => {
        if (navigator.share) {
          navigator.share({ title: 'DressUp Virtual Try-On', text: 'Guarda il mio look con DressUp!' }).catch(() => {});
        } else {
          window.DressUpApp.showToast('Link privato di rendering generato');
        }
      });
    }

    // Luce
    const btnLight = document.getElementById('btn-lighting-toggle');
    const lightMenu = document.getElementById('lighting-menu');
    if (btnLight && lightMenu) {
      btnLight.addEventListener('click', (e) => {
        e.stopPropagation();
        lightMenu.classList.toggle('hidden');
      });
      document.addEventListener('click', () => lightMenu.classList.add('hidden'));
    }

    document.querySelectorAll('.light-opt').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const lk = btn.dataset.light;
        window.DressUpState.set((s) => { s.camerino.lighting = lk; });
        const frame = document.getElementById('camerino-frame');
        if (frame) {
          frame.classList.remove('light-studio','light-warm','light-evening');
          frame.classList.add('light-' + lk);
        }
        if (lightMenu) lightMenu.classList.add('hidden');
        window.DressUpApp.showToast('Luce ' + btn.textContent.trim() + ' attivata');
      });
    });

    // Rail capi — toggle selezione e rimozione
    bindRailItems();

    // Rail add garment
    const railAdd = document.getElementById('rail-add-garment');
    if (railAdd) {
      railAdd.addEventListener('click', () => window.DressUpApp.navigate('armadio'));
    }

    // Rail categoria filter
    document.querySelectorAll('.rail-cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.rail-cat-btn').forEach((b) => {
          b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
          b.classList.add('bg-surface-container', 'text-on-surface-variant');
        });
        btn.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
        btn.classList.remove('bg-surface-container', 'text-on-surface-variant');
        _activeRailCat = btn.dataset.railCat;
        rerenderRailByCategory(_activeRailCat);
      });
    });

    // Combina mode
    const btnCombina = document.getElementById('btn-combina');
    if (btnCombina) {
      btnCombina.addEventListener('click', () => {
        const isCombine = !window.DressUpState.get().camerino._combineMode;
        window.DressUpState.set((s) => { s.camerino._combineMode = isCombine; });
        btnCombina.classList.toggle('bg-secondary', isCombine);
        btnCombina.classList.toggle('text-on-secondary', isCombine);
        btnCombina.classList.toggle('bg-surface-container', !isCombine);
        btnCombina.classList.toggle('text-on-surface', !isCombine);
        window.DressUpApp.showToast(isCombine ? 'Modalità Combina: seleziona più capi' : 'Modalità singola riattivata');
      });
    }

    // Salva nel Lookbook
    const btnSalva = document.getElementById('btn-salva-lookbook');
    if (btnSalva) {
      btnSalva.addEventListener('click', () => openSaveLookModal());
    }

    // Form salva look (solo se non già bindato)
    const formLook = document.getElementById('form-save-look');
    if (formLook && !formLook.dataset.bound) {
      formLook.dataset.bound = '1';
      formLook.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('look-title').value.trim();
        const occasion = document.getElementById('look-occasion').value;
        if (!title) return;
        window.DressUpState.saveLook(title, occasion);
        window.DressUpApp.closeModal('modal-save-look');
        window.DressUpApp.showToast('Look "' + title + '" salvato nel Lookbook!');
        document.getElementById('look-title').value = '';
      });
    }
  }

  function openSaveLookModal() {
    const activeIds = window.DressUpState.get().camerino.activeGarmentIds;
    if (!activeIds || activeIds.length === 0) {
      window.DressUpApp.showToast('Seleziona almeno un capo prima di salvare.');
      return;
    }
    const suggested = window.TryOnEngine.resolveOutfitLabel(activeIds);
    document.getElementById('look-title').value = suggested;
    window.DressUpApp.openModal('modal-save-look');
  }

  function rerenderRail() {
    rerenderRailByCategory(_activeRailCat);
  }

  function rerenderRailByCategory(cat) {
    const state = window.DressUpState.get();
    let items = cat === 'Tutti' ? state.wardrobe : state.wardrobe.filter((g) => g.category === cat);
    const rail = document.getElementById('garment-rail');
    if (rail) {
      rail.innerHTML = renderWardrobeRail(items, state.camerino.activeGarmentIds);
      bindRailItems();
      const railAdd = document.getElementById('rail-add-garment');
      if (railAdd) railAdd.addEventListener('click', () => window.DressUpApp.navigate('armadio'));
    }
  }

  function bindRailItems() {
    document.querySelectorAll('.garment-rail-item').forEach((item) => {
      item.addEventListener('click', () => {
        const id = item.dataset.garmentId;
        const camerino = window.DressUpState.get().camerino;
        const currentIds = camerino.activeGarmentIds || [];
        const isAlreadySelected = currentIds.includes(id);

        if (camerino._combineMode) {
          window.DressUpState.toggleCamerinoGarment(id);
        } else if (isAlreadySelected) {
          // Secondo clic sullo stesso capo: rimuovilo dall'anteprima
          window.DressUpState.set((s) => { s.camerino.activeGarmentIds = []; });
        } else {
          window.DressUpState.setActiveCamerinoGarment(id);
        }

        const activeIds = window.DressUpState.get().camerino.activeGarmentIds || [];
        if (activeIds.length === 0) {
          window.TryOnEngine.resetToBasePhoto();
          window.DressUpApp.showToast('Capo rimosso — foto originale ripristinata');
        } else {
          window.TryOnEngine.startNeuralRendering(activeIds, () => {});
        }
        updateMetadataStrip();
        rerenderRail();
      });
    });
  }

  return { render, bindEvents };
})();
