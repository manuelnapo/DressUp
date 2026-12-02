// =====================================================================
// DressUp — Assets Data Catalog
// Mappa gli asset forniti nella cartella ref/ ai dati dell'applicazione
// =====================================================================

window.DRESSUP_ASSETS = {
  // ---- Capi d'Abbigliamento (flat-lay da studio) ----
  GARMENTS: [
    {
      id: 'blazer-beige',
      name: 'Blazer Oversize Beige',
      brand: 'Khaite Studio',
      category: 'Giacche',
      size: '40 IT',
      season: 'Autunno / Inverno',
      fabric: 'Lana vergine sabbia',
      img: 'assets/garments/blazer-beige.png',
      wearCount: 7,
      // quale look editoriale ref/ viene mostrato quando questo capo è selezionato (singolo)
      primaryLook: 'look-office-blazer',
    },
    {
      id: 'pantaloni-antracite',
      name: 'Pantaloni Wide-Leg Antracite',
      brand: 'Zara Atelier',
      category: 'Pantaloni',
      size: '40 IT',
      season: 'Autunno / Inverno',
      fabric: 'Lana tecnica grafite',
      img: 'assets/garments/pantaloni-antracite.png',
      wearCount: 5,
      primaryLook: 'look-office-blazer',
    },
    {
      id: 'maglia-cashmere-panna',
      name: 'Maglia Cashmere Panna',
      brand: 'Sandro',
      category: 'Maglie & Knit',
      size: 'M / 40 IT',
      season: 'Quattro Stagioni',
      fabric: 'Cashmere avorio',
      img: 'assets/garments/maglia-cashmere-panna.png',
      wearCount: 9,
      primaryLook: 'look-casual-street',
    },
    {
      id: 'trench-miele',
      name: 'Trench Classico Miele',
      brand: 'COS',
      category: 'Capospalla',
      size: '40 IT',
      season: 'Primavera / Estate',
      fabric: 'Gabardine cotone miele',
      img: 'assets/garments/trench-miele.png',
      wearCount: 3,
      primaryLook: 'look-casual-street',
    },
    {
      id: 'tshirt-nera-sera',
      name: 'T-Shirt Cotone Nero',
      brand: 'COS',
      category: 'Maglie & Knit',
      size: '40 IT',
      season: 'Quattro Stagioni',
      fabric: 'Cotone mercerizzato nero',
      img: 'assets/garments/screen.png',
      wearCount: 2,
      primaryLook: 'look-evening',
    },
  ],

  // ---- Foto Full-Body (look indossati) ----
  LOOKS: {
    'base-studio': {
      src: 'assets/looks/base-studio.png',
      label: 'Foto Base Studio',
      desc: 'Modella a figura intera in studio neutro — base per il try-on',
    },
    'look-office-blazer': {
      src: 'assets/looks/look-office-blazer.png',
      label: 'Office Minimalist',
      desc: 'Blazer Beige + Pantaloni Wide-Leg Antracite',
      garmentIds: ['blazer-beige', 'pantaloni-antracite'],
      occasion: 'Lavoro & Smart',
    },
    'look-evening': {
      src: 'assets/looks/look-evening.png',
      label: 'Aperitivo Chic',
      desc: 'T-Shirt Cotone Nero + Giacca Sartoriale Notte',
      garmentIds: ['tshirt-nera-sera'],
      occasion: 'Serata',
    },
    'look-casual-street': {
      src: 'assets/looks/look-casual-street.png',
      label: 'Weekend Cozy',
      desc: 'Maglia Cashmere Panna + Denim Straight + Sneakers',
      garmentIds: ['maglia-cashmere-panna'],
      occasion: 'Weekend',
    },
  },

  // ---- Regole di compositing per combinazioni multi-strato ----
  // Mappa combinazioni di capiId (ordinati e join con '+') → look ottimale
  COMBINATIONS: {
    'tshirt-nera-sera': 'look-evening',
    'blazer-beige+tshirt-nera-sera': 'look-evening',
    'maglia-cashmere-panna+tshirt-nera-sera': 'look-evening',
    'pantaloni-antracite+tshirt-nera-sera': 'look-evening',
    'trench-miele+tshirt-nera-sera': 'look-evening',
    'blazer-beige+pantaloni-antracite': 'look-office-blazer',
    'pantaloni-antracite+blazer-beige': 'look-office-blazer',
    'blazer-beige+maglia-cashmere-panna': 'look-office-blazer',
    'maglia-cashmere-panna+pantaloni-antracite': 'look-office-blazer',
    'maglia-cashmere-panna+trench-miele': 'look-casual-street',
    'trench-miele+maglia-cashmere-panna': 'look-casual-street',
    'blazer-beige+pantaloni-antracite+maglia-cashmere-panna': 'look-office-blazer',
  },

  // Fit pins per il camerino — sovrapposti al look indossato
  FIT_PINS: [
    {
      id: 'pin-spalle',
      title: 'Spalle Cadenti Strutturate',
      desc: 'Cuciture rinforzate con taglio sartoriale laser. La spalla cade a 1.2 cm oltre il punto deltoide per un profilo disteso e autorevole.',
      icon: 'flare',
      posTop: '28%',
      posLeft: '28%',
    },
    {
      id: 'pin-revers',
      title: 'Revers Classico & Lana Vergine',
      desc: 'Caduta impeccabile calibrata sul baricentro corporeo. Tessuto rinforzato con tela di lino per mantenere la forma anche in condizioni di umidità.',
      icon: 'straighten',
      posTop: '42%',
      posLeft: '64%',
    },
  ],

  // Lookbook editoriale di default (non modificabile)
  DEFAULT_LOOKBOOK: [
    {
      id: 'editorial-office',
      title: 'Office Minimalist',
      desc: 'Blazer Beige sartoriale • Pantalone Wide-Leg grafite',
      occasion: 'Lavoro & Smart',
      lookKey: 'look-office-blazer',
      garmentIds: ['blazer-beige', 'pantaloni-antracite'],
      editable: false,
    },
    {
      id: 'editorial-casual',
      title: 'Weekend Cozy',
      desc: 'Maglia Cashmere Panna • Trench Classico Miele',
      occasion: 'Casual Chic',
      lookKey: 'look-casual-street',
      garmentIds: ['maglia-cashmere-panna', 'trench-miele'],
      editable: false,
    },
    {
      id: 'editorial-evening',
      title: 'Aperitivo Chic',
      desc: 'T-Shirt Cotone Nero • Giacca Sartoriale Notte',
      occasion: 'Serata',
      lookKey: 'look-evening',
      garmentIds: ['tshirt-nera-sera'],
      editable: false,
    },
  ],
};
