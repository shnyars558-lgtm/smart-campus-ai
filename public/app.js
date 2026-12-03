import {
  UOS_CAMPUSES,
  UOS_CATEGORIES,
  UOS_LOCATIONS
} from './data/uos-dataset.js';
import { renderQrSvg } from './qr.js';

const UI_TEXT = {
  ku: {
    brandSubtitle: 'زانکۆی سلێمانی · نەخشەی زیرەکی کەمپەکان',
    campusPill: 'زانکۆی سلێمانی · UOS',
    navDirectory: 'پێڕستی شوێنەکان',
    shareBtn: 'هاوبەشکردن و QR',
    langToggle: 'English',
    campusBannerTag: 'زانکۆی سلێمانی · University of Sulaymaniyah',
    campusBannerTitle: 'نەخشەی زیرەکی زانکۆی سلێمانی',
    campusBannerDesc:
      'شوێنی ڕاستەقینەی کەمپەکان، کۆلێژەکان، بەشەکان، تاقیگەکان، کتێبخانەکان و هۆڵەکانی زانکۆی سلێمانی لەسەر نەخشە بدۆزەرەوە یان پرسیار لە UoS Guide بکە.',
    searchPlaceholder: 'گەڕان بەدوای کەمپ، کۆلێژ، بەش، کتێبخانە، یان تاقیگە...',
    allCampuses: 'هەموو کەمپەکان',
    allCategories: 'هەموو',
    placesCount: (n) => `${n} شوێن لەسەر نەخشە`,
    emptyMap: 'هیچ شوێنێک نەدۆزرایەوە بەپێی ئەم گەڕانە.',
    resetFilters: 'پیشاندانی هەموو شوێنەکان',
    labelBuilding: 'بینا و نهۆم',
    labelHours: 'کاتی کراوەبوون',
    labelDirections: 'ئاراستە و ناونیشان',
    askAboutPlace: 'پرسیار لە UoS Guide بکە',
    sharePlace: 'QR / لینک',
    openGps: 'Google Maps',
    assistantTitle: 'UoS Guide',
    aiOnline: 'UoS Guide پەیوەستە بە Gemini AI · ئامادەیە',
    aiMissingKey: 'کلیلی GEMINI_API_KEY دانەنراوە لە سێرڤەر',
    aiChecking: 'پشکنینی پەیوەندی UoS Guide...',
    newChat: 'گفتوگۆی نوێ',
    quickAskTitle: 'پرسیارە خێراکان:',
    chatPlaceholder: 'پرسیار لە UoS Guide بکە... بۆ نموونە: کتێبخانەی ناوەندی لە کوێیە؟',
    sendBtn: 'ناردن',
    directoryTitle: 'پێڕستی شوێنەکانی زانکۆی سلێمانی',
    directorySubtitle: 'کرتە لە هەر شوێنێک بکە بۆ نیشاندانی ڕاستەوخۆ لەسەر نەخشە.',
    backToMap: 'گەڕانەوە بۆ نەخشە',
    tabMap: 'نەخشە',
    tabAi: 'UoS Guide',
    tabDirectory: 'پێڕست',
    tabShare: 'QR و لینک',
    shareModalTitle: 'هاوبەشکردنی نەخشەی زیرەکی زانکۆ',
    shareModalSubtitle:
      'ئەم کۆدە QRـە سکان بکە یان لینکەکە بنێرە بۆ خوێندکاران و میوانانی زانکۆی سلێمانی.',
    qrEntireMap: 'هەموو نەخشەکە',
    qrPlacePrefix: 'تەنها: ',
    shareUrlLabel: 'لینکی هاوبەشکردن (دەتوانیت ناونیشانی سێرڤەر یان IP بگۆڕیت):',
    copyLink: 'کۆپیکردن',
    copied: 'لینکەکە کۆپی کرا!',
    downloadQr: 'داگرتنی QR (SVG)',
    nativeShare: 'ناردن لە مۆبایل',
    viewOnMap: 'بینین لەسەر نەخشە',
    focusOnMapBtn: '📍 پیشاندان لەسەر نەخشە',
    mobileFocusedPrefix: 'لەسەر نەخشە دیاریکرا: ',
    welcomeMessage:
      'سڵاو! من UoS Guideـم، ڕێبەری زیرەکی زانکۆی سلێمانی. پرسیارم لێ بکە دەربارەی هەر کۆلێژێک، بەشێک، کتێبخانە، تاقیگە، یان هۆڵێکی زانکۆ و ڕاستەوخۆ لەسەر نەخشە پیشانت دەدەم.',
    askPlacePrompt: (name) => `زانیاری زیاتر و ڕێنمایی چوون بۆ ${name} بدە.`,
    quickAsks: [
      'کتێبخانەی ناوەندیی زانکۆ لە کوێیە؟',
      'سەرۆکایەتی زانکۆی سلێمانی لە کوێیە؟',
      'کۆلێژی ئەندازیاری لە کوێیە؟',
      'بەشی زانستی کۆمپیوتەر چۆن بدۆزمەوە؟',
      'کەمپی کۆن و بەشی توێکاری لە کوێن؟',
      'کۆلێژی کشتوکاڵ لە بەکرەجۆ لە کوێیە؟'
    ],
    quickHighlights: [
      { label: 'کەمپی سەرەکی', title: 'کەمپی نوێ (قوڵەڕەیسی)', campusId: 'new-campus' },
      { label: 'کەمپی مێژوویی', title: 'کەمپی کۆن (ناوەندی شار)', campusId: 'old-campus' },
      { label: 'کەمپی کشتوکاڵ', title: 'کەمپی بەکرەجۆ', campusId: 'bakrajo-campus' },
      { label: 'ناوەندی توێژینەوە', title: 'کتێبخانەی ناوەندی زانکۆ', locationId: 'central-library' }
    ]
  },
  en: {
    brandSubtitle: 'University of Sulaymaniyah · Smart Campus Navigation',
    campusPill: 'University of Sulaymaniyah · UOS',
    navDirectory: 'Campus Directory',
    shareBtn: 'Share & QR',
    langToggle: 'کوردی',
    campusBannerTag: 'University of Sulaymaniyah · زانکۆی سلێمانی',
    campusBannerTitle: 'Smart Campus Map — University of Sulaymaniyah',
    campusBannerDesc:
      'Explore real-world locations across New Campus (Qularaisi / Qlyasan), Old Campus, and Bakrajo Campus — colleges, departments, labs, libraries, and halls — or ask UoS Guide.',
    searchPlaceholder: 'Search campuses, colleges, departments, libraries, or labs...',
    allCampuses: 'All Campuses',
    allCategories: 'All',
    placesCount: (n) => `${n} places on map`,
    emptyMap: 'No matching campus locations found for your search.',
    resetFilters: 'Show All Locations',
    labelBuilding: 'Building & Floor',
    labelHours: 'Opening Hours',
    labelDirections: 'Directions Hint',
    askAboutPlace: 'Ask UoS Guide',
    sharePlace: 'Place QR / Link',
    openGps: 'Google Maps',
    assistantTitle: 'UoS Guide',
    aiOnline: 'UoS Guide connected to Gemini AI · Ready',
    aiMissingKey: 'GEMINI_API_KEY not configured on server',
    aiChecking: 'Checking UoS Guide status...',
    newChat: 'New Chat',
    quickAskTitle: 'Quick-ask UoS Guide:',
    chatPlaceholder: 'Ask UoS Guide... e.g., Where is the Central Library?',
    sendBtn: 'Send',
    directoryTitle: 'University of Sulaymaniyah Campus Directory',
    directorySubtitle: 'Tap any place card to highlight and focus it on the map.',
    backToMap: 'Back to Map',
    tabMap: 'Map',
    tabAi: 'UoS Guide',
    tabDirectory: 'Directory',
    tabShare: 'Share QR',
    shareModalTitle: 'Share Smart University Map',
    shareModalSubtitle:
      'Scan this QR code or share the link with University of Sulaymaniyah students and visitors.',
    qrEntireMap: 'Entire Map',
    qrPlacePrefix: 'Only: ',
    shareUrlLabel: 'Share URL (editable for local Wi-Fi IP or public domain):',
    copyLink: 'Copy Link',
    copied: 'Link copied to clipboard!',
    downloadQr: 'Download QR (SVG)',
    nativeShare: 'Share via Device',
    viewOnMap: 'View on Map',
    focusOnMapBtn: '📍 Focus on Map',
    mobileFocusedPrefix: 'Highlighted on map: ',
    welcomeMessage:
      'Hello! I am UoS Guide, your intelligent guide for the University of Sulaymaniyah. Ask me about any campus, college, department, library, lab, or hall and I will highlight it on the map.',
    askPlacePrompt: (name) => `Tell me more about ${name} and how to get there.`,
    quickAsks: [
      'Where is the Central University Library?',
      'Where is the University Presidency?',
      'How do I get to the College of Engineering?',
      'Where is the Computer Science department?',
      'Where is the Old Campus & Anatomy Lab?',
      'Where is the College of Agriculture in Bakrajo?'
    ],
    quickHighlights: [
      { label: 'Main Campus', title: 'New Campus (Qularaisi)', campusId: 'new-campus' },
      { label: 'City Center', title: 'Old Campus (Medical)', campusId: 'old-campus' },
      { label: 'Agriculture', title: 'Bakrajo Campus', campusId: 'bakrajo-campus' },
      { label: 'Research Hub', title: 'Central University Library', locationId: 'central-library' }
    ]
  }
};

const state = {
  lang: 'ku',
  activeCampus: 'all',
  activeCategory: 'all',
  searchQuery: '',
  selectedLocationId: null,
  directoryOpen: false,
  mobileTab: 'map',
  previousInteractionId: null,
  isSendingChat: false,
  qrMode: 'app',
  isSatellite: false
};

const els = {
  html: document.documentElement,
  brandSubtitle: document.getElementById('brand-subtitle'),
  campusPillText: document.getElementById('campus-pill-text'),
  btnDirectoryToggle: document.getElementById('btn-directory-toggle'),
  btnOpenShare: document.getElementById('btn-open-share'),
  btnLangToggle: document.getElementById('btn-lang-toggle'),
  langToggleLabel: document.getElementById('lang-toggle-label'),
  campusBannerTag: document.getElementById('campus-banner-tag'),
  campusBannerTitle: document.getElementById('campus-banner-title'),
  campusBannerDesc: document.getElementById('campus-banner-desc'),
  campusQuickStrip: document.getElementById('campus-quick-strip'),
  workspace: document.getElementById('workspace'),
  panelMap: document.getElementById('panel-map'),
  panelAssistant: document.getElementById('panel-assistant'),
  mapSearch: document.getElementById('map-search'),
  btnClearSearch: document.getElementById('btn-clear-search'),
  campusPills: document.getElementById('campus-pills'),
  categoryChips: document.getElementById('category-chips'),
  mapViewport: document.getElementById('map-viewport'),
  leafletMapEl: document.getElementById('leaflet-map'),
  mapCountPill: document.getElementById('map-count-pill'),
  mapEmptyState: document.getElementById('map-empty-state'),
  mapEmptyText: document.getElementById('map-empty-text'),
  btnResetFilters: document.getElementById('btn-reset-filters'),
  btnZoomIn: document.getElementById('btn-zoom-in'),
  btnZoomOut: document.getElementById('btn-zoom-out'),
  btnZoomReset: document.getElementById('btn-zoom-reset'),
  btnMapLayer: document.getElementById('btn-map-layer'),
  placeInfoCard: document.getElementById('place-info-card'),
  btnCloseCard: document.getElementById('btn-close-card'),
  cardCategoryBadge: document.getElementById('card-category-badge'),
  cardCampusBadge: document.getElementById('card-campus-badge'),
  cardTitle: document.getElementById('card-title'),
  cardSubtitle: document.getElementById('card-subtitle'),
  cardDesc: document.getElementById('card-desc'),
  cardBuilding: document.getElementById('card-building'),
  cardHours: document.getElementById('card-hours'),
  cardDirections: document.getElementById('card-directions'),
  btnAskAboutPlace: document.getElementById('btn-ask-about-place'),
  btnSharePlace: document.getElementById('btn-share-place'),
  btnGoogleMaps: document.getElementById('btn-google-maps'),
  assistantTitle: document.getElementById('assistant-title'),
  aiStatusDot: document.getElementById('ai-status-dot'),
  aiStatusText: document.getElementById('ai-status-text'),
  btnNewChat: document.getElementById('btn-new-chat'),
  quickAskList: document.getElementById('quick-ask-list'),
  chatMessages: document.getElementById('chat-messages'),
  chatForm: document.getElementById('chat-form'),
  chatInput: document.getElementById('chat-input'),
  btnSendChat: document.getElementById('btn-send-chat'),
  directorySection: document.getElementById('directory-section'),
  directoryTitle: document.getElementById('directory-title'),
  directorySubtitle: document.getElementById('directory-subtitle'),
  btnCloseDirectory: document.getElementById('btn-close-directory'),
  directoryGrid: document.getElementById('directory-grid'),
  shareModal: document.getElementById('share-modal'),
  btnCloseShare: document.getElementById('btn-close-share'),
  shareModalTitle: document.getElementById('share-modal-title'),
  shareModalSubtitle: document.getElementById('share-modal-subtitle'),
  btnQrApp: document.getElementById('btn-qr-app'),
  btnQrPlace: document.getElementById('btn-qr-place'),
  qrPlaceBtnLabel: document.getElementById('qr-place-btn-label'),
  qrSvgContainer: document.getElementById('qr-svg-container'),
  qrCaption: document.getElementById('qr-caption'),
  shareUrlInput: document.getElementById('share-url-input'),
  btnCopyLink: document.getElementById('btn-copy-link'),
  btnDownloadQr: document.getElementById('btn-download-qr'),
  btnNativeShare: document.getElementById('btn-native-share'),
  copyToast: document.getElementById('copy-toast'),
  mobileFocusToast: document.getElementById('mobile-focus-toast'),
  mobileFocusText: document.getElementById('mobile-focus-text'),
  btnJumpToMap: document.getElementById('btn-jump-to-map')
};

let leafletMap = null;
let streetLayer = null;
let satelliteLayer = null;
let markersLayer = null;

function t(key) {
  return UI_TEXT[state.lang][key];
}

function getLocationById(id) {
  return UOS_LOCATIONS.find((l) => l.id === id) || null;
}

function getCampusById(id) {
  return UOS_CAMPUSES.find((c) => c.id === id) || null;
}

function getCategoryById(id) {
  return UOS_CATEGORIES.find((c) => c.id === id) || null;
}

function getFilteredLocations() {
  const q = state.searchQuery.trim().toLowerCase();
  return UOS_LOCATIONS.filter((loc) => {
    if (state.activeCampus !== 'all' && loc.campusId !== state.activeCampus) return false;
    if (state.activeCategory !== 'all' && loc.category !== state.activeCategory) return false;
    if (!q) return true;
    const haystack = [
      loc.id,
      loc.name.ku,
      loc.name.en,
      loc.shortName.ku,
      loc.shortName.en,
      loc.description.ku,
      loc.description.en,
      loc.building.ku,
      loc.building.en,
      ...(loc.tags?.ku || []),
      ...(loc.tags?.en || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

function initLeafletMap() {
  if (leafletMap || typeof window.L === 'undefined') return;

  const L = window.L;
  leafletMap = L.map(els.leafletMapEl, {
    center: [35.5769, 45.3616],
    zoom: 16,
    zoomControl: false,
    attributionControl: true
  });

  streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  });

  satelliteLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri'
    }
  );

  streetLayer.addTo(leafletMap);
  markersLayer = L.layerGroup().addTo(leafletMap);
}

function refreshMapSize() {
  if (!leafletMap) return;
  setTimeout(() => {
    leafletMap.invalidateSize();
  }, 80);
}

function resetMapView() {
  if (!leafletMap) return;

  if (state.activeCampus !== 'all') {
    const campus = getCampusById(state.activeCampus);
    if (campus) {
      leafletMap.flyTo([campus.geo.lat, campus.geo.lng], campus.zoom || 16, {
        duration: 0.65
      });
      return;
    }
  }

  const visible = getFilteredLocations();
  if (visible.length > 0) {
    const L = window.L;
    const bounds = L.latLngBounds(visible.map((l) => [l.geo.lat, l.geo.lng]));
    leafletMap.fitBounds(bounds, { padding: [45, 45], maxZoom: 16 });
  } else {
    leafletMap.flyTo([35.573, 45.39], 13, { duration: 0.65 });
  }
}

function renderMarkersOnMap() {
  if (!leafletMap || !markersLayer) return;
  const L = window.L;
  markersLayer.clearLayers();

  const locations = getFilteredLocations();
  const countFn = t('placesCount');
  els.mapCountPill.textContent = countFn(locations.length);
  els.mapEmptyState.classList.toggle('hidden', locations.length > 0);

  locations.forEach((loc) => {
    const cat = getCategoryById(loc.category);
    const isSelected = loc.id === state.selectedLocationId;
    const label = loc.shortName[state.lang];
    const color = cat?.color || '#0f766e';

    const icon = L.divIcon({
      className: 'uos-div-icon',
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      html: `
        <div class="uos-pin-wrap ${isSelected ? 'is-selected' : ''}">
          ${isSelected ? '<span class="uos-pin-pulse"></span>' : ''}
          <div class="uos-pin-dot" style="background:${color};">${cat?.icon || '📍'}</div>
          <span class="uos-pin-label">${label}</span>
        </div>
      `
    });

    const marker = L.marker([loc.geo.lat, loc.geo.lng], {
      icon,
      zIndexOffset: isSelected ? 800 : 100
    });

    marker.on('click', () => {
      focusLocation(loc.id);
    });

    marker.addTo(markersLayer);
  });
}

function applyLanguage() {
  const isKu = state.lang === 'ku';
  els.html.lang = isKu ? 'ckb' : 'en';
  els.html.dir = isKu ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    const val = t(key);
    if (typeof val === 'string') node.textContent = val;
  });

  els.brandSubtitle.textContent = t('brandSubtitle');
  els.campusPillText.textContent = t('campusPill');
  els.langToggleLabel.textContent = t('langToggle');
  els.campusBannerTag.textContent = t('campusBannerTag');
  els.campusBannerTitle.textContent = t('campusBannerTitle');
  els.campusBannerDesc.textContent = t('campusBannerDesc');
  els.mapSearch.placeholder = t('searchPlaceholder');
  els.mapEmptyText.textContent = t('emptyMap');
  els.assistantTitle.textContent = t('assistantTitle');
  els.chatInput.placeholder = t('chatPlaceholder');
  els.directoryTitle.textContent = t('directoryTitle');
  els.directorySubtitle.textContent = t('directorySubtitle');
  els.shareModalTitle.textContent = t('shareModalTitle');
  els.shareModalSubtitle.textContent = t('shareModalSubtitle');

  renderCampusQuickStrip();
  renderCampusPills();
  renderCategoryChips();
  renderQuickAsks();
  renderMarkersOnMap();
  renderDirectory();
  if (state.selectedLocationId) {
    renderPlaceInfoCard(state.selectedLocationId);
  }
  refreshAiStatusLabel();
}

function renderCampusQuickStrip() {
  els.campusQuickStrip.innerHTML = '';
  t('quickHighlights').forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-jump-chip';
    btn.innerHTML = `<small>${item.label}</small><span>${item.title}</span>`;
    btn.addEventListener('click', () => {
      setMobileTab('map');
      if (item.locationId) {
        focusLocation(item.locationId);
      } else if (item.campusId) {
        state.activeCampus = item.campusId;
        state.selectedLocationId = null;
        els.placeInfoCard.classList.add('hidden');
        renderCampusPills();
        renderMarkersOnMap();
        renderDirectory();
        resetMapView();
      }
    });
    els.campusQuickStrip.appendChild(btn);
  });
}

function renderCampusPills() {
  els.campusPills.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `filter-pill ${state.activeCampus === 'all' ? 'active' : ''}`;
  allBtn.textContent = t('allCampuses');
  allBtn.addEventListener('click', () => {
    state.activeCampus = 'all';
    renderCampusPills();
    renderMarkersOnMap();
    renderDirectory();
    resetMapView();
  });
  els.campusPills.appendChild(allBtn);

  UOS_CAMPUSES.forEach((campus) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-pill ${state.activeCampus === campus.id ? 'active' : ''}`;
    btn.textContent = campus.name[state.lang];
    btn.addEventListener('click', () => {
      state.activeCampus = campus.id;
      renderCampusPills();
      renderMarkersOnMap();
      renderDirectory();
      resetMapView();
    });
    els.campusPills.appendChild(btn);
  });
}

function renderCategoryChips() {
  els.categoryChips.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `filter-pill category-pill ${state.activeCategory === 'all' ? 'active' : ''}`;
  allBtn.textContent = t('allCategories');
  allBtn.addEventListener('click', () => {
    state.activeCategory = 'all';
    renderCategoryChips();
    renderMarkersOnMap();
    renderDirectory();
  });
  els.categoryChips.appendChild(allBtn);

  UOS_CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-pill category-pill ${state.activeCategory === cat.id ? 'active' : ''}`;
    btn.innerHTML = `<span aria-hidden="true">${cat.icon}</span><span>${cat.name[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.activeCategory = cat.id;
      renderCategoryChips();
      renderMarkersOnMap();
      renderDirectory();
    });
    els.categoryChips.appendChild(btn);
  });
}

export function focusLocation(locationId, { fromAi = false } = {}) {
  const loc = getLocationById(locationId);
  if (!loc) return;

  if (state.activeCampus !== 'all' && state.activeCampus !== loc.campusId) {
    state.activeCampus = loc.campusId;
    renderCampusPills();
  } else if (fromAi && state.activeCampus === 'all') {
    state.activeCampus = loc.campusId;
    renderCampusPills();
  }

  if (state.activeCategory !== 'all' && state.activeCategory !== loc.category) {
    state.activeCategory = 'all';
    renderCategoryChips();
  }

  if (state.searchQuery.trim()) {
    const visibleNow = getFilteredLocations().some((item) => item.id === loc.id);
    if (!visibleNow) {
      state.searchQuery = '';
      els.mapSearch.value = '';
      els.btnClearSearch.classList.add('hidden');
    }
  }

  state.selectedLocationId = loc.id;
  renderMarkersOnMap();
  renderPlaceInfoCard(loc.id);

  if (leafletMap) {
    leafletMap.flyTo([loc.geo.lat, loc.geo.lng], 17, { duration: 0.7 });
  }

  try {
    const url = new URL(window.location.href);
    url.searchParams.set('loc', loc.id);
    window.history.replaceState({}, '', url);
  } catch {
    // Ignore history error
  }

  if (fromAi && window.innerWidth <= 820 && state.mobileTab !== 'map') {
    els.mobileFocusText.textContent = `${t('mobileFocusedPrefix')}${loc.shortName[state.lang]}`;
    els.mobileFocusToast.classList.remove('hidden');
  }
}

function renderPlaceInfoCard(locationId) {
  const loc = getLocationById(locationId);
  if (!loc) {
    els.placeInfoCard.classList.add('hidden');
    return;
  }

  const cat = getCategoryById(loc.category);
  const campus = getCampusById(loc.campusId);

  els.cardCategoryBadge.textContent = `${cat?.icon || ''} ${cat?.name[state.lang] || ''}`;
  els.cardCampusBadge.textContent = campus?.name[state.lang] || '';
  els.cardTitle.textContent = loc.name[state.lang];
  els.cardSubtitle.textContent = state.lang === 'ku' ? loc.name.en : loc.name.ku;
  els.cardDesc.textContent = loc.description[state.lang];
  els.cardBuilding.textContent = `${loc.building[state.lang]} · ${loc.floor[state.lang]}`;
  els.cardHours.textContent = loc.hours[state.lang];
  els.cardDirections.textContent = loc.directionsHint[state.lang];
  els.btnGoogleMaps.href = `https://www.google.com/maps/search/?api=1&query=${loc.geo.lat},${loc.geo.lng}`;

  els.placeInfoCard.classList.remove('hidden');
}

function renderDirectory() {
  const items = getFilteredLocations();
  els.directoryGrid.innerHTML = '';

  items.forEach((loc) => {
    const cat = getCategoryById(loc.category);
    const campus = getCampusById(loc.campusId);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'dir-card';
    card.innerHTML = `
      <div class="dir-card-top">
        <span>${cat?.icon || '📍'} ${cat?.name[state.lang] || ''}</span>
        <span>${campus?.shortName[state.lang] || ''}</span>
      </div>
      <h3>${loc.name[state.lang]}</h3>
      <p>${loc.description[state.lang]}</p>
    `;
    card.addEventListener('click', () => {
      toggleDirectory(false);
      setMobileTab('map');
      focusLocation(loc.id);
    });
    els.directoryGrid.appendChild(card);
  });
}

function renderQuickAsks() {
  els.quickAskList.innerHTML = '';
  t('quickAsks').forEach((question) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-ask-btn';
    btn.textContent = question;
    btn.addEventListener('click', () => {
      sendChatMessage(question);
    });
    els.quickAskList.appendChild(btn);
  });
}

function appendChatMessage({
  role,
  text,
  locationId = null,
  relatedLocationIds = [],
  followUpSuggestions = [],
  isError = false
}) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}${isError ? ' error' : ''}`;

  const textPara = document.createElement('p');
  textPara.textContent = text;
  bubble.appendChild(textPara);

  const locIds = [locationId, ...relatedLocationIds].filter(
    (id, index, arr) => id && getLocationById(id) && arr.indexOf(id) === index
  );

  if (locIds.length > 0) {
    const actionsRow = document.createElement('div');
    actionsRow.className = 'chat-location-actions';
    locIds.forEach((id, idx) => {
      const loc = getLocationById(id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `loc-chip-btn ${idx > 0 ? 'secondary' : ''}`;
      btn.textContent = `${idx === 0 ? t('focusOnMapBtn') : '📍'} — ${loc.shortName[state.lang]}`;
      btn.addEventListener('click', () => {
        focusLocation(id, { fromAi: true });
        setMobileTab('map');
      });
      actionsRow.appendChild(btn);
    });
    bubble.appendChild(actionsRow);
  }

  if (followUpSuggestions.length > 0) {
    const followRow = document.createElement('div');
    followRow.className = 'followup-row';
    followUpSuggestions.forEach((suggestion) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'followup-chip';
      btn.textContent = suggestion;
      btn.addEventListener('click', () => sendChatMessage(suggestion));
      followRow.appendChild(btn);
    });
    bubble.appendChild(followRow);
  }

  els.chatMessages.appendChild(bubble);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  return bubble;
}

function appendTypingIndicator() {
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble assistant';
  bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  els.chatMessages.appendChild(bubble);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  return bubble;
}

async function sendChatMessage(message) {
  const trimmed = message.trim();
  if (!trimmed || state.isSendingChat) return;

  setMobileTab('assistant');
  state.isSendingChat = true;
  els.btnSendChat.disabled = true;
  els.chatInput.value = '';

  appendChatMessage({ role: 'user', text: trimmed });
  const typingBubble = appendTypingIndicator();

  try {
    const response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: trimmed,
        lang: state.lang,
        activeCampus: state.activeCampus,
        previousInteractionId: state.previousInteractionId
      })
    });

    const data = await response.json();
    typingBubble.remove();

    if (!response.ok) {
      appendChatMessage({
        role: 'assistant',
        text: data?.message || 'Error reaching UoS Guide.',
        isError: true
      });
      return;
    }

    if (data.interactionId) {
      state.previousInteractionId = data.interactionId;
    }

    appendChatMessage({
      role: 'assistant',
      text: data.reply,
      locationId: data.locationId,
      relatedLocationIds: data.relatedLocationIds || [],
      followUpSuggestions: data.followUpSuggestions || []
    });

    if (data.locationId) {
      focusLocation(data.locationId, { fromAi: true });
    }
  } catch {
    typingBubble.remove();
    appendChatMessage({
      role: 'assistant',
      text:
        state.lang === 'ku'
          ? 'نەتوانرا پەیوەندی بە سێرڤەری UoS Guide بکرێت. دڵنیابە کە سێرڤەری Node.js کاردەکات.'
          : 'Could not reach UoS Guide backend API. Make sure the Node.js server is running.',
      isError: true
    });
  } finally {
    state.isSendingChat = false;
    els.btnSendChat.disabled = false;
  }
}

let aiHealthConfigured = null;

function refreshAiStatusLabel() {
  if (aiHealthConfigured === null) {
    els.aiStatusDot.classList.remove('warn');
    els.aiStatusText.textContent = t('aiChecking');
  } else if (aiHealthConfigured) {
    els.aiStatusDot.classList.remove('warn');
    els.aiStatusText.textContent = t('aiOnline');
  } else {
    els.aiStatusDot.classList.add('warn');
    els.aiStatusText.textContent = t('aiMissingKey');
  }
}

async function checkAiHealth() {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) throw new Error('Health failed');
    const info = await res.json();
    aiHealthConfigured = Boolean(info.geminiConfigured);
  } catch {
    aiHealthConfigured = false;
  }
  refreshAiStatusLabel();
}

function resetConversation() {
  state.previousInteractionId = null;
  els.chatMessages.innerHTML = '';
  appendChatMessage({ role: 'assistant', text: t('welcomeMessage') });
}

function toggleDirectory(forceOpen = null) {
  const next = forceOpen !== null ? forceOpen : !state.directoryOpen;
  state.directoryOpen = next;
  els.directorySection.classList.toggle('hidden', !next);
  els.workspace.classList.toggle('hidden', next);
  els.btnDirectoryToggle.setAttribute('aria-expanded', String(next));
  if (!next) refreshMapSize();
}

function setMobileTab(tab) {
  state.mobileTab = tab;
  document.querySelectorAll('.mobile-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mobileTab === tab);
  });

  if (tab === 'share') {
    openShareModal(state.selectedLocationId ? 'place' : 'app');
    return;
  }

  if (window.innerWidth <= 820) {
    if (tab === 'directory') {
      toggleDirectory(true);
      els.panelMap.classList.remove('is-active-mobile');
      els.panelAssistant.classList.remove('is-active-mobile');
    } else {
      toggleDirectory(false);
      els.panelMap.classList.toggle('is-active-mobile', tab === 'map');
      els.panelAssistant.classList.toggle('is-active-mobile', tab === 'assistant');
    }
  }

  if (tab === 'map') {
    els.mobileFocusToast.classList.add('hidden');
    refreshMapSize();
  }
}

function buildShareUrl(mode) {
  const url = new URL(window.location.href);
  url.searchParams.delete('loc');
  if (mode === 'place' && state.selectedLocationId) {
    url.searchParams.set('loc', state.selectedLocationId);
  }
  return url.toString();
}

function updateQrGraphic(url) {
  try {
    els.qrSvgContainer.innerHTML = renderQrSvg(url, { sizePx: 210 });
  } catch {
    els.qrSvgContainer.textContent = 'URL too long for QR';
  }
}

function openShareModal(mode = 'app') {
  const selected = state.selectedLocationId
    ? getLocationById(state.selectedLocationId)
    : null;

  state.qrMode = mode === 'place' && selected ? 'place' : 'app';

  if (selected) {
    els.btnQrPlace.classList.remove('hidden');
    els.qrPlaceBtnLabel.textContent = `${t('qrPlacePrefix')}${selected.shortName[state.lang]}`;
  } else {
    els.btnQrPlace.classList.add('hidden');
  }

  syncShareScopeButtons();
  const targetUrl = buildShareUrl(state.qrMode);
  els.shareUrlInput.value = targetUrl;
  els.qrCaption.textContent =
    state.qrMode === 'place' && selected
      ? `${selected.name[state.lang]} · Smart University Map`
      : 'Smart University Map · زانکۆی سلێمانی';
  updateQrGraphic(targetUrl);

  els.btnNativeShare.classList.toggle('hidden', typeof navigator.share !== 'function');
  els.copyToast.classList.add('hidden');
  els.shareModal.classList.remove('hidden');
}

function syncShareScopeButtons() {
  const isPlace = state.qrMode === 'place';
  els.btnQrApp.className = `btn btn-xs ${!isPlace ? 'btn-primary' : 'btn-outline'}`;
  els.btnQrPlace.className = `btn btn-xs ${isPlace ? 'btn-primary' : 'btn-outline'}`;
}

function toggleTileLayer() {
  if (!leafletMap || !streetLayer || !satelliteLayer) return;
  state.isSatellite = !state.isSatellite;
  if (state.isSatellite) {
    leafletMap.removeLayer(streetLayer);
    satelliteLayer.addTo(leafletMap);
  } else {
    leafletMap.removeLayer(satelliteLayer);
    streetLayer.addTo(leafletMap);
  }
  els.btnMapLayer.classList.toggle('is-satellite', state.isSatellite);
}

function bindEvents() {
  els.btnLangToggle.addEventListener('click', () => {
    state.lang = state.lang === 'ku' ? 'en' : 'ku';
    applyLanguage();
    resetConversation();
  });

  els.mapSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    els.btnClearSearch.classList.toggle('hidden', !state.searchQuery);
    renderMarkersOnMap();
    renderDirectory();
  });

  els.btnClearSearch.addEventListener('click', () => {
    state.searchQuery = '';
    els.mapSearch.value = '';
    els.btnClearSearch.classList.add('hidden');
    renderMarkersOnMap();
    renderDirectory();
  });

  els.btnResetFilters.addEventListener('click', () => {
    state.activeCampus = 'all';
    state.activeCategory = 'all';
    state.searchQuery = '';
    els.mapSearch.value = '';
    els.btnClearSearch.classList.add('hidden');
    renderCampusPills();
    renderCategoryChips();
    renderMarkersOnMap();
    renderDirectory();
    resetMapView();
  });

  els.btnZoomIn.addEventListener('click', () => leafletMap?.zoomIn());
  els.btnZoomOut.addEventListener('click', () => leafletMap?.zoomOut());
  els.btnZoomReset.addEventListener('click', resetMapView);
  els.btnMapLayer.addEventListener('click', toggleTileLayer);

  window.addEventListener('resize', refreshMapSize);

  els.btnCloseCard.addEventListener('click', () => {
    state.selectedLocationId = null;
    els.placeInfoCard.classList.add('hidden');
    renderMarkersOnMap();
  });

  els.btnAskAboutPlace.addEventListener('click', () => {
    const loc = getLocationById(state.selectedLocationId);
    if (!loc) return;
    const promptFn = t('askPlacePrompt');
    sendChatMessage(promptFn(loc.name[state.lang]));
  });

  els.btnSharePlace.addEventListener('click', () => {
    openShareModal('place');
  });

  els.chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendChatMessage(els.chatInput.value);
  });

  els.btnNewChat.addEventListener('click', resetConversation);
  els.btnDirectoryToggle.addEventListener('click', () => toggleDirectory());
  els.btnCloseDirectory.addEventListener('click', () => {
    toggleDirectory(false);
    setMobileTab('map');
  });

  document.querySelectorAll('.mobile-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMobileTab(btn.dataset.mobileTab);
    });
  });

  els.btnJumpToMap.addEventListener('click', () => {
    setMobileTab('map');
  });

  els.btnOpenShare.addEventListener('click', () => openShareModal('app'));
  els.btnCloseShare.addEventListener('click', () => {
    els.shareModal.classList.add('hidden');
    if (state.mobileTab === 'share') setMobileTab('map');
  });
  els.shareModal.addEventListener('click', (e) => {
    if (e.target === els.shareModal) {
      els.shareModal.classList.add('hidden');
      if (state.mobileTab === 'share') setMobileTab('map');
    }
  });

  els.btnQrApp.addEventListener('click', () => openShareModal('app'));
  els.btnQrPlace.addEventListener('click', () => openShareModal('place'));

  els.shareUrlInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val) updateQrGraphic(val);
  });

  els.btnCopyLink.addEventListener('click', async () => {
    const url = els.shareUrlInput.value.trim();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      els.copyToast.textContent = t('copied');
      els.copyToast.classList.remove('hidden');
    } catch {
      els.shareUrlInput.select();
    }
  });

  els.btnDownloadQr.addEventListener('click', () => {
    const svgMarkup = els.qrSvgContainer.innerHTML;
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = `smart-university-map-${state.qrMode}.svg`;
    link.click();
    URL.revokeObjectURL(blobUrl);
  });

  els.btnNativeShare.addEventListener('click', async () => {
    const url = els.shareUrlInput.value.trim();
    if (typeof navigator.share !== 'function' || !url) return;
    try {
      await navigator.share({
        title: 'Smart University Map — University of Sulaymaniyah',
        text:
          state.lang === 'ku'
            ? 'نەخشەی زیرەکی زانکۆی سلێمانی و ڕێبەری UoS Guide'
            : 'Smart University Map & UoS Guide for University of Sulaymaniyah',
        url
      });
    } catch {
      // User dismissed share sheet
    }
  });
}

function init() {
  const params = new URLSearchParams(window.location.search);
  const initialLang = params.get('lang');
  if (initialLang === 'en' || initialLang === 'ku') {
    state.lang = initialLang;
  }

  initLeafletMap();
  bindEvents();
  applyLanguage();
  resetConversation();
  checkAiHealth();

  const initialLoc = params.get('loc');
  if (initialLoc && getLocationById(initialLoc)) {
    focusLocation(initialLoc);
  } else {
    resetMapView();
  }
}

init();
