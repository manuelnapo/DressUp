// =====================================================================
// DressUp — Stato Centralizzato con persistenza localStorage
// =====================================================================

(function () {
  const STORAGE_KEY = 'dressup_demo_state_v3';

  // Stato di default della demo (già popolato con i capi ref/)
  function getDefaultState() {
    return {
      // Foto profilo dell'utente (DataURL o percorso relativo asset)
      userPhoto: 'assets/looks/base-studio.png',
      // Flag: l'utente ha caricato una foto propria (non la demo)
      userPhotoIsCustom: false,

      // Profilo biometrico
      biometrics: {
        height: 172,
        size: 'M / 40 IT',
        silhouette: 'Clessidra',
        pose: 'Frontale',
      },

      // Armadio: array di oggetti capo (precaricato con i 4 capi ref/)
      wardrobe: JSON.parse(JSON.stringify(window.DRESSUP_ASSETS.GARMENTS)),

      // Camerino — stato corrente
      camerino: {
        activeGarmentIds: ['blazer-beige'], // capi selezionati per il try-on
        mode: 'ai',             // 'base' | 'ai'
        lighting: 'studio',     // 'studio' | 'warm' | 'evening'
        zoomed: false,
        activeLookKey: 'look-office-blazer',
      },

      // Lookbook salvato dall'utente
      lookbook: JSON.parse(JSON.stringify(window.DRESSUP_ASSETS.DEFAULT_LOOKBOOK)),

      // Activity log per il pannello notifiche
      activityLog: [
        { ts: Date.now(), msg: 'Benvenuta in DressUp Atelier — demo pronta.' },
        { ts: Date.now() - 1000, msg: 'Armadio pre-caricato con 5 capi studio.' },
      ],
    };
  }

  // Carica dallo storage o usa il default
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Merge superficiale: mantieni struttura di default per campi nuovi
        const def = getDefaultState();
        return Object.assign(def, parsed);
      }
    } catch (e) {
      /* silent */
    }
    return getDefaultState();
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* silent */
    }
  }

  let _state = load();

  window.DressUpState = {
    get: () => _state,

    set: function (updater) {
      if (typeof updater === 'function') {
        updater(_state);
      } else {
        Object.assign(_state, updater);
      }
      save(_state);
    },

    // Salva una foto utente (DataURL o URL relativo)
    setUserPhoto: function (photoDataUrl, isCustom) {
      _state.userPhoto = photoDataUrl;
      _state.userPhotoIsCustom = !!isCustom;
      save(_state);
      window.DressUpState.log('Foto profilo aggiornata.');
    },

    // Aggiunge un capo all'armadio
    addGarment: function (garment) {
      _state.wardrobe.unshift(garment);
      save(_state);
      window.DressUpState.log('Capo "' + garment.name + '" aggiunto all\'armadio.');
    },

    // Rimuove un capo dall'armadio per id
    removeGarment: function (id) {
      const g = _state.wardrobe.find((w) => w.id === id);
      _state.wardrobe = _state.wardrobe.filter((w) => w.id !== id);
      // Rimuove anche dal camerino se attivo
      _state.camerino.activeGarmentIds = _state.camerino.activeGarmentIds.filter((i) => i !== id);
      save(_state);
      if (g) window.DressUpState.log('Capo "' + g.name + '" rimosso dall\'armadio.');
    },

    // Incrementa il contatore indossamenti
    incrementWear: function (id) {
      const g = _state.wardrobe.find((w) => w.id === id);
      if (g) {
        g.wearCount = (g.wearCount || 0) + 1;
        save(_state);
      }
    },

    // Seleziona/deseleziona un capo nel camerino
    toggleCamerinoGarment: function (id) {
      const idx = _state.camerino.activeGarmentIds.indexOf(id);
      if (idx === -1) {
        _state.camerino.activeGarmentIds.push(id);
      } else {
        _state.camerino.activeGarmentIds.splice(idx, 1);
      }
      save(_state);
    },

    // Imposta un solo capo nel camerino (click diretto da armadio)
    setActiveCamerinoGarment: function (id) {
      _state.camerino.activeGarmentIds = [id];
      save(_state);
    },

    // Salva un look nel lookbook
    saveLook: function (title, occasion) {
      const ids = [..._state.camerino.activeGarmentIds];
      const lookKey = window.TryOnEngine.resolveLookKey(ids) || 'base-studio';
      const item = {
        id: 'user-' + Date.now(),
        title,
        occasion,
        lookKey,
        garmentIds: ids,
        editable: true,
        desc: ids
          .map((id) => {
            const g = _state.wardrobe.find((w) => w.id === id);
            return g ? g.name : '';
          })
          .filter(Boolean)
          .join(' • '),
      };
      _state.lookbook.unshift(item);
      save(_state);
      window.DressUpState.log('Look "' + title + '" salvato nel Lookbook.');
    },

    // Rimuove un look dal lookbook (solo quelli user)
    removeLook: function (id) {
      _state.lookbook = _state.lookbook.filter((l) => l.id !== id || !l.editable);
      save(_state);
      window.DressUpState.log('Look rimosso dal Lookbook.');
    },

    // Log attività
    log: function (msg) {
      _state.activityLog.unshift({ ts: Date.now(), msg });
      if (_state.activityLog.length > 20) _state.activityLog.pop();
      save(_state);
    },

    // Reset demo
    reset: function () {
      _state = getDefaultState();
      save(_state);
      window.DressUpState.log('Demo ripristinata allo stato iniziale.');
    },

    // Svuota tutto (inizia da zero)
    fresh: function () {
      const def = getDefaultState();
      def.wardrobe = [];
      def.lookbook = [];
      def.userPhoto = null;
      def.userPhotoIsCustom = false;
      def.camerino.activeGarmentIds = [];
      def.activityLog = [{ ts: Date.now(), msg: 'Nuovo profilo creato. Carica la tua foto per iniziare.' }];
      _state = def;
      save(_state);
    },
  };
})();
