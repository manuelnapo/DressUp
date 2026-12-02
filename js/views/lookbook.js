// =====================================================================
// DressUp — Vista: I Miei Outfit / Lookbook (#lookbook)
// =====================================================================

window.ViewLookbook = (function () {

  let _activeOccasion = 'Tutti';
  const OCCASIONS = ['Tutti', 'Lavoro & Smart', 'Casual Chic', 'Serata', 'Weekend'];

  function renderOutfitCard(item) {
    const lookData = window.DRESSUP_ASSETS.LOOKS[item.lookKey] || window.DRESSUP_ASSETS.LOOKS['base-studio'];
    const isUserItem = item.editable;

    // Thumbnail capi utilizzati nel look
    const capiBadges = item.garmentIds
      .map((id) => {
        const g = window.DressUpState.get().wardrobe.find((w) => w.id === id) ||
                  window.DRESSUP_ASSETS.GARMENTS.find((g) => g.id === id);
        return g ? `<img class="w-7 h-7 rounded-full object-contain bg-surface-container-low shadow-inner" src="${g.img}" alt="${g.name}" title="${g.name}" />` : '';
      })
      .filter(Boolean)
      .join('');

    return `
<article class="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm flex flex-col transition-all duration-300 hover:shadow-md" data-look-id="${item.id}">
  <!-- Immagine Look -->
  <div class="relative w-full aspect-[4/5] bg-surface-container overflow-hidden">
    <img class="w-full h-full object-cover" src="${lookData.src}" alt="${item.title}" />
    <!-- Scrim -->
    <div class="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-primary/15 pointer-events-none"></div>
    <!-- Badge occasione -->
    <div class="absolute top-3 inset-x-3 flex items-center justify-between">
      <span class="px-2.5 py-1 rounded-full bg-surface-bright/92 backdrop-blur-md text-on-surface font-label-sm text-label-sm uppercase tracking-wider shadow-sm">${item.occasion}</span>
      ${isUserItem ? `
      <button class="remove-look-btn w-8 h-8 rounded-full bg-surface-bright/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-error transition-colors shadow-sm" data-look-id="${item.id}" type="button" aria-label="Rimuovi look">
        <span class="material-symbols-outlined text-[16px]">close</span>
      </button>` : `
      <span class="px-2 py-0.5 rounded-full bg-surface-bright/80 backdrop-blur-md text-secondary font-label-sm text-label-sm text-[9px] uppercase font-bold shadow-sm">Editoriale</span>`}
    </div>
    <!-- Capi usati -->
    ${capiBadges ? `
    <div class="absolute bottom-3 left-3 flex items-center gap-1.5 bg-surface-bright/88 backdrop-blur-md py-1.5 px-2.5 rounded-full shadow-md">
      <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mr-1">Capi:</span>
      ${capiBadges}
    </div>` : ''}
  </div>

  <!-- Dettagli card -->
  <div class="p-4 flex flex-col gap-3">
    <div class="flex items-start justify-between gap-2">
      <div>
        <h2 class="font-headline-sm text-headline-sm text-on-surface leading-snug">${item.title}</h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5">${item.desc || ''}</p>
      </div>
      <span class="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm tracking-wider uppercase shrink-0">${item.occasion.split(' ')[0]}</span>
    </div>

    <!-- Pulsanti azione -->
    <div class="pt-1 flex items-center gap-2">
      <button class="open-in-camerino-btn flex-1 py-2.5 px-4 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
        data-look-id="${item.id}" data-look-key="${item.lookKey}" data-garment-ids="${(item.garmentIds || []).join(',')}" type="button">
        <span class="material-symbols-outlined text-[18px]">checkroom</span>
        <span>Apri nel camerino</span>
      </button>
      <button class="edit-look-btn px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container flex items-center justify-center gap-1.5 transition-colors"
        data-look-id="${item.id}" data-garment-ids="${(item.garmentIds || []).join(',')}" type="button">
        <span class="material-symbols-outlined text-[18px]">edit</span>
        <span>Modifica</span>
      </button>
    </div>
  </div>
</article>`;
  }

  function getFiltered(lookbook) {
    if (_activeOccasion === 'Tutti') return lookbook;
    return lookbook.filter((l) => l.occasion === _activeOccasion);
  }

  function render() {
    const state = window.DressUpState.get();
    const lookbook = state.lookbook;
    const filtered = getFiltered(lookbook);

    return `
<div class="flex flex-col w-full pb-8">

  <!-- Header -->
  <section class="px-margin pt-2 pb-4 flex flex-col gap-space-sm">
    <div class="flex items-end justify-between">
      <div>
        <span class="font-label-sm text-label-sm uppercase text-secondary tracking-widest block mb-1">Archivio Personale</span>
        <h1 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">I Miei Outfit</h1>
      </div>
      <button aria-label="Filtro rapido" class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors shadow-sm" type="button">
        <span class="material-symbols-outlined text-[20px]">tune</span>
      </button>
    </div>
    <p class="font-body-md text-body-md text-on-surface-variant -mt-1">Combinazioni salvate e renderizzate dal camerino virtuale.</p>

    <!-- Tab -->
    <div class="mt-2 p-1 bg-surface-container-low rounded-full flex items-center shadow-inner">
      <button class="flex-1 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface shadow-sm text-center transition-all">
        Salvati (${lookbook.length})
      </button>
    </div>
  </section>

  <!-- Filtri occasione -->
  <section class="w-full overflow-x-auto no-scrollbar px-margin pb-3 pt-1 flex items-center gap-2">
    ${OCCASIONS.map((occ) => `
    <button class="occasion-pill whitespace-nowrap px-4 py-2 rounded-full font-label-md text-label-md tracking-wider uppercase shadow-sm transition-colors ${_activeOccasion === occ ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'}" data-occasion="${occ}" type="button">
      ${occ}
    </button>`).join('')}
  </section>

  <!-- Feed lookbook -->
  <div id="lookbook-feed" class="px-margin flex flex-col gap-space-lg mt-2">
    ${filtered.length === 0
      ? `<div class="py-16 flex flex-col items-center gap-3 text-center text-on-surface-variant">
          <span class="material-symbols-outlined text-[40px] text-surface-tint">style</span>
          <p class="font-label-sm text-label-sm uppercase tracking-widest">Nessun outfit trovato</p>
          <p class="font-body-sm text-body-sm max-w-xs">Prova un look nel Camerino e salvalo qui.</p>
          <a href="#camerino" class="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md">Vai al Camerino</a>
        </div>`
      : filtered.map(renderOutfitCard).join('')}
  </div>

  <!-- Footer -->
  <div class="px-margin pt-8 pb-4 flex flex-col items-center justify-center text-center gap-1 text-on-surface-variant">
    <span class="material-symbols-outlined text-[24px] text-surface-tint">checkroom</span>
    <p class="font-label-sm text-label-sm uppercase tracking-widest mt-1">Archivio Salvato</p>
    <p class="font-body-sm text-body-sm max-w-xs text-on-surface-variant">I tuoi abbinamenti preferiti pronti per la prova virtuale.</p>
  </div>

</div>`;
  }

  function bindEvents() {
    // Filtri occasione
    document.querySelectorAll('.occasion-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        _activeOccasion = btn.dataset.occasion;
        rerenderFeed();
        document.querySelectorAll('.occasion-pill').forEach((b) => {
          b.classList.toggle('bg-primary', b.dataset.occasion === _activeOccasion);
          b.classList.toggle('text-on-primary', b.dataset.occasion === _activeOccasion);
          b.classList.toggle('bg-surface-container-lowest', b.dataset.occasion !== _activeOccasion);
          b.classList.toggle('text-on-surface-variant', b.dataset.occasion !== _activeOccasion);
        });
      });
    });

    bindCardActions();
  }

  function bindCardActions() {
    // Apri nel camerino
    document.querySelectorAll('.open-in-camerino-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const garmentIdsStr = btn.dataset.garmentIds || '';
        const ids = garmentIdsStr ? garmentIdsStr.split(',').filter(Boolean) : [];
        if (ids.length > 0) {
          window.DressUpState.set((s) => { s.camerino.activeGarmentIds = ids; });
        }
        window.DressUpApp.showToast('Apertura nel camerino…');
        setTimeout(() => window.DressUpApp.navigate('camerino'), 300);
      });
    });

    // Modifica (apre camerino in modalità combina)
    document.querySelectorAll('.edit-look-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const garmentIdsStr = btn.dataset.garmentIds || '';
        const ids = garmentIdsStr ? garmentIdsStr.split(',').filter(Boolean) : [];
        window.DressUpState.set((s) => {
          if (ids.length > 0) s.camerino.activeGarmentIds = ids;
          s.camerino._combineMode = true;
        });
        window.DressUpApp.showToast('Apertura in modalità Combina…');
        setTimeout(() => window.DressUpApp.navigate('camerino'), 300);
      });
    });

    // Rimuovi look
    document.querySelectorAll('.remove-look-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.lookId;
        window.DressUpState.removeLook(id);
        window.DressUpApp.showToast('Look rimosso dal Lookbook.');
        rerenderFeed();
      });
    });
  }

  function rerenderFeed() {
    const state = window.DressUpState.get();
    const filtered = getFiltered(state.lookbook);
    const feed = document.getElementById('lookbook-feed');
    if (!feed) return;
    feed.innerHTML = filtered.length === 0
      ? `<div class="py-16 flex flex-col items-center gap-3 text-center text-on-surface-variant">
          <span class="material-symbols-outlined text-[40px] text-surface-tint">style</span>
          <p class="font-label-sm text-label-sm uppercase tracking-widest">Nessun outfit trovato</p>
          <p class="font-body-sm text-body-sm max-w-xs">Prova un look nel Camerino e salvalo qui.</p>
          <a href="#camerino" class="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md">Vai al Camerino</a>
        </div>`
      : filtered.map(renderOutfitCard).join('');
    bindCardActions();
  }

  return { render, bindEvents };
})();
