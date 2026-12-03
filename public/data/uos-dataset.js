/**
 * University of Sulaymaniyah (زانکۆی سلێمانی) Campus Dataset
 * Grounded real-world coordinates (WGS84 lat/lng) for New Campus (Qularaisi / Qlyasan),
 * Old Campus (City Center), and Bakrajo Campus.
 */

export const UOS_CAMPUSES = [
  {
    id: 'new-campus',
    name: {
      ku: 'کەمپی نوێ (قوڵەڕەیسی / قلییاسان)',
      en: 'New Campus (Qularaisi / Qlyasan)'
    },
    shortName: {
      ku: 'کەمپی نوێ',
      en: 'New Campus'
    },
    description: {
      ku: 'کەمپی سەرەکی زانکۆی سلێمانی لەسەر شاڕێی پێشمەرگە (قوڵەڕەیسی / قلییاسان)؛ سەرۆکایەتی زانکۆ، کتێبخانەی ناوەندی و زۆربەی کۆلێژەکان لێرەن.',
      en: 'Main modern campus of the University of Sulaymaniyah on Peshmerga Boulevard (Qularaisi / Qlyasan), housing the Presidency, Central Library, and major colleges.'
    },
    badgeColor: '#0f766e',
    geo: { lat: 35.5769, lng: 45.3616 },
    zoom: 16
  },
  {
    id: 'old-campus',
    name: {
      ku: 'کەمپی کۆن (ناوەندی شار)',
      en: 'Old Campus (City Center)'
    },
    shortName: {
      ku: 'کەمپی کۆن',
      en: 'Old Campus'
    },
    description: {
      ku: 'کەمپی مێژوویی زانکۆی سلێمانی لە ناوەندی شار (شەقامی مەدام میتێران و شەقامی مامۆستایان)، بەشە پزیشکی و کلینیکییە مێژووییەکان و کتێبخانەی پزیشکی.',
      en: 'Historic city-center campus along Madam Mitterrand and Mamostayan Streets, hosting historic medical/clinical facilities and the Medical Library.'
    },
    badgeColor: '#b45309',
    geo: { lat: 35.5664, lng: 45.4435 },
    zoom: 17
  },
  {
    id: 'bakrajo-campus',
    name: {
      ku: 'کەمپی بەکرەجۆ (کشتوکاڵ)',
      en: 'Bakrajo Campus (Agriculture)'
    },
    shortName: {
      ku: 'کەمپی بەکرەجۆ',
      en: 'Bakrajo Campus'
    },
    description: {
      ku: 'کەمپی زانستە ئەندازیارییە کشتوکاڵییەکان و کێڵگەکانی توێژینەوە لە ناوچەی بەکرەجۆ.',
      en: 'Agricultural Engineering Sciences campus and experimental research fields located in Bakrajo.'
    },
    badgeColor: '#15803d',
    geo: { lat: 35.5535, lng: 45.3495 },
    zoom: 15
  }
];

export const UOS_CATEGORIES = [
  {
    id: 'college',
    icon: '🏛️',
    color: '#0f766e',
    name: { ku: 'کۆلێژەکان', en: 'Colleges' }
  },
  {
    id: 'department',
    icon: '💻',
    color: '#2563eb',
    name: { ku: 'بەشەکان', en: 'Departments' }
  },
  {
    id: 'lab',
    icon: '🔬',
    color: '#7c3aed',
    name: { ku: 'تاقیگەکان', en: 'Labs' }
  },
  {
    id: 'library',
    icon: '📚',
    color: '#0d9488',
    name: { ku: 'کتێبخانەکان', en: 'Libraries' }
  },
  {
    id: 'hall',
    icon: '🎭',
    color: '#be123c',
    name: { ku: 'هۆڵەکان', en: 'Halls' }
  },
  {
    id: 'service',
    icon: '🧭',
    color: '#475569',
    name: { ku: 'خزمەتگوزاری', en: 'Services & Admin' }
  }
];

export const UOS_LOCATIONS = [
  {
    id: 'university-presidency',
    campusId: 'new-campus',
    category: 'service',
    name: {
      ku: 'سەرۆکایەتی زانکۆی سلێمانی',
      en: 'University of Sulaymaniyah Presidency'
    },
    shortName: {
      ku: 'سەرۆکایەتی زانکۆ',
      en: 'Presidency'
    },
    description: {
      ku: 'بینای سەرەکی سەرۆکایەتی زانکۆی سلێمانی، کاروباری خوێندکاران، تۆمارگای گشتی و پەیوەندییە ئەکادیمییەکان.',
      en: 'Main administrative headquarters of the University of Sulaymaniyah, housing the Presidency, Student Affairs, and General Registration.'
    },
    building: {
      ku: 'بینای سەرۆکایەتی زانکۆ — کەمپی نوێ',
      en: 'Presidency Building — New Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٥',
      en: 'Floors 1 – 5'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٢:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 02:30 PM'
    },
    directionsHint: {
      ku: 'دەکەوێتە بەشی باشووری ڕۆژئاوای کەمپی نوێ لە نزیک دەروازەی شاڕێی پێشمەرگە.',
      en: 'Located in the southwest side of the New Campus near the Peshmerga Boulevard entrance.'
    },
    tags: {
      ku: ['سەرۆکایەتی', 'تۆمارگا', 'کارگێڕی', 'خوێندکاران', 'کەمپی نوێ'],
      en: ['presidency', 'administration', 'registration', 'student affairs', 'new campus']
    },
    geo: { lat: 35.5741355, lng: 45.3585373 }
  },
  {
    id: 'central-library',
    campusId: 'new-campus',
    category: 'library',
    name: {
      ku: 'کتێبخانەی ناوەندیی زانکۆی سلێمانی',
      en: 'Central University Library'
    },
    shortName: {
      ku: 'کتێبخانەی ناوەندی',
      en: 'Central Library'
    },
    description: {
      ku: 'گەورەترین کتێبخانەی ئەکادیمی زانکۆی سلێمانی؛ هۆڵەکانی خوێندنەوەی ئارام، سەرچاوە زانستییەکان و ئەرشیفی نامەکانی ماستەر و دکتۆرا.',
      en: 'Main academic library at the heart of New Campus offering quiet reading halls, research collections, and thesis archives.'
    },
    building: {
      ku: 'بینای کتێبخانەی ناوەندی — کەمپی نوێ',
      en: 'Central Library Building — New Campus'
    },
    floor: {
      ku: '٣ نهۆم',
      en: '3 Floors'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٦:٠٠ ئێوارە',
      en: '08:30 AM — 06:00 PM'
    },
    directionsHint: {
      ku: 'دڵی کەمپی نوێ، لە باکووری سەرۆکایەتی زانکۆ و ڕۆژئاوای کۆلێژی ئەندازیاری.',
      en: 'Central hub of New Campus, northeast of the Presidency and just west of Engineering.'
    },
    tags: {
      ku: ['کتێبخانە', 'خوێندنەوە', 'توێژینەوە', 'کتێب', 'سەرچاوە'],
      en: ['library', 'books', 'study', 'research', 'thesis']
    },
    geo: { lat: 35.5755142, lng: 45.3602701 }
  },
  {
    id: 'conference-hall',
    campusId: 'new-campus',
    category: 'hall',
    name: {
      ku: 'هۆڵی کۆنفرانسی گەورەی زانکۆ',
      en: 'University Grand Conference Hall'
    },
    shortName: {
      ku: 'هۆڵی کۆنفرانس',
      en: 'Conference Hall'
    },
    description: {
      ku: 'هۆڵی سەرەکی کۆنفرانسە زانستییەکان، سیمپۆزیۆمە نێودەوڵەتییەکان و مەراسیمە فەرمییەکانی زانکۆ.',
      en: 'Flagship auditorium hosting academic conferences, international symposiums, and university ceremonies.'
    },
    building: {
      ku: 'ناوەندی کۆنفرانس — کەمپی نوێ',
      en: 'Conference Center — New Campus'
    },
    floor: {
      ku: 'نهۆمی ١',
      en: 'Floor 1'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٤:٠٠ ئێوارە',
      en: '08:30 AM — 04:00 PM'
    },
    directionsHint: {
      ku: 'بە لای باکووری ڕۆژئاوای سەرۆکایەتی زانکۆ و ڕۆژئاوای کتێبخانەی ناوەندی.',
      en: 'Northwest of the University Presidency and west of the Central Library.'
    },
    tags: {
      ku: ['هۆڵ', 'کۆنفرانس', 'سیمینار', 'سیمپۆزیۆم'],
      en: ['hall', 'conference', 'auditorium', 'symposium']
    },
    geo: { lat: 35.5750149, lng: 45.3572099 }
  },
  {
    id: 'college-engineering',
    campusId: 'new-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی ئەندازیاری (فاکەڵتی ئەندازیاری)',
      en: 'College of Engineering'
    },
    shortName: {
      ku: 'کۆلێژی ئەندازیاری',
      en: 'Engineering'
    },
    description: {
      ku: 'کۆلێژی ئەندازیاری بە بەشەکانی شارستانی، تەلارسازی، کارەبا و سەرچاوەکانی ئاوەوە.',
      en: 'Houses Civil, Architecture, Electrical, and Water Resources Engineering programs and studios.'
    },
    building: {
      ku: 'کۆمەڵگەی ئەندازیاری — کەمپی نوێ',
      en: 'Engineering Complex — New Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٤',
      en: 'Floors 1 – 4'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:30 PM'
    },
    directionsHint: {
      ku: 'لە ڕۆژهەڵاتی کتێبخانەی ناوەندی زانکۆ، نزیک کافتریای ئەندازیاری.',
      en: 'Directly east of the Central Library, adjacent to the Engineering Cafeteria.'
    },
    tags: {
      ku: ['ئەندازیاری', 'فاکەڵتی ئەندازیاری', 'کۆلێژ', 'شارستانی', 'کارەبا'],
      en: ['engineering', 'college', 'civil', 'electrical', 'faculty']
    },
    geo: { lat: 35.5752237, lng: 45.3616071 }
  },
  {
    id: 'dept-architecture',
    campusId: 'new-campus',
    category: 'department',
    name: {
      ku: 'بەشی ئەندازیاری تەلارسازی',
      en: 'Department of Architectural Engineering'
    },
    shortName: {
      ku: 'تەلارسازی',
      en: 'Architecture'
    },
    description: {
      ku: 'ستۆدیۆکانی دیزاین، نەخشەکێشانی تەلارسازی و پلاندانانی شارستانی لە ناو کۆلێژی ئەندازیاری.',
      en: 'Architectural design studios and urban planning labs inside the Engineering Complex.'
    },
    building: {
      ku: 'کۆلێژی ئەندازیاری — باڵی تەلارسازی',
      en: 'Engineering Complex — Architecture Wing'
    },
    floor: {
      ku: 'نهۆمی ٢ و ٣',
      en: 'Floors 2 – 3'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:30 PM'
    },
    directionsHint: {
      ku: 'لە بەشی باکووری کۆمەڵگەی کۆلێژی ئەندازیاری.',
      en: 'North wing of the College of Engineering complex.'
    },
    tags: {
      ku: ['تەلارسازی', 'ئەندازیاری', 'دیزاین', 'بەش'],
      en: ['architecture', 'design', 'engineering', 'department']
    },
    geo: { lat: 35.5754643, lng: 45.3618636 }
  },
  {
    id: 'dept-water-resources',
    campusId: 'new-campus',
    category: 'department',
    name: {
      ku: 'بەشی ئەندازیاری ئاودێری و سەرچاوەکانی ئاو',
      en: 'Department of Water Resources Engineering'
    },
    shortName: {
      ku: 'سەرچاوەکانی ئاو',
      en: 'Water Resources'
    },
    description: {
      ku: 'بەشی ئاودێری، هایدرۆلیک و ئەندازیاری بەنداو و سەرچاوەکانی ئاو.',
      en: 'Covers irrigation systems, hydraulics, and water resource engineering.'
    },
    building: {
      ku: 'کۆلێژی ئەندازیاری — باڵی باشوور',
      en: 'Engineering Complex — South Wing'
    },
    floor: {
      ku: 'نهۆمی ١ و ٢',
      en: 'Floors 1 – 2'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'باڵی باشووری کۆلێژی ئەندازیاری لە کەمپی نوێ.',
      en: 'South wing of the College of Engineering on New Campus.'
    },
    tags: {
      ku: ['ئاودێری', 'سەرچاوەکانی ئاو', 'ئەندازیاری', 'بەش'],
      en: ['water resources', 'irrigation', 'hydraulics', 'department']
    },
    geo: { lat: 35.5750192, lng: 45.3612502 }
  },
  {
    id: 'engineering-cafeteria',
    campusId: 'new-campus',
    category: 'service',
    name: {
      ku: 'کافتریا و شوێنی پشوودانی ئەندازیاری',
      en: 'Engineering Cafeteria & Student Lounge'
    },
    shortName: {
      ku: 'کافتریای ئەندازیاری',
      en: 'Engineering Cafe'
    },
    description: {
      ku: 'کافتریای سەرەکی خوێندکاران لە نزیک ئەندازیاری و کتێبخانەی ناوەندی بۆ خواردن و قاوە و پشوودان.',
      en: 'Popular student cafe and dining area situated between the Central Library and Engineering.'
    },
    building: {
      ku: 'باخچەی ئەندازیاری — کەمپی نوێ',
      en: 'Engineering Courtyard — New Campus'
    },
    floor: {
      ku: 'نهۆمی زەمینی',
      en: 'Ground Floor'
    },
    hours: {
      ku: '٠٨:٠٠ بەیانی — ٠٤:٠٠ ئێوارە',
      en: '08:00 AM — 04:00 PM'
    },
    directionsHint: {
      ku: 'تەنیشت باکووری بینای ئەندازیاری و نزیک کتێبخانەی ناوەندی.',
      en: 'Immediately north of the Engineering building near Central Library.'
    },
    tags: {
      ku: ['کافتریا', 'خواردن', 'قاوە', 'پشوودان', 'چێشتخانە'],
      en: ['cafeteria', 'cafe', 'food', 'coffee', 'lounge']
    },
    geo: { lat: 35.5758492, lng: 45.3611573 }
  },
  {
    id: 'college-medicine-new',
    campusId: 'new-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی پزیشکی (کەمپی نوێ)',
      en: 'College of Medicine (New Campus)'
    },
    shortName: {
      ku: 'کۆلێژی پزیشکی',
      en: 'Medicine'
    },
    description: {
      ku: 'کۆلێژی پزیشکی گشتی، هۆڵەکانی وانەی پزیشکی و بەشە زانستییە بنەڕەتییەکانی پزیشکی لە کەمپی نوێ.',
      en: 'School of Medicine building on New Campus hosting medical lecture halls and foundational medical sciences.'
    },
    building: {
      ku: 'بینای کۆلێژی پزیشکی — کەمپی نوێ',
      en: 'School of Medicine Building — New Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٤',
      en: 'Floors 1 – 4'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:30 PM'
    },
    directionsHint: {
      ku: 'لە ناوەڕاستی کەمپی نوێدا، لە سەرووی کۆلێژی ئەندازیارییەوە.',
      en: 'Central New Campus, north of the College of Engineering.'
    },
    tags: {
      ku: ['پزیشکی', 'کۆلێژ', 'دکتۆر', 'تەندروستی'],
      en: ['medicine', 'medical', 'school of medicine', 'college']
    },
    geo: { lat: 35.577502, lng: 45.361638 }
  },
  {
    id: 'college-science',
    campusId: 'new-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی زانست',
      en: 'College of Science'
    },
    shortName: {
      ku: 'کۆلێژی زانست',
      en: 'College of Science'
    },
    description: {
      ku: 'بەشەکانی زانستی کۆمپیوتەر، کیمیا، فیزیا، بایۆلۆجی، ماتماتیک و جیۆلۆجی.',
      en: 'Houses Computer Science, Chemistry, Physics, Biology, Mathematics, and Geology departments.'
    },
    building: {
      ku: 'کۆمەڵگەی کۆلێژی زانست — ڕۆژهەڵاتی کەمپی نوێ',
      en: 'Science Complex — East New Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٤',
      en: 'Floors 1 – 4'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:30 PM'
    },
    directionsHint: {
      ku: 'لە بەشی ڕۆژهەڵاتی کەمپی نوێ، لە نێوان کارگێڕی و ئابووری و یاسا و ڕامیاری.',
      en: 'Eastern quadrant of New Campus between Administration & Economics and Law & Politics.'
    },
    tags: {
      ku: ['زانست', 'کیمیا', 'فیزیا', 'بایۆلۆجی', 'ماتماتیک', 'کۆمپیوتەر', 'کۆلێژ'],
      en: ['science', 'physics', 'chemistry', 'biology', 'math', 'college']
    },
    geo: { lat: 35.5780992, lng: 45.3656278 }
  },
  {
    id: 'dept-computer-science',
    campusId: 'new-campus',
    category: 'department',
    name: {
      ku: 'بەشی زانستی کۆمپیوتەر',
      en: 'Department of Computer Science'
    },
    shortName: {
      ku: 'زانستی کۆمپیوتەر',
      en: 'Computer Science'
    },
    description: {
      ku: 'بەشی زانستی کۆمپیوتەر و زیرەکی دەستکرد لە کۆلێژی زانست؛ هۆڵەکانی وانە و تاقیگەکانی پرۆگرامسازی.',
      en: 'Computer Science & AI department inside the College of Science featuring software engineering lecture rooms.'
    },
    building: {
      ku: 'کۆلێژی زانست — باڵی کۆمپیوتەر',
      en: 'College of Science — Computing Wing'
    },
    floor: {
      ku: 'نهۆمی ٢',
      en: 'Floor 2'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:30 PM'
    },
    directionsHint: {
      ku: 'لە ناو کۆمەڵگەی کۆلێژی زانست لە بەشی ڕۆژهەڵاتی کەمپی نوێ.',
      en: 'Inside the College of Science complex on the east side of New Campus.'
    },
    tags: {
      ku: ['کۆمپیوتەر', 'پرۆگرامسازی', 'نەرمەکاڵا', 'بەش', 'CS', 'IT'],
      en: ['computer science', 'cs', 'programming', 'software', 'department']
    },
    geo: { lat: 35.5782199, lng: 45.3661831 }
  },
  {
    id: 'ai-computing-lab',
    campusId: 'new-campus',
    category: 'lab',
    name: {
      ku: 'تاقیگەی کۆمپیوتەر، زیرەکی دەستکرد و نێتۆرک',
      en: 'Computing, AI & Networking Lab'
    },
    shortName: {
      ku: 'تاقیگەی کۆمپیوتەر و AI',
      en: 'AI & Computing Lab'
    },
    description: {
      ku: 'تاقیگەی ڕاهێنانی پراکتیکی پرۆگرامسازی، زیرەکی دەستکرد، داتابەیس و نێتۆرکی کۆمپیوتەر.',
      en: 'Practical laboratory for programming, artificial intelligence, database systems, and networking.'
    },
    building: {
      ku: 'باڵی تاقیگەکانی کۆلێژی زانست',
      en: 'Science Labs Wing'
    },
    floor: {
      ku: 'نهۆمی ١',
      en: 'Floor 1'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'تەنیشت بەشی زانستی کۆمپیوتەر لە کۆلێژی زانست.',
      en: 'Adjacent to the Computer Science department in the College of Science.'
    },
    tags: {
      ku: ['تاقیگە', 'کۆمپیوتەر', 'زیرەکی دەستکرد', 'AI', 'نێتۆرک'],
      en: ['lab', 'ai', 'computing', 'networking', 'cs']
    },
    geo: { lat: 35.57775, lng: 45.3659 }
  },
  {
    id: 'college-commerce',
    campusId: 'new-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی کارگێڕی و ئابووری',
      en: 'College of Administration & Economics'
    },
    shortName: {
      ku: 'کارگێڕی و ئابووری',
      en: 'Admin & Economics'
    },
    description: {
      ku: 'بەشەکانی کارگێڕی کار، ژمێریاری، ئابووری، دارایی و بانک و کارگێڕی گشتی.',
      en: 'Business Administration, Accounting, Economics, Finance, and Banking programs.'
    },
    building: {
      ku: 'بینای کۆلێژی کارگێڕی و ئابووری',
      en: 'Administration & Economics Building'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٣',
      en: 'Floors 1 – 3'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'لە باشووری کۆلێژی زانست لە بەشی ڕۆژهەڵاتی کەمپی نوێ.',
      en: 'Directly south of the College of Science in eastern New Campus.'
    },
    tags: {
      ku: ['کارگێڕی', 'ئابووری', 'ژمێریاری', 'دارایی', 'کۆلێژ'],
      en: ['administration', 'economics', 'business', 'accounting', 'college']
    },
    geo: { lat: 35.5762444, lng: 45.3662261 }
  },
  {
    id: 'college-law-politics',
    campusId: 'new-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی یاسا و زانستە ڕامیارییەکان',
      en: 'College of Law & Political Science'
    },
    shortName: {
      ku: 'یاسا و ڕامیاری',
      en: 'Law & Politics'
    },
    description: {
      ku: 'کۆلێژی یاسا و زانستە سیاسییەکان، دادگای نموونەیی و هۆڵەکانی سیمیناری یاسایی.',
      en: 'Houses Law and Political Science departments, moot courtrooms, and legal research facilities.'
    },
    building: {
      ku: 'بینای کۆلێژی یاسا و ڕامیاری',
      en: 'Law & Politics Building'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٣',
      en: 'Floors 1 – 3'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'لە باکووری کۆلێژی زانست لە بەشی باکووری ڕۆژهەڵاتی کەمپی نوێ.',
      en: 'Just north of the College of Science in northeast New Campus.'
    },
    tags: {
      ku: ['یاسا', 'ڕامیاری', 'سیاسەت', 'کۆلێژ'],
      en: ['law', 'politics', 'political science', 'college']
    },
    geo: { lat: 35.5788998, lng: 45.3651145 }
  },
  {
    id: 'college-languages',
    campusId: 'new-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی زمان',
      en: 'College of Languages'
    },
    shortName: {
      ku: 'کۆلێژی زمان',
      en: 'Languages'
    },
    description: {
      ku: 'بەشەکانی زمانی کوردی، ئینگلیزی، عەرەبی، فارسی و وەرگێڕان.',
      en: 'Home to Kurdish, English, Arabic, Persian, and Translation language departments.'
    },
    building: {
      ku: 'بینای کۆلێژی زمان — باکووری کەمپی نوێ',
      en: 'College of Languages — North New Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٣',
      en: 'Floors 1 – 3'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'لە بەشی باکووری کەمپی نوێ، سەرووی کۆلێژی یاسا و زانست.',
      en: 'Northern sector of New Campus above Law & Politics.'
    },
    tags: {
      ku: ['زمان', 'کوردی', 'ئینگلیزی', 'وەرگێڕان', 'کۆلێژ'],
      en: ['languages', 'kurdish', 'english', 'translation', 'college']
    },
    geo: { lat: 35.5810276, lng: 45.3634603 }
  },
  {
    id: 'student-dormitories',
    campusId: 'new-campus',
    category: 'service',
    name: {
      ku: 'بەشە ناوخۆییەکانی خوێندکاران (قلییاسان)',
      en: 'University Student Dormitories'
    },
    shortName: {
      ku: 'بەشە ناوخۆیی',
      en: 'Dormitories'
    },
    description: {
      ku: 'کۆمەڵگەی نیشتەجێبوون و بەشە ناوخۆیی خوێندکاران لە بەشی باکووری ڕۆژئاوای کەمپی نوێ.',
      en: 'On-campus student residential complexes on the northwest side of New Campus.'
    },
    building: {
      ku: 'کۆمەڵگەی بەشە ناوخۆییەکان',
      en: 'Student Residence Complex'
    },
    floor: {
      ku: 'چەندین باڵەخانە',
      en: 'Multiple Blocks'
    },
    hours: {
      ku: '٢٤ کاتژمێر',
      en: '24 Hours'
    },
    directionsHint: {
      ku: 'باکووری ڕۆژئاوای کەمپی نوێ، بەرامبەر ڕێگای بەکرەجۆ.',
      en: 'Northwest corner of New Campus toward Bakrajo.'
    },
    tags: {
      ku: ['بەشە ناوخۆیی', 'مانەوە', 'خوێندکاران', 'خزمەتگوزاری'],
      en: ['dormitories', 'housing', 'residence', 'students', 'service']
    },
    geo: { lat: 35.5798904, lng: 45.3545193 }
  },
  {
    id: 'old-campus-medical',
    campusId: 'old-campus',
    category: 'college',
    name: {
      ku: 'کەمپی کۆن — کۆمەڵگەی پزیشکی ناوەندی شار',
      en: 'Old Campus — Medical Complex'
    },
    shortName: {
      ku: 'کۆمەڵگەی پزیشکی کەمپی کۆن',
      en: 'Old Campus Medical'
    },
    description: {
      ku: 'کۆمەڵگەی کەمپی کۆنی زانکۆی سلێمانی لە شەقامی مەدام میتێران؛ کۆلێژە پزیشکی و تەندروستییەکان و پۆلە کلینیکییەکان.',
      en: 'Historic city-center medical complex on Madam Mitterrand Street serving clinical medicine and health sciences.'
    },
    building: {
      ku: 'بینای سەرەکی کەمپی کۆن',
      en: 'Old Campus Main Building'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٤',
      en: 'Floors 1 – 4'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٣٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:30 PM'
    },
    directionsHint: {
      ku: 'گەڕەکی کانی ئاسکان، سەر شەقامی مەدام میتێران لە ناوەندی سلێمانی.',
      en: 'Kani Askan district along Madam Mitterrand Street in central Sulaymaniyah.'
    },
    tags: {
      ku: ['کەمپی کۆن', 'پزیشکی', 'ناوەندی شار', 'کۆلێژ'],
      en: ['old campus', 'medical', 'city center', 'college']
    },
    geo: { lat: 35.566432, lng: 45.4438374 }
  },
  {
    id: 'dept-anatomy-old',
    campusId: 'old-campus',
    category: 'lab',
    name: {
      ku: 'بەش و تاقیگەی توێکاری (ئەناتۆمی)',
      en: 'Department & Lab of Anatomy'
    },
    shortName: {
      ku: 'تاقیگەی توێکاری',
      en: 'Anatomy Lab'
    },
    description: {
      ku: 'بەشی توێکاری مرۆڤ و تاقیگە کلینیکییەکان لە کەمپی کۆنی ناوەندی شار.',
      en: 'Human anatomy department and practical dissection/simulation labs at Old Campus.'
    },
    building: {
      ku: 'باڵی توێکاری — کەمپی کۆن',
      en: 'Anatomy Wing — Old Campus'
    },
    floor: {
      ku: 'نهۆمی ١ و ٢',
      en: 'Floors 1 – 2'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'تەنیشت باکووری کۆمەڵگەی پزیشکی کەمپی کۆن لەسەر شەقامی مەدام میتێران.',
      en: 'Just north of the Old Campus Medical Complex on Madam Mitterrand Street.'
    },
    tags: {
      ku: ['توێکاری', 'ئەناتۆمی', 'تاقیگە', 'پزیشکی', 'کەمپی کۆن'],
      en: ['anatomy', 'lab', 'medical', 'old campus']
    },
    geo: { lat: 35.5673019, lng: 45.4435322 }
  },
  {
    id: 'medical-college-library',
    campusId: 'old-campus',
    category: 'library',
    name: {
      ku: 'کتێبخانەی کۆلێژی پزیشکی',
      en: 'College of Medicine Library'
    },
    shortName: {
      ku: 'کتێبخانەی پزیشکی',
      en: 'Medical Library'
    },
    description: {
      ku: 'کتێبخانەی تایبەتمەند بە سەرچاوە پزیشکی، گۆڤارە زانستییەکان و هۆڵی خوێندنەوەی کەمپی کۆن.',
      en: 'Specialized medical reference library and study hall at the Old Campus.'
    },
    building: {
      ku: 'ناوەندی کەمپی کۆن',
      en: 'Old Campus Library Wing'
    },
    floor: {
      ku: 'نهۆمی ١',
      en: 'Floor 1'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٤:٠٠ ئێوارە',
      en: '08:30 AM — 04:00 PM'
    },
    directionsHint: {
      ku: 'لە ناو کۆمەڵگەی پزیشکی کەمپی کۆن، گەڕەکی سلێمانی نوێ / کانی ئاسکان.',
      en: 'Inside the Old Campus Medical Complex in central Sulaymaniyah.'
    },
    tags: {
      ku: ['کتێبخانە', 'پزیشکی', 'خوێندنەوە', 'کەمپی کۆن'],
      en: ['library', 'medical', 'books', 'old campus']
    },
    geo: { lat: 35.5662685, lng: 45.4435156 }
  },
  {
    id: 'old-campus-mamostayan',
    campusId: 'old-campus',
    category: 'hall',
    name: {
      ku: 'ناوەند و هۆڵەکانی کەمپی کۆن — شەقامی مامۆستایان',
      en: 'Old Campus Academic Halls — Mamostayan St'
    },
    shortName: {
      ku: 'کەمپی شەقامی مامۆستایان',
      en: 'Mamostayan Halls'
    },
    description: {
      ku: 'باڵەخانەی مێژوویی سەرۆکایەتی پێشووی زانکۆی سلێمانی و هۆڵەکانی سیمینار لە شەقامی مامۆستایان.',
      en: 'Historic university administrative & seminar halls located on Mamostayan Street.'
    },
    building: {
      ku: 'شەقامی مامۆستایان — سلێمانی',
      en: 'Mamostayan Street Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٣',
      en: 'Floors 1 – 3'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'لەسەر شەقامی مامۆستایان لە ناوەندی شاری سلێمانی.',
      en: 'Located along Mamostayan Street in central Sulaymaniyah.'
    },
    tags: {
      ku: ['کەمپی کۆن', 'شەقامی مامۆستایان', 'هۆڵ', 'مێژوویی'],
      en: ['old campus', 'mamostayan', 'halls', 'historic']
    },
    geo: { lat: 35.5563031, lng: 45.4357942 }
  },
  {
    id: 'college-agriculture',
    campusId: 'bakrajo-campus',
    category: 'college',
    name: {
      ku: 'کۆلێژی زانستە ئەندازیارییە کشتوکاڵییەکان (بەکرەجۆ)',
      en: 'College of Agricultural Engineering Sciences (Bakrajo)'
    },
    shortName: {
      ku: 'کۆلێژی کشتوکاڵ',
      en: 'Agriculture'
    },
    description: {
      ku: 'کۆلێژی کشتوکاڵ و کێڵگە و تاقیگەکانی خاک، ڕووەک، ئاژەڵداری و زانستی خۆراک لە ناوچەی بەکرەجۆ.',
      en: 'Agricultural Engineering Sciences housing Crop Science, Animal Science, Soil, Horticulture, and Food Science.'
    },
    building: {
      ku: 'کەمپی بەکرەجۆ — زانکۆی سلێمانی',
      en: 'Bakrajo Agricultural Campus'
    },
    floor: {
      ku: 'نهۆمەکانی ١ – ٣',
      en: 'Floors 1 – 3'
    },
    hours: {
      ku: '٠٨:٣٠ بەیانی — ٠٣:٠٠ دوای نیوەڕۆ',
      en: '08:30 AM — 03:00 PM'
    },
    directionsHint: {
      ku: 'لە ناوچەی بەکرەجۆ، باشووری ڕۆژئاوای شاری سلێمانی.',
      en: 'Located in Bakrajo district, southwest of Sulaymaniyah.'
    },
    tags: {
      ku: ['کشتوکاڵ', 'بەکرەجۆ', 'خۆراک', 'ڕووەک', 'کۆلێژ'],
      en: ['agriculture', 'bakrajo', 'food science', 'college']
    },
    geo: { lat: 35.5535015, lng: 45.3488942 }
  }
];
