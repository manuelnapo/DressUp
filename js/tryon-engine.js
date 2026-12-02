// =====================================================================
// DressUp — Try-On Engine
// Risolve quale look editoriale mostrare date le combinazioni di capi
// e gestisce la logica di compositing per foto personalizzate
// =====================================================================

window.TryOnEngine = (function () {

  let _renderTimeout = null;
  let _fadeTimeout = null;

  // Dato un array di garmentIds selezionati, restituisce la chiave del look migliore
  function resolveLookKey(garmentIds) {
    if (!garmentIds || garmentIds.length === 0) return 'base-studio';

    const combos = window.DRESSUP_ASSETS.COMBINATIONS;

    // Cerca la combinazione esatta (tutti gli id ordinati)
    const sortedKey = [...garmentIds].sort().join('+');
    if (combos[sortedKey]) return combos[sortedKey];

    // Subset: prova tutte le combinazioni parziali (dalla più lunga alla singola)
    const perms = [...garmentIds].sort();
    for (let len = perms.length; len >= 1; len--) {
      const sub = perms.slice(0, len).join('+');
      if (combos[sub]) return combos[sub];
    }

    // Fallback: primaryLook del primo capo
    const first = garmentIds[0];
    const garmentDef =
      (window.DressUpState.get().wardrobe.find((g) => g.id === first)) ||
      (window.DRESSUP_ASSETS.GARMENTS.find((g) => g.id === first));

    if (garmentDef && garmentDef.primaryLook) return garmentDef.primaryLook;

    // Ultimo fallback
    return 'look-office-blazer';
  }

  // Restituisce la label dell'outfit composto dai capi selezionati
  function resolveOutfitLabel(garmentIds) {
    const state = window.DressUpState.get();
    return garmentIds
      .map((id) => {
        const g = state.wardrobe.find((w) => w.id === id);
        return g ? g.name : null;
      })
      .filter(Boolean)
      .join(' + ') || 'Look Personalizzato';
  }

  function stopScanBeam() {
    const beam = document.getElementById('neural-scan-beam');
    if (beam) {
      beam.classList.add('hidden');
      beam.classList.remove('neural-scan-beam');
    }
  }

  function updateStageVisuals({ isWearing, imgSrc, imgAlt }) {
    const aiImg = document.getElementById('camerino-ai-img');
    const aiGradient = document.getElementById('ai-gradient');
    const fitPins = document.getElementById('fit-pins');
    const statusDot = document.getElementById('camerino-status-dot');
    const statusText = document.getElementById('camerino-status-text');

    if (aiImg && imgSrc) {
      clearTimeout(_fadeTimeout);
      aiImg.style.opacity = '0';
      _fadeTimeout = setTimeout(() => {
        aiImg.src = imgSrc;
        if (imgAlt) aiImg.alt = imgAlt;
        aiImg.style.transition = 'opacity 0.5s ease';
        aiImg.style.opacity = '1';
      }, 150);
    }

    if (aiGradient) {
      aiGradient.classList.toggle('opacity-100', isWearing);
      aiGradient.classList.toggle('opacity-0', !isWearing);
    }

    if (fitPins) {
      fitPins.classList.toggle('hidden', !isWearing);
    }

    if (statusDot) {
      statusDot.classList.toggle('bg-secondary', isWearing);
      statusDot.classList.toggle('animate-pulse', isWearing);
      statusDot.classList.toggle('bg-on-surface-variant', !isWearing);
    }

    if (statusText) {
      statusText.textContent = isWearing ? 'Anteprima Indossata' : 'Foto Originale';
    }
  }

  // Ripristina l'anteprima alla foto base originale dell'utente senza modifiche
  function resetToBasePhoto() {
    clearTimeout(_renderTimeout);
    stopScanBeam();

    const state = window.DressUpState.get();
    const baseSrc = state.userPhoto || 'assets/looks/base-studio.png';

    window.DressUpState.set((s) => {
      s.camerino.activeLookKey = 'base-studio';
      s.camerino.mode = 'ai';
    });

    updateStageVisuals({
      isWearing: false,
      imgSrc: baseSrc,
      imgAlt: 'La tua foto base',
    });
  }

  // Applica il look al camerino — aggiorna l'img principale e il badge
  function applyLook(lookKey, mode) {
    const state = window.DressUpState.get();
    const garmentIds = state.camerino.activeGarmentIds || [];

    if (garmentIds.length === 0) {
      resetToBasePhoto();
      return;
    }

    const lookData = window.DRESSUP_ASSETS.LOOKS[lookKey];
    if (!lookData) return;

    // Aggiorna stato
    window.DressUpState.set((s) => {
      s.camerino.activeLookKey = lookKey;
      s.camerino.mode = mode || 'ai';
    });

    updateStageVisuals({
      isWearing: true,
      imgSrc: lookData.src,
      imgAlt: lookData.label,
    });

    // Aggiorna metadata strip
    const metaLabel = document.getElementById('camerino-garment-label');
    const metaBrand = document.getElementById('camerino-garment-brand');
    if (metaLabel) metaLabel.textContent = resolveOutfitLabel(garmentIds);
    if (metaBrand) {
      const firstG = state.wardrobe.find((w) => w.id === garmentIds[0]);
      metaBrand.textContent = firstG ? firstG.brand + ' • ' + firstG.size : '';
    }
  }

  // Avvia la sequenza di rendering animato (simulate neural processing)
  function startNeuralRendering(garmentIds, callback) {
    clearTimeout(_renderTimeout);

    if (!garmentIds || garmentIds.length === 0) {
      resetToBasePhoto();
      if (callback) callback('base-studio');
      return;
    }

    // Mostra il beam di scansione neurale
    const beam = document.getElementById('neural-scan-beam');
    if (beam) {
      beam.classList.remove('hidden');
      beam.classList.add('neural-scan-beam');
    }

    const lookKey = resolveLookKey(garmentIds);

    // Incrementa contatore indossamenti per ogni capo selezionato
    garmentIds.forEach((id) => window.DressUpState.incrementWear(id));

    _renderTimeout = setTimeout(() => {
      stopScanBeam();
      applyLook(lookKey, 'ai');
      window.DressUpState.log('Try-On: ' + resolveOutfitLabel(garmentIds));
      if (callback) callback(lookKey);
    }, 900);
  }

  return {
    resolveLookKey,
    resolveOutfitLabel,
    applyLook,
    resetToBasePhoto,
    startNeuralRendering,
  };
})();
