// =====================================================================
// DressUp — Vista: Il Mio Armadio (#armadio)
// =====================================================================

window.ViewArmadio = (function () {

  let _searchTerm = '';
  let _activeCategory = 'Tutti';
  let _activeSort = 'recenti';

  const CATEGORIES = ['Tutti', 'Giacche', 'Capospalla', 'Maglie & Knit', 'Pantaloni'];

  function getSortedFiltered(wardrobe) {
    let items = [...wardrobe];

    // Filtro categoria
    if (_activeCategory !== 'Tutti') {
      items = items.filter((g) => g.category === _activeCategory);
    }

    // Filtro ricerca
    if (_searchTerm.trim()) {
      const q = _searchTerm.toLowerCase();
      items = items.filter(
        (g) =>
          g.name.toLowerCase().includes(q) ||
          g.brand.toLowerCase().includes(q) ||
          (g.fabric || '').toLowerCase().includes(q)
      );
    }

    // Ordinamento
    if (_activeSort === 'indossati') {
      items.sort((a, b) => (b.wearCount || 0) - (a.wearCount || 0));
    } else if (_activeSort === 'stagione') {
      items.sort((a, b) => (a.season || '').localeCompare(b.season || ''));
    }
    // 'recenti' = ordine array (già in ordine di inserimento)

    return items;
  }

  function renderGarmentCard(g) {
    return `
<div class="flex flex-col bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm group" data-garment-id="${g.id}">
  <div class="relative w-full aspect-[3/4] bg-surface-container-low flex items-center justify-center p-space-sm overflow-hidden">
    <div class="absolute top-2 left-2 z-10">
      <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm font-bold uppercase shadow-xs">${g.brand}</span>
    </div>
    <button aria-label="Opzioni capo" class="garment-options-btn absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-on-surface shadow-xs transition-transform active:scale-95" data-garment-id="${g.id}" type="button">
      <span class="material-symbols-outlined text-[16px]">more_vert</span>
    </button>
    <img src="${g.img}" alt="${g.name}" class="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
    <!-- Pulsante Prova -->
    <button class="tryon-btn absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md text-secondary shadow-md flex items-center gap-1 active:scale-95 transition-transform" data-garment-id="${g.id}" type="button">
      <span class="material-symbols-outlined text-[16px]">auto_fix_high</span>
      <span class="font-label-sm text-label-sm font-bold">Prova</span>
    </button>
    ${(g.wearCount || 0) > 0 ? `
    <div class="absolute bottom-2 left-2 px-1.5 py-0.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-sm">
      <span class="font-label-sm text-label-sm text-on-surface-variant text-[9px]">${g.wearCount}x indossato</span>
    </div>` : ''}
  </div>
  <div class="p-space-sm flex flex-col gap-0.5">
    <span class="font-headline-sm text-headline-sm text-on-surface truncate">${g.name}</span>
    <div class="flex items-center justify-between text-on-surface-variant">
      <span class="font-body-sm text-body-sm">${g.category}</span>
      <span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant/70">${g.size}</span>
    </div>
  </div>
</div>`;
  }

  function countByCategory(wardrobe, cat) {
    if (cat === 'Tutti') return wardrobe.length;
    return wardrobe.filter((g) => g.category === cat).length;
  }

  function render() {
    const state = window.DressUpState.get();
    const wardrobe = state.wardrobe;
    const filtered = getSortedFiltered(wardrobe);

    return `
<div class="flex flex-col w-full pb-8">

  <!-- Page Header -->
  <div class="px-margin pt-2 pb-space-sm flex flex-col gap-space-xs">
    <div class="flex items-center justify-between">
      <div class="flex items-baseline gap-space-xs">
        <h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">Il Mio Armadio</h1>
      </div>
      <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container rounded-full shadow-sm">
        <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
        <span data-wardrobe-count class="font-label-sm text-label-sm text-on-surface uppercase tracking-wider">${wardrobe.length} Capi Salvati</span>
      </div>
    </div>
    <p class="font-body-sm text-body-sm text-on-surface-variant">Il tuo catalogo personale di abiti e accessori digitalizzati.</p>
  </div>

  <!-- Search Bar -->
  <div class="px-margin pt-space-xs pb-space-sm">
    <div class="relative flex items-center">
      <span class="material-symbols-outlined absolute left-4 text-[20px] text-on-surface-variant pointer-events-none">search</span>
      <input id="armadio-search" type="text" value="${_searchTerm}"
        placeholder="Cerca tra i tuoi vestiti..."
        class="w-full h-12 pl-11 pr-12 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-full focus:outline-none focus:ring-2 focus:ring-secondary/30 transition-colors shadow-sm placeholder:text-on-surface-variant/70" />
      <button aria-label="Filtro avanzato" class="absolute right-2 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface transition-transform active:scale-95" type="button">
        <span class="material-symbols-outlined text-[18px]">tune</span>
      </button>
    </div>
  </div>

  <!-- CTA Aggiungi Capo -->
  <div class="px-margin py-space-xs">
    <button id="btn-add-garment" type="button" class="relative overflow-hidden w-full rounded-lg bg-surface-container-lowest p-space-md shadow-sm transition-all active:scale-[0.99] group cursor-pointer">
      <div class="absolute -right-10 -bottom-10 w-36 h-36 bg-gradient-to-br from-secondary/15 via-secondary/5 to-transparent rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative z-10 flex items-center justify-between gap-space-sm">
        <div class="flex items-center gap-space-sm">
          <div class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform flex-shrink-0">
            <span class="material-symbols-outlined text-[24px]">photo_camera</span>
          </div>
          <div class="flex flex-col min-w-0">
            <span class="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight">+ Aggiungi Nuovo Capo</span>
            <div class="flex items-center gap-1.5 mt-1">
              <span class="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">Aggiungi foto del capo</span>
            </div>
          </div>
        </div>
        <div class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface flex-shrink-0">
          <span class="material-symbols-outlined text-[20px]">add</span>
        </div>
      </div>
    </button>
  </div>

  <!-- Category Pills -->
  <div class="pt-space-sm pb-space-xs">
    <div class="flex items-center gap-space-xs overflow-x-auto px-margin no-scrollbar py-1">
      ${CATEGORIES.map((cat) => `
      <button class="category-pill flex-shrink-0 px-4 py-2 rounded-full font-label-md text-label-md transition-all shadow-sm ${_activeCategory === cat ? 'bg-primary text-on-primary' : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant'}" data-category="${cat}" type="button">
        ${cat} (<span data-category-count="${cat}">${countByCategory(wardrobe, cat)}</span>)
      </button>`).join('')}
    </div>
  </div>

  <!-- Sort Bar -->
  <div class="px-margin pt-space-xs pb-space-xs flex items-center justify-between">
    <div class="flex items-center gap-1.5">
      <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Ordina:</span>
      <div class="flex items-center gap-1 bg-surface-container-low p-0.5 rounded-full shadow-sm">
        ${[['recenti','Più recenti'],['indossati','Più indossati'],['stagione','Stagione']].map(([val, label]) => `
        <button class="sort-btn px-2.5 py-1 rounded-full font-label-sm text-label-sm transition-all ${_activeSort === val ? 'bg-surface-container-lowest text-on-surface font-semibold shadow-xs' : 'text-on-surface-variant'}" data-sort="${val}" type="button">${label}</button>`).join('')}
      </div>
    </div>
    <span data-filtered-count class="font-label-sm text-label-sm text-on-surface-variant">${filtered.length} trovati</span>
  </div>

  <!-- Griglia Capi -->
  <div class="px-margin pt-space-xs" id="wardrobe-grid">
    ${filtered.length === 0
      ? `<div class="col-span-2 py-16 flex flex-col items-center gap-3 text-center text-on-surface-variant">
          <span class="material-symbols-outlined text-[40px] text-surface-tint">checkroom</span>
          <p class="font-label-sm text-label-sm uppercase tracking-widest">${_searchTerm ? 'Nessun capo trovato' : 'Armadio vuoto'}</p>
          <p class="font-body-sm text-body-sm max-w-xs">${_searchTerm ? 'Prova un\'altra ricerca.' : 'Aggiungi il tuo primo capo usando il pulsante qui sopra.'}</p>
         </div>`
      : `<div class="grid grid-cols-2 gap-gutter-sm">${filtered.map(renderGarmentCard).join('')}</div>`
    }
  </div>

</div>

<!-- Popover opzioni capo (nascosto) -->
<div id="garment-options-popover" class="hidden fixed z-50 bg-surface-container-lowest rounded-lg shadow-2xl p-2 border border-on-surface/8 min-w-[180px]">
  <button id="garment-opt-tryon" type="button" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT hover:bg-surface-container text-on-surface font-body-md transition-colors">
    <span class="material-symbols-outlined text-[18px] text-secondary">auto_fix_high</span> Prova nel Camerino
  </button>
  <button id="garment-opt-remove" type="button" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT hover:bg-error-container text-error font-body-md transition-colors mt-1">
    <span class="material-symbols-outlined text-[18px]">delete</span> Rimuovi dall'Armadio
  </button>
</div>`;
  }

  function bindEvents() {
    // Ricerca live
    const searchInput = document.getElementById('armadio-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        _searchTerm = e.target.value;
        rerenderGrid();
      });
    }

    // Categoria pills
    document.querySelectorAll('.category-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        _activeCategory = btn.dataset.category;
        rerenderGrid();
        // Visual update pills
        document.querySelectorAll('.category-pill').forEach((p) => {
          p.className = p.className.replace('bg-primary text-on-primary', 'bg-surface-container-low text-on-surface-variant');
        });
        btn.className = btn.className.replace('bg-surface-container-low text-on-surface-variant', 'bg-primary text-on-primary');
      });
    });

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        _activeSort = btn.dataset.sort;
        rerenderGrid();
      });
    });

    // Pulsante aggiungi capo
    const btnAdd = document.getElementById('btn-add-garment');
    if (btnAdd) btnAdd.addEventListener('click', openAddGarmentModal);

    // Pulsanti Prova (singolo clic → camerino)
    bindTryOnButtons();

    // Opzioni capo
    bindOptionsButtons();

    // Modulo aggiungi capo (solo se non già bindato)
    const form = document.getElementById('form-add-garment');
    if (form && !form.dataset.bound) {
      form.dataset.bound = '1';
      bindAddGarmentForm();
    }
  }

  function updateCounters(wardrobe, filtered) {
    const totalEl = document.querySelector('[data-wardrobe-count]');
    if (totalEl) {
      totalEl.textContent = `${wardrobe.length} Capi Salvati`;
    }

    const filteredEl = document.querySelector('[data-filtered-count]');
    if (filteredEl) {
      filteredEl.textContent = `${filtered.length} trovati`;
    }

    document.querySelectorAll('[data-category-count]').forEach((el) => {
      el.textContent = countByCategory(wardrobe, el.dataset.category);
    });
  }

  function rerenderGrid() {
    const state = window.DressUpState.get();
    const filtered = getSortedFiltered(state.wardrobe);
    const grid = document.getElementById('wardrobe-grid');
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="col-span-2 py-16 flex flex-col items-center gap-3 text-center text-on-surface-variant">
        <span class="material-symbols-outlined text-[40px] text-surface-tint">checkroom</span>
        <p class="font-label-sm text-label-sm uppercase tracking-widest">${_searchTerm ? 'Nessun capo trovato' : 'Armadio vuoto'}</p>
        <p class="font-body-sm text-body-sm max-w-xs">${_searchTerm ? "Prova un'altra ricerca." : 'Aggiungi il tuo primo capo.'}</p>
      </div>`;
    } else {
      grid.innerHTML = `<div class="grid grid-cols-2 gap-gutter-sm">${filtered.map(renderGarmentCard).join('')}</div>`;
    }

    updateCounters(state.wardrobe, filtered);
    bindTryOnButtons();
    bindOptionsButtons();
  }

  function bindTryOnButtons() {
    document.querySelectorAll('.tryon-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.garmentId;
        window.DressUpState.setActiveCamerinoGarment(id);
        window.DressUpApp.showToast('Avvio rendering neurale…');
        setTimeout(() => window.DressUpApp.navigate('camerino'), 350);
      });
    });
  }

  let _optionTargetId = null;
  let _docPopoverListenerBound = false;

  function bindOptionsButtons() {
    const popover = document.getElementById('garment-options-popover');

    document.querySelectorAll('.garment-options-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        _optionTargetId = btn.dataset.garmentId;
        const rect = btn.getBoundingClientRect();
        if (popover) {
          popover.style.top = (rect.bottom + 6) + 'px';
          popover.style.left = Math.min(rect.left, window.innerWidth - 200) + 'px';
          popover.classList.remove('hidden');
        }
      });
    });

    if (!_docPopoverListenerBound) {
      _docPopoverListenerBound = true;
      document.addEventListener('click', () => {
        const currentPopover = document.getElementById('garment-options-popover');
        if (currentPopover) currentPopover.classList.add('hidden');
      }, { capture: false, once: false });
    }

    const optTryOn = document.getElementById('garment-opt-tryon');
    if (optTryOn && !optTryOn.dataset.bound) {
      optTryOn.dataset.bound = '1';
      optTryOn.addEventListener('click', () => {
        if (_optionTargetId) {
          window.DressUpState.setActiveCamerinoGarment(_optionTargetId);
          window.DressUpApp.navigate('camerino');
        }
        if (popover) popover.classList.add('hidden');
      });
    }

    const optRemove = document.getElementById('garment-opt-remove');
    if (optRemove && !optRemove.dataset.bound) {
      optRemove.dataset.bound = '1';
      optRemove.addEventListener('click', () => {
        if (_optionTargetId) {
          window.DressUpState.removeGarment(_optionTargetId);
          rerenderGrid();
          window.DressUpApp.showToast('Capo rimosso dall\'armadio.');
        }
        if (popover) popover.classList.add('hidden');
      });
    }
  }

  function openAddGarmentModal() {
    // Popola picker capi ref
    const picker = document.getElementById('ref-garment-picker');
    if (picker) {
      picker.innerHTML = window.DRESSUP_ASSETS.GARMENTS.map((g) => `
      <button type="button" class="ref-garment-pick-btn flex flex-col items-center gap-1 p-1.5 rounded-DEFAULT border-2 transition-all ${window._selectedRefGarment?.id === g.id ? 'border-secondary bg-secondary/5' : 'border-transparent hover:border-on-surface/20'}" data-ref-id="${g.id}">
        <img src="${g.img}" alt="${g.name}" class="w-full aspect-square object-contain mix-blend-multiply rounded-sm bg-surface-container" />
        <span class="font-label-sm text-label-sm text-on-surface text-center truncate w-full">${g.name.split(' ').slice(0, 2).join(' ')}</span>
      </button>`).join('');
    }

    // Pre-compila form con il primo capo ref
    window._selectedRefGarment = null;
    window._customGarmentDataUrl = null;

    // Reset custom preview
    const previewRow = document.getElementById('custom-garment-preview-row');
    if (previewRow) previewRow.classList.add('hidden');

    // Reset form
    document.getElementById('garment-name').value = '';
    document.getElementById('garment-brand').value = '';
    document.getElementById('garment-size').value = '40 IT';
    document.getElementById('garment-fabric').value = '';

    // Bind picker buttons
    document.querySelectorAll('.ref-garment-pick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const refId = btn.dataset.refId;
        const refG = window.DRESSUP_ASSETS.GARMENTS.find((g) => g.id === refId);
        if (!refG) return;
        window._selectedRefGarment = refG;
        window._customGarmentDataUrl = null;
        const previewRow = document.getElementById('custom-garment-preview-row');
        if (previewRow) previewRow.classList.add('hidden');
        // Precompila form
        document.getElementById('garment-name').value = refG.name;
        document.getElementById('garment-brand').value = refG.brand;
        document.getElementById('garment-size').value = refG.size;
        document.getElementById('garment-category').value = refG.category;
        document.getElementById('garment-season').value = refG.season;
        document.getElementById('garment-fabric').value = refG.fabric || '';
        // Evidenzia selezione
        document.querySelectorAll('.ref-garment-pick-btn').forEach((b) =>
          b.classList.toggle('border-secondary', b.dataset.refId === refId)
        );
      });
    });

    // Upload foto personalizzata
    const inputCustom = document.getElementById('input-custom-garment-file');
    if (inputCustom && !inputCustom.dataset.bound) {
      inputCustom.dataset.bound = '1';
      inputCustom.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          window._customGarmentDataUrl = ev.target.result;
          window._selectedRefGarment = null;
          const previewImg = document.getElementById('custom-garment-preview-img');
          const previewFilename = document.getElementById('custom-garment-filename');
          const previewRow = document.getElementById('custom-garment-preview-row');
          if (previewImg) previewImg.src = ev.target.result;
          if (previewFilename) previewFilename.textContent = file.name;
          if (previewRow) previewRow.classList.remove('hidden');
          previewRow.classList.add('flex');
          // Deseleziona ref
          document.querySelectorAll('.ref-garment-pick-btn').forEach((b) =>
            b.classList.remove('border-secondary')
          );
        };
        reader.readAsDataURL(file);
      });
    }

    window.DressUpApp.openModal('modal-add-garment');
  }

  function bindAddGarmentForm() {
    const form = document.getElementById('form-add-garment');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('garment-name').value.trim();
      const brand = document.getElementById('garment-brand').value.trim();
      const size = document.getElementById('garment-size').value.trim();
      const category = document.getElementById('garment-category').value;
      const season = document.getElementById('garment-season').value;
      const fabric = document.getElementById('garment-fabric').value.trim();

      if (!name || !brand) return;

      let imgSrc = '';
      if (window._customGarmentDataUrl) {
        imgSrc = window._customGarmentDataUrl;
      } else if (window._selectedRefGarment) {
        imgSrc = window._selectedRefGarment.img;
      } else {
        window.DressUpApp.showToast('Seleziona un capo o carica una foto.');
        return;
      }

      const refG = window._selectedRefGarment;
      const newGarment = {
        id: 'custom-' + Date.now(),
        name,
        brand,
        size,
        category,
        season,
        fabric,
        img: imgSrc,
        wearCount: 0,
        primaryLook: refG ? refG.primaryLook : 'look-office-blazer',
        // se è un capo ref, eredita le combinazioni tramite tryon engine
        refId: refG ? refG.id : null,
      };

      window.DressUpState.addGarment(newGarment);
      window.DressUpApp.closeModal('modal-add-garment');
      window.DressUpApp.showToast('"' + name + '" aggiunto all\'armadio!');
      rerenderGrid();

      window._selectedRefGarment = null;
      window._customGarmentDataUrl = null;
    });
  }

  return { render, bindEvents };
})();
