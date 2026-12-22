(() => {
  'use strict';

  /* =========================================================
     1. 4 BÜYÜKLER VERİ SETLERİ (STADYUMLAR, TEMALAR, FORMALAR)
     ========================================================= */
  const TEAMS = {
    bjk: {
      id: 'bjk',
      name: 'Beşiktaş',
      fullName: 'BEŞİKTAŞ JK',
      chestName: 'BEŞİKTAŞ',
      short: 'BJK',
      stadiumName: 'Tüpraş Stadyumu',
      arenaTag: 'TÜPRAŞ ARENA',
      accent: '#e30a17',
      accentText: '#ffffff',
      accent2: '#ffffff',
      glow: 'rgba(227, 10, 23, 0.45)',
      defaultPlayerName: 'KARTAL',
      randomNames: ['KARTAL', 'SEMİH', 'RAFA', 'GEDSON', 'MERT', 'NECİP', 'ATAKAN'],
      stadiums: [
        { id: 'tribun', label: 'Tribün', src: 'resim/kart_3.jpg.jpeg', bgPos: 'center 62%', maxWidth: '880px', cropTop: false },
        { id: 'saha', label: 'Gece Saha', src: 'resim/kart_2.jpg.jpg', bgPos: 'center 64%', maxWidth: '880px', cropTop: false },
        { id: 'kusbakisi', label: 'Kuş Bakışı', src: 'resim/kart_1.jpg.jpeg', bgPos: 'center 68%', maxWidth: '520px', narrow: true, cropTop: false }
      ],
      kits: [
        {
          id: 'bjk-beyaz',
          name: 'Klasik Beyaz',
          tag: 'İç Saha',
          primary: '#f8fafc',
          secondary: '#111318',
          accent: '#e30a17',
          pattern: 'classic-white',
          collar: '#111318',
          cuff: '#111318',
          shorts: '#111318',
          shortsStripe: '#ffffff',
          socks: '#f8fafc',
          socksStripe: '#111318',
          textColor: '#111318',
          shortsNumColor: '#ffffff',
          sponsorColor: '#111318'
        },
        {
          id: 'bjk-siyah',
          name: 'Siyah Asalet',
          tag: 'Deplasman',
          primary: '#111318',
          secondary: '#262b35',
          accent: '#ffffff',
          pattern: 'stealth-dark',
          collar: '#ffffff',
          cuff: '#ffffff',
          shorts: '#f8fafc',
          shortsStripe: '#111318',
          socks: '#111318',
          socksStripe: '#ffffff',
          textColor: '#ffffff',
          shortsNumColor: '#111318',
          sponsorColor: '#ffffff'
        },
        {
          id: 'bjk-cubuklu',
          name: 'Çubuklu Efsane',
          tag: '3. Forma',
          primary: '#f8fafc',
          secondary: '#111318',
          accent: '#e30a17',
          pattern: 'stripes',
          collar: '#111318',
          cuff: '#e30a17',
          shorts: '#111318',
          shortsStripe: '#ffffff',
          socks: '#111318',
          socksStripe: '#e30a17',
          textColor: '#e30a17',
          backPanel: '#111318',
          backTextColor: '#ffffff',
          shortsNumColor: '#ffffff',
          sponsorColor: '#e30a17',
          frontBannerBg: '#ffffff'
        },
        {
          id: 'bjk-kirmizi',
          name: 'Kırmızı Ateş',
          tag: 'Özel Seri',
          primary: '#c8102e',
          secondary: '#8f0a20',
          accent: '#ffffff',
          pattern: 'wave',
          collar: '#111318',
          cuff: '#111318',
          shorts: '#111318',
          shortsStripe: '#c8102e',
          socks: '#c8102e',
          socksStripe: '#111318',
          textColor: '#ffffff',
          shortsNumColor: '#ffffff',
          sponsorColor: '#ffffff'
        },
        {
          id: 'bjk-altin',
          name: 'Altın Kartal',
          tag: 'Şampiyon',
          primary: '#0e1015',
          secondary: '#1f242f',
          accent: '#f5c451',
          pattern: 'gold-chevron',
          collar: '#f5c451',
          cuff: '#f5c451',
          shorts: '#0e1015',
          shortsStripe: '#f5c451',
          socks: '#0e1015',
          socksStripe: '#f5c451',
          textColor: '#f5c451',
          shortsNumColor: '#f5c451',
          sponsorColor: '#f5c451'
        },
        {
          id: 'bjk-kaleci',
          name: 'Kaleci Neon',
          tag: 'Kaleci',
          primary: '#10b981',
          secondary: '#047857',
          accent: '#064e3b',
          pattern: 'keeper-geo',
          collar: '#064e3b',
          cuff: '#064e3b',
          shorts: '#064e3b',
          shortsStripe: '#34d399',
          socks: '#10b981',
          socksStripe: '#064e3b',
          textColor: '#042f2e',
          shortsNumColor: '#34d399',
          sponsorColor: '#042f2e'
        }
      ]
    },

    fb: {
      id: 'fb',
      name: 'Fenerbahçe',
      fullName: 'FENERBAHÇE SK',
      chestName: 'FENERBAHÇE',
      short: 'FB',
      stadiumName: 'Ülker / Chobani Stadyumu',
      arenaTag: 'KADIKÖY ARENA',
      accent: '#eab308',
      accentText: '#090b0f',
      accent2: '#0b2559',
      glow: 'rgba(234, 179, 8, 0.45)',
      defaultPlayerName: 'KANARYA',
      randomNames: ['KANARYA', 'ALEX', 'TADİC', 'DZEKO', 'FERDİ', 'ARDA', 'İRFAN'],
      stadiums: [
        { id: 'tribun', label: 'Tribün', src: 'resim/kart_6.jpg.jpeg', bgPos: 'center 58%', maxWidth: '880px', cropTop: false },
        { id: 'saha', label: 'Saha & Tribün', src: 'resim/kart_5.jpg.jpeg', bgPos: 'center 38%', maxWidth: '880px', cropTop: false },
        { id: 'kusbakisi', label: 'Kuş Bakışı', src: 'resim/kart_4.jpg.jpeg', bgPos: 'center 54%', maxWidth: '880px', cropTop: false }
      ],
      kits: [
        {
          id: 'fb-cubuklu',
          name: 'Çubuklu Efsane',
          tag: 'İç Saha',
          primary: '#facc15',
          secondary: '#0b2559',
          accent: '#ffffff',
          pattern: 'stripes',
          collar: '#0b2559',
          cuff: '#0b2559',
          shorts: '#0b2559',
          shortsStripe: '#facc15',
          socks: '#0b2559',
          socksStripe: '#facc15',
          textColor: '#ffffff',
          backPanel: '#0b2559',
          backTextColor: '#facc15',
          shortsNumColor: '#facc15',
          sponsorColor: '#ffffff',
          frontBannerBg: '#0b2559'
        },
        {
          id: 'fb-lacivert',
          name: 'Lacivert Asalet',
          tag: 'Deplasman',
          primary: '#0b2559',
          secondary: '#173a82',
          accent: '#facc15',
          pattern: 'stealth-dark',
          collar: '#facc15',
          cuff: '#facc15',
          shorts: '#0b2559',
          shortsStripe: '#facc15',
          socks: '#0b2559',
          socksStripe: '#facc15',
          textColor: '#facc15',
          shortsNumColor: '#facc15',
          sponsorColor: '#facc15'
        },
        {
          id: 'fb-sari',
          name: 'Sarı Kanarya',
          tag: '3. Forma',
          primary: '#facc15',
          secondary: '#eab308',
          accent: '#0b2559',
          pattern: 'wave',
          collar: '#0b2559',
          cuff: '#0b2559',
          shorts: '#0b2559',
          shortsStripe: '#facc15',
          socks: '#facc15',
          socksStripe: '#0b2559',
          textColor: '#0b2559',
          shortsNumColor: '#ffffff',
          sponsorColor: '#0b2559'
        },
        {
          id: 'fb-beyaz',
          name: 'Beyaz Zarafet',
          tag: 'Özel Seri',
          primary: '#f8fafc',
          secondary: '#0b2559',
          accent: '#facc15',
          pattern: 'classic-white',
          collar: '#0b2559',
          cuff: '#facc15',
          shorts: '#0b2559',
          shortsStripe: '#facc15',
          socks: '#f8fafc',
          socksStripe: '#0b2559',
          textColor: '#0b2559',
          shortsNumColor: '#facc15',
          sponsorColor: '#0b2559'
        },
        {
          id: 'fb-altin',
          name: 'Altın Kadıköy',
          tag: 'Şampiyon',
          primary: '#071534',
          secondary: '#12295c',
          accent: '#f5c451',
          pattern: 'gold-chevron',
          collar: '#f5c451',
          cuff: '#f5c451',
          shorts: '#071534',
          shortsStripe: '#f5c451',
          socks: '#071534',
          socksStripe: '#f5c451',
          textColor: '#f5c451',
          shortsNumColor: '#f5c451',
          sponsorColor: '#f5c451'
        },
        {
          id: 'fb-kaleci',
          name: 'Kaleci Turkuaz',
          tag: 'Kaleci',
          primary: '#06b6d4',
          secondary: '#0e7490',
          accent: '#083344',
          pattern: 'keeper-geo',
          collar: '#083344',
          cuff: '#083344',
          shorts: '#083344',
          shortsStripe: '#22d3ee',
          socks: '#06b6d4',
          socksStripe: '#083344',
          textColor: '#083344',
          shortsNumColor: '#22d3ee',
          sponsorColor: '#083344'
        }
      ]
    },

    gs: {
      id: 'gs',
      name: 'Galatasaray',
      fullName: 'GALATASARAY SK',
      chestName: 'GALATASARAY',
      short: 'GS',
      stadiumName: 'RAMS Park',
      arenaTag: 'ALİ SAMİ YEN',
      accent: '#dc2626',
      accentText: '#ffffff',
      accent2: '#fdb912',
      glow: 'rgba(220, 38, 38, 0.5)',
      defaultPlayerName: 'ASLAN',
      randomNames: ['ASLAN', 'İCARDİ', 'OSİMHEN', 'MERTENS', 'BARIŞ', 'TORREİRA', 'YUNUS'],
      stadiums: [
        { id: 'tribun', label: 'Tribün', src: 'resim/kart_9.jpg.jpeg', bgPos: 'center 52%', maxWidth: '880px', cropTop: false },
        { id: 'saha', label: 'Saha & Tribün', src: 'resim/kart_8.jpg.jpeg', bgPos: 'center 54%', maxWidth: '880px', cropTop: false },
        { id: 'discephe', label: 'Dış Cephe', src: 'resim/kart_7.jpg.jpeg', bgPos: 'center 52%', maxWidth: '880px', cropTop: false }
      ],
      kits: [
        {
          id: 'gs-parcali',
          name: 'Parçalı Efsane',
          tag: 'İç Saha',
          primary: '#a90432',
          secondary: '#fdb912',
          accent: '#111318',
          pattern: 'halves',
          collar: '#111318',
          cuff: '#111318',
          shorts: '#f8fafc',
          shortsStripe: '#a90432',
          socks: '#a90432',
          socksStripe: '#fdb912',
          textColor: '#ffffff',
          backPanel: '#a90432',
          backTextColor: '#fdb912',
          shortsNumColor: '#a90432',
          sponsorColor: '#ffffff',
          frontBannerBg: '#111318'
        },
        {
          id: 'gs-beyaz',
          name: 'Aslan Beyazı',
          tag: 'Deplasman',
          primary: '#f8fafc',
          secondary: '#a90432',
          accent: '#fdb912',
          pattern: 'classic-white',
          collar: '#a90432',
          cuff: '#fdb912',
          shorts: '#a90432',
          shortsStripe: '#fdb912',
          socks: '#f8fafc',
          socksStripe: '#a90432',
          textColor: '#a90432',
          shortsNumColor: '#fdb912',
          sponsorColor: '#a90432'
        },
        {
          id: 'gs-siyah',
          name: 'Siyah Aslan',
          tag: '3. Forma',
          primary: '#111318',
          secondary: '#262b35',
          accent: '#fdb912',
          pattern: 'stealth-dark',
          collar: '#a90432',
          cuff: '#fdb912',
          shorts: '#111318',
          shortsStripe: '#fdb912',
          socks: '#111318',
          socksStripe: '#a90432',
          textColor: '#fdb912',
          shortsNumColor: '#fdb912',
          sponsorColor: '#fdb912'
        },
        {
          id: 'gs-kirmizi',
          name: 'Kırmızı Ateş',
          tag: 'Özel Seri',
          primary: '#a90432',
          secondary: '#7a0324',
          accent: '#fdb912',
          pattern: 'wave',
          collar: '#fdb912',
          cuff: '#fdb912',
          shorts: '#111318',
          shortsStripe: '#fdb912',
          socks: '#a90432',
          socksStripe: '#fdb912',
          textColor: '#fdb912',
          shortsNumColor: '#fdb912',
          sponsorColor: '#fdb912'
        },
        {
          id: 'gs-altin',
          name: 'Avrupa Altın',
          tag: 'Şampiyon',
          primary: '#140c10',
          secondary: '#2b141c',
          accent: '#f5c451',
          pattern: 'gold-chevron',
          collar: '#f5c451',
          cuff: '#f5c451',
          shorts: '#140c10',
          shortsStripe: '#f5c451',
          socks: '#140c10',
          socksStripe: '#f5c451',
          textColor: '#f5c451',
          shortsNumColor: '#f5c451',
          sponsorColor: '#f5c451'
        },
        {
          id: 'gs-kaleci',
          name: 'Kaleci Zümrüt',
          tag: 'Kaleci',
          primary: '#16a34a',
          secondary: '#15803d',
          accent: '#052e16',
          pattern: 'keeper-geo',
          collar: '#052e16',
          cuff: '#052e16',
          shorts: '#052e16',
          shortsStripe: '#4ade80',
          socks: '#16a34a',
          socksStripe: '#052e16',
          textColor: '#052e16',
          shortsNumColor: '#4ade80',
          sponsorColor: '#052e16'
        }
      ]
    },

    ts: {
      id: 'ts',
      name: 'Trabzonspor',
      fullName: 'TRABZONSPOR',
      chestName: 'TRABZONSPOR',
      short: 'TS',
      stadiumName: 'Papara Park',
      arenaTag: 'PAPARA PARK',
      accent: '#38bdf8',
      accentText: '#090b0f',
      accent2: '#8b0e2e',
      glow: 'rgba(56, 189, 248, 0.45)',
      defaultPlayerName: 'FIRTINA',
      randomNames: ['FIRTINA', 'UĞURCAN', 'VİSCA', 'CHAM', 'NWAKAEME', 'BANZA', 'OKAY'],
      stadiums: [
        { id: 'tribun', label: 'Tribün', src: 'resim/kart_12.jpg.jpeg', bgPos: 'center 65%', maxWidth: '840px', cropTop: false },
        { id: 'saha', label: 'Saha & Tribün', src: 'resim/kart_11.jpg.jpeg', bgPos: 'center 50%', maxWidth: '940px', cropTop: false },
        { id: 'kusbakisi', label: 'Kuş Bakışı', src: 'resim/kart_10.jpg.jpeg', bgPos: 'center 70%', maxWidth: '880px', cropTop: false }
      ],
      kits: [
        {
          id: 'ts-cubuklu',
          name: 'Bordo-Mavi Çubuklu',
          tag: 'İç Saha',
          primary: '#8b0e2e',
          secondary: '#2eb5e5',
          accent: '#ffffff',
          pattern: 'stripes',
          collar: '#2eb5e5',
          cuff: '#2eb5e5',
          shorts: '#8b0e2e',
          shortsStripe: '#2eb5e5',
          socks: '#8b0e2e',
          socksStripe: '#2eb5e5',
          textColor: '#ffffff',
          backPanel: '#8b0e2e',
          backTextColor: '#ffffff',
          shortsNumColor: '#ffffff',
          sponsorColor: '#ffffff',
          frontBannerBg: '#6c0a23'
        },
        {
          id: 'ts-bordo',
          name: 'Bordo Fırtına',
          tag: 'Deplasman',
          primary: '#8b0e2e',
          secondary: '#620920',
          accent: '#38bdf8',
          pattern: 'wave',
          collar: '#38bdf8',
          cuff: '#38bdf8',
          shorts: '#8b0e2e',
          shortsStripe: '#38bdf8',
          socks: '#8b0e2e',
          socksStripe: '#38bdf8',
          textColor: '#ffffff',
          shortsNumColor: '#38bdf8',
          sponsorColor: '#ffffff'
        },
        {
          id: 'ts-mavi',
          name: 'Karadeniz Mavi',
          tag: '3. Forma',
          primary: '#2eb5e5',
          secondary: '#0284c7',
          accent: '#8b0e2e',
          pattern: 'wave',
          collar: '#8b0e2e',
          cuff: '#8b0e2e',
          shorts: '#8b0e2e',
          shortsStripe: '#2eb5e5',
          socks: '#2eb5e5',
          socksStripe: '#8b0e2e',
          textColor: '#ffffff',
          shortsNumColor: '#ffffff',
          sponsorColor: '#ffffff'
        },
        {
          id: 'ts-beyaz',
          name: 'Beyaz Şampiyon',
          tag: 'Özel Seri',
          primary: '#f8fafc',
          secondary: '#8b0e2e',
          accent: '#2eb5e5',
          pattern: 'classic-white',
          collar: '#8b0e2e',
          cuff: '#2eb5e5',
          shorts: '#8b0e2e',
          shortsStripe: '#2eb5e5',
          socks: '#f8fafc',
          socksStripe: '#8b0e2e',
          textColor: '#8b0e2e',
          shortsNumColor: '#ffffff',
          sponsorColor: '#8b0e2e'
        },
        {
          id: 'ts-altin',
          name: 'Altın Fırtına',
          tag: 'Şampiyon',
          primary: '#2c0814',
          secondary: '#4a0d22',
          accent: '#f5c451',
          pattern: 'gold-chevron',
          collar: '#f5c451',
          cuff: '#f5c451',
          shorts: '#2c0814',
          shortsStripe: '#f5c451',
          socks: '#2c0814',
          socksStripe: '#f5c451',
          textColor: '#f5c451',
          shortsNumColor: '#f5c451',
          sponsorColor: '#f5c451'
        },
        {
          id: 'ts-kaleci',
          name: 'Kaleci Neon',
          tag: 'Kaleci',
          primary: '#a3e635',
          secondary: '#65a30d',
          accent: '#1a2e05',
          pattern: 'keeper-geo',
          collar: '#1a2e05',
          cuff: '#1a2e05',
          shorts: '#1a2e05',
          shortsStripe: '#a3e635',
          socks: '#a3e635',
          socksStripe: '#1a2e05',
          textColor: '#1a2e05',
          shortsNumColor: '#a3e635',
          sponsorColor: '#1a2e05'
        }
      ]
    }
  };

  const CHARACTERS = [
    {
      id: 'forvet',
      name: 'Golcü Forvet',
      role: 'Bitirici Santrfor',
      defaultPos: 'ST',
      ovr: 92,
      skin: '#e8b896',
      skinShadow: '#c9926c',
      hairColor: '#1b1613',
      hairStyle: 'fade',
      beard: 'stubble',
      headband: false,
      build: 'normal',
      bootColor: '#e30a17',
      stats: { HIZ: 93, ŞUT: 94, PAS: 82, DRİ: 90, DEF: 46, FİZ: 85 }
    },
    {
      id: 'maestro',
      name: 'Saha Maestrosu',
      role: 'Oyun Kurucu',
      defaultPos: 'CAM',
      ovr: 90,
      skin: '#f0c4a0',
      skinShadow: '#d19d75',
      hairColor: '#3a2518',
      hairStyle: 'slick',
      beard: 'trimmed',
      headband: false,
      build: 'normal',
      bootColor: '#f5c451',
      stats: { HIZ: 84, ŞUT: 87, PAS: 95, DRİ: 93, DEF: 62, FİZ: 76 }
    },
    {
      id: 'kanat',
      name: 'Kanat Fırtınası',
      role: 'Sürat & Çalım',
      defaultPos: 'LW',
      ovr: 89,
      skin: '#9d6642',
      skinShadow: '#7b4c2d',
      hairColor: '#121010',
      hairStyle: 'curly',
      beard: 'none',
      headband: true,
      build: 'agile',
      bootColor: '#38bdf8',
      stats: { HIZ: 96, ŞUT: 84, PAS: 85, DRİ: 94, DEF: 48, FİZ: 74 }
    },
    {
      id: 'stoper',
      name: 'Kaya Stoper',
      role: 'Savunma Lideri',
      defaultPos: 'CB',
      ovr: 88,
      skin: '#dfae88',
      skinShadow: '#be8961',
      hairColor: '#26211e',
      hairStyle: 'buzz',
      beard: 'goatee',
      headband: false,
      build: 'broad',
      bootColor: '#ffffff',
      stats: { HIZ: 79, ŞUT: 64, PAS: 78, DRİ: 72, DEF: 92, FİZ: 94 }
    },
    {
      id: 'yildiz',
      name: 'Genç Yıldız',
      role: 'Akademi Harikası',
      defaultPos: 'RW',
      ovr: 87,
      skin: '#f4ccb0',
      skinShadow: '#d8a684',
      hairColor: '#5a3a1e',
      hairStyle: 'wavy',
      beard: 'none',
      headband: false,
      build: 'agile',
      bootColor: '#22c55e',
      stats: { HIZ: 92, ŞUT: 85, PAS: 84, DRİ: 91, DEF: 51, FİZ: 73 }
    },
    {
      id: 'kaptan',
      name: 'Yıldız Kaptan',
      role: 'Teknik Lider',
      defaultPos: 'ST',
      ovr: 91,
      skin: '#ecc09e',
      skinShadow: '#cd9974',
      hairColor: '#1c1512',
      hairStyle: 'ponytail',
      beard: 'none',
      headband: true,
      build: 'agile',
      bootColor: '#e30a17',
      stats: { HIZ: 91, ŞUT: 92, PAS: 88, DRİ: 93, DEF: 58, FİZ: 80 }
    },
    {
      id: 'kaleci',
      name: 'Kaleci',
      role: 'Kalenin Duvarı',
      defaultPos: 'GK',
      isKeeper: true,
      ovr: 91,
      skin: '#e8b995',
      skinShadow: '#c7906a',
      hairColor: '#241c17',
      hairStyle: 'keeper',
      beard: 'trimmed',
      headband: false,
      build: 'broad',
      bootColor: '#10b981',
      stats: { HIZ: 80, ŞUT: 76, PAS: 85, DRİ: 74, DEF: 93, FİZ: 92 }
    }
  ];

  /* =========================================================
     2. UYGULAMA DURUMU (STATE)
     ========================================================= */
  const MAX_UPGRADE_POINTS = 6;
  const MAX_STAT_LEVEL = 5;

  const CAREER_STORAGE_KEY = 'superArenaCareer';
  const CAREER_STAGES = [
    {
      id: 1,
      shortLabel: '1v1',
      title: 'Kaleciyle Karşı Karşıya (1v1)',
      subMode: 'onevone',
      targetType: 'goals',
      targetCount: 2,
      totalShots: 6,
      weather: 'sunny',
      difficulty: 'easy',
      rewardPts: 1,
      desc: '6 karşı karşıya koşuda en az 2 gol at (Güneşli • Kolay)'
    },
    {
      id: 2,
      shortLabel: 'Frikik',
      title: 'Dinamik Barajlı Frikik Ustalığı',
      subMode: 'freekick',
      targetType: 'goals',
      targetCount: 3,
      totalShots: 6,
      weather: 'night',
      difficulty: 'medium',
      rewardPts: 1,
      desc: '6 dinamik barajlı frikikte en az 3 gol at (Akşam • Orta)'
    },
    {
      id: 3,
      shortLabel: 'Hedef',
      title: 'Yağmurda Köşe Hedef Avı',
      subMode: 'target',
      targetType: 'hits',
      targetCount: 3,
      totalShots: 6,
      weather: 'rain',
      difficulty: 'medium',
      rewardPts: 1,
      desc: '6 atışta en az 3 köşe hedefi vur (Yağmurlu & Rüzgarlı)'
    },
    {
      id: 4,
      shortLabel: 'Penaltı',
      title: 'Kupa Penaltı Baskısı',
      subMode: 'penalty',
      targetType: 'goals',
      targetCount: 3,
      totalShots: 6,
      weather: 'night',
      difficulty: 'medium',
      rewardPts: 1,
      desc: '6 penaltıda en az 3 gol at (Akşam Işıkları • Orta)'
    },
    {
      id: 5,
      shortLabel: 'Kaleci',
      title: 'Karlı Derbi: Panter Sınavı',
      subMode: 'keeper',
      targetType: 'saves',
      targetCount: 3,
      totalShots: 6,
      weather: 'snow',
      difficulty: 'medium',
      rewardPts: 1,
      desc: '6 şutta en az 3 kurtarış yap (Karlı • Refleks Sınavı)'
    },
    {
      id: 6,
      shortLabel: '1v1 Final',
      title: 'Şampiyonluk Finali: 1v1 (90+X)',
      subMode: 'onevone',
      targetType: 'goals',
      targetCount: 4,
      totalShots: 6,
      weather: 'rain',
      difficulty: 'hard',
      rewardPts: 2,
      desc: '6 final koşusunda en az 4 gol at (Yağmurlu • Zor)'
    }
  ];

  // 6 atış üzerinden isabet/gol/kurtarış sayısına göre kademeli kariyer ve gelişim puanı hesaplama
  const CAREER_SCORE_XP_TABLE = [0, 60, 150, 260, 380, 520, 700];

  function evaluateCareerStageScore(stage, achieved) {
    const safeHits = Math.max(0, Math.min(stage.totalShots, Number(achieved) || 0));
    const cleared = safeHits >= stage.targetCount;
    const baseXp = CAREER_SCORE_XP_TABLE[Math.min(CAREER_SCORE_XP_TABLE.length - 1, safeHits)] || safeHits * 90;
    const earnedPoints = baseXp + (cleared ? stage.id * 40 : 0);

    let tierUpgradePts = 0;
    let tierLabel = 'Baraj Altı';
    if (cleared) {
      if (safeHits >= stage.totalShots) {
        tierUpgradePts = 3;
        tierLabel = `Altın ${stage.totalShots}/${stage.totalShots}`;
      } else if (safeHits >= 4) {
        tierUpgradePts = 2;
        tierLabel = 'Gümüş Performans';
      } else {
        tierUpgradePts = 1;
        tierLabel = 'Bronz Geçiş';
      }
    }

    return { safeHits, cleared, earnedPoints, tierUpgradePts, tierLabel };
  }

  function createDefaultCareer() {
    return {
      started: false,
      stageIndex: 0,
      completedStages: [],
      stageBestScores: {},
      stageBestUpgradePts: {},
      careerPoints: 0,
      bonusUpgradePoints: 0,
      stats: {
        matchesPlayed: 0,
        stagesCleared: 0,
        goals: 0,
        targetHits: 0,
        saves: 0
      }
    };
  }

  function loadSavedCareer() {
    try {
      const raw = JSON.parse(localStorage.getItem(CAREER_STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        const validIds = new Set(CAREER_STAGES.map((s) => s.id));
        const completed = Array.isArray(raw.completedStages)
          ? [...new Set(raw.completedStages.map(Number).filter((id) => validIds.has(id)))]
          : [];
        const stageIdx = Math.max(0, Math.min(CAREER_STAGES.length - 1, Number(raw.stageIndex) || 0));
        const stageBestScores = {};
        const stageBestUpgradePts = {};
        if (raw.stageBestScores && typeof raw.stageBestScores === 'object') {
          Object.entries(raw.stageBestScores).forEach(([k, v]) => {
            const id = Number(k);
            if (validIds.has(id)) stageBestScores[id] = Math.max(0, Math.min(6, Number(v) || 0));
          });
        }
        if (raw.stageBestUpgradePts && typeof raw.stageBestUpgradePts === 'object') {
          Object.entries(raw.stageBestUpgradePts).forEach(([k, v]) => {
            const id = Number(k);
            if (validIds.has(id)) stageBestUpgradePts[id] = Math.max(0, Math.min(3, Number(v) || 0));
          });
        }
        const sumTierPts = Object.values(stageBestUpgradePts).reduce((acc, n) => acc + n, 0);
        const bonusPts = Math.max(
          0,
          Math.min(MAX_STAT_LEVEL * 3 - MAX_UPGRADE_POINTS, Math.max(Number(raw.bonusUpgradePoints) || 0, sumTierPts))
        );
        const st = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
        return {
          started: Boolean(raw.started || completed.length > 0 || stageIdx > 0 || (Number(st.matchesPlayed) || 0) > 0),
          stageIndex: stageIdx,
          completedStages: completed,
          stageBestScores,
          stageBestUpgradePts,
          careerPoints: Math.max(0, Number(raw.careerPoints) || 0),
          bonusUpgradePoints: bonusPts,
          stats: {
            matchesPlayed: Math.max(0, Number(st.matchesPlayed) || 0),
            stagesCleared: Math.max(completed.length, Number(st.stagesCleared) || 0),
            goals: Math.max(0, Number(st.goals) || 0),
            targetHits: Math.max(0, Number(st.targetHits) || 0),
            saves: Math.max(0, Number(st.saves) || 0)
          }
        };
      }
    } catch (_) {}
    return createDefaultCareer();
  }

  let career = loadSavedCareer();

  function saveCareer() {
    try {
      localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(career));
    } catch (_) {}
  }

  function getCurrentCareerStage() {
    return CAREER_STAGES[Math.max(0, Math.min(CAREER_STAGES.length - 1, career.stageIndex))] || CAREER_STAGES[0];
  }

  function getMaxUpgradePoints() {
    return Math.min(MAX_STAT_LEVEL * 3, MAX_UPGRADE_POINTS + (career.bonusUpgradePoints || 0));
  }

  function loadSavedUpgrades() {
    try {
      const raw = JSON.parse(localStorage.getItem('superArenaUpgrades') || 'null');
      if (raw && typeof raw === 'object') {
        const power = Math.max(0, Math.min(MAX_STAT_LEVEL, Number(raw.power) || 0));
        const curve = Math.max(0, Math.min(MAX_STAT_LEVEL, Number(raw.curve) || 0));
        const reflex = Math.max(0, Math.min(MAX_STAT_LEVEL, Number(raw.reflex) || 0));
        if (power + curve + reflex <= getMaxUpgradePoints()) {
          return { power, curve, reflex };
        }
      }
    } catch (_) {}
    return { power: 0, curve: 0, reflex: 0 };
  }

  // 14 Renkli Geniş Ekipman Renk Paleti (Krampon, Bileklik/Bant, Kaleci Eldiveni)
  const GEAR_PALETTE = [
    { id: 'black', label: 'Siyah', hex: '#111318', contrast: '#f8fafc', darkText: false },
    { id: 'white', label: 'Beyaz', hex: '#f8fafc', contrast: '#111827', darkText: true },
    { id: 'blue', label: 'Mavi', hex: '#2563eb', contrast: '#ffffff', darkText: false },
    { id: 'green', label: 'Yeşil', hex: '#16a34a', contrast: '#ffffff', darkText: false },
    { id: 'red', label: 'Kırmızı', hex: '#dc2626', contrast: '#ffffff', darkText: false },
    { id: 'orange', label: 'Turuncu', hex: '#f97316', contrast: '#111827', darkText: true },
    { id: 'pink', label: 'Pembe', hex: '#ec4899', contrast: '#ffffff', darkText: false },
    { id: 'purple', label: 'Mor', hex: '#9333ea', contrast: '#ffffff', darkText: false },
    { id: 'turquoise', label: 'Turkuaz', hex: '#06b6d4', contrast: '#083344', darkText: true },
    { id: 'yellow', label: 'Sarı', hex: '#facc15', contrast: '#111827', darkText: true },
    { id: 'burgundy', label: 'Bordo', hex: '#8b0e2e', contrast: '#ffffff', darkText: false },
    { id: 'neon', label: 'Neon Sarı', hex: '#ccff00', contrast: '#111827', darkText: true },
    { id: 'brown', label: 'Kahverengi', hex: '#78350f', contrast: '#fef3c7', darkText: false },
    { id: 'skin', label: 'Ten Rengi', hex: '#e8b896', contrast: '#451a03', darkText: true }
  ];

  const GEAR_PALETTE_MAP = Object.fromEntries(GEAR_PALETTE.map((c) => [c.id, c]));

  function normalizeGearColor(val, fallback) {
    if (GEAR_PALETTE_MAP[val]) return val;
    if (val === 'classic') return 'white';
    if (val === 'team') return fallback;
    return fallback;
  }

  function loadSavedGear() {
    try {
      const raw = JSON.parse(localStorage.getItem('superArenaGear') || 'null');
      if (raw && typeof raw === 'object') {
        return {
          boot: normalizeGearColor(raw.boot, 'red'),
          bandType: ['none', 'wrist', 'headband', 'both'].includes(raw.bandType) ? raw.bandType : 'wrist',
          bandColor: normalizeGearColor(raw.bandColor, 'white'),
          glove: normalizeGearColor(raw.glove, 'white')
        };
      }
    } catch (_) {}
    return { boot: 'red', bandType: 'wrist', bandColor: 'white', glove: 'white' };
  }

  function isKeeperCharacter(char) {
    return !!(char && (char.isKeeper || char.id === 'kaleci'));
  }

  function getTeamKeeperKit(team) {
    const t = team || TEAMS.bjk;
    return t.kits.find((k) => k.tag === 'Kaleci' || k.pattern === 'keeper-geo') || t.kits[5] || t.kits[0];
  }

  function loadSavedCharacterId() {
    try {
      const saved = localStorage.getItem('superArenaCharId');
      if (saved && CHARACTERS.some((c) => c.id === saved)) {
        return saved;
      }
    } catch (_) {}
    return 'forvet';
  }

  function saveCharacterId(charId = state.charId) {
    try {
      localStorage.setItem('superArenaCharId', String(charId));
    } catch (_) {}
  }

  const initialCharId = loadSavedCharacterId();
  const initialCharObj = CHARACTERS.find((c) => c.id === initialCharId) || CHARACTERS[0];
  const initialTeamObj = TEAMS.bjk;
  const initialKitId = isKeeperCharacter(initialCharObj)
    ? getTeamKeeperKit(initialTeamObj).id
    : initialTeamObj.kits[0].id;

  const state = {
    teamId: 'bjk',
    stadiumIndex: 0,
    view: 'front', // 'front' | 'back' | 'card'
    charId: initialCharObj.id,
    kitId: initialKitId,
    lastFieldKitId: initialTeamObj.kits[0].id,
    name: 'KARTAL',
    number: 10,
    position: initialCharObj.defaultPos || 'ST',
    captain: false,
    soundEnabled: true,
    weather: 'night', // 'sunny' | 'night' | 'rain' | 'snow'
    difficulty: 'medium', // 'easy' | 'medium' | 'hard'
    selectedSetupMode: 'freekick',
    activeGearTab: 'boot', // 'boot' | 'band' | 'glove'
    upgrades: loadSavedUpgrades(),
    gear: loadSavedGear(),
    activeBgLayer: 'a'
  };

  /* =========================================================
     3. SES MOTORU (DIŞ DOSYASIZ WEB AUDIO API SENTEZLEYİCİ)
     ========================================================= */
  let audioCtx = null;
  let cachedNoiseBuffer = null;

  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getNoiseBuffer(ctx) {
    if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
      return cachedNoiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 2.0);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Yumuşatılmış pembe-benzeri stadyum gürültüsü
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.4));
    }
    cachedNoiseBuffer = buffer;
    return buffer;
  }

  function playTone(freq, duration = 0.08, type = 'sine', gainVal = 0.08, endFreq = null, delaySec = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
      }
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(gainVal, start + Math.min(0.012, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch (_) {}
  }

  function playFilteredNoise({
    duration = 0.2,
    delaySec = 0,
    filterType = 'bandpass',
    startFreq = 800,
    endFreq = 400,
    q = 1.2,
    peakGain = 0.16,
    attackSec = 0.015
  }) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + delaySec;
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.Q.setValueAtTime(q, start);
      filter.frequency.setValueAtTime(startFreq, start);
      if (endFreq && endFreq !== startFreq) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
      }

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peakGain, start + Math.min(attackSec, duration * 0.4));
      gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(start);
      src.stop(start + duration + 0.03);
    } catch (_) {}
  }

  function playClick() {
    playTone(540, 0.055, 'triangle', 0.05, 760);
  }

  function playTeamSwitch() {
    playTone(420, 0.09, 'triangle', 0.07, 660);
  }

  // 1. Şut vuruşu: kısa ve tok deri top vuruş sesi
  function playKick() {
    playTone(165, 0.145, 'sine', 0.34, 42);
    playTone(255, 0.068, 'triangle', 0.17, 78);
    playFilteredNoise({
      duration: 0.052,
      filterType: 'bandpass',
      startFreq: 1050,
      endFreq: 420,
      q: 1.3,
      peakGain: 0.22,
      attackSec: 0.005
    });
  }

  function stopSpeech() {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  function speakGoalShout() {
    if (!state.soundEnabled) return;
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      const utter = new SpeechSynthesisUtterance('Gooool!');
      utter.lang = 'tr-TR';
      utter.rate = 0.94;
      utter.pitch = 1.18;
      utter.volume = 0.95;

      const voices = synth.getVoices ? synth.getVoices() : [];
      const trVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
      if (trVoice) utter.voice = trVoice;

      utter.onerror = () => {};
      synth.speak(utter);
    } catch (_) {
      // speechSynthesis desteklenmez veya hata verirse sessizce Web Audio tezahüratına devam edilir
    }
  }

  // 2. Gol: coşkulu tribün tezahürat uğultusu + zafer akoru & fanfar + Türkçe "Gooool!" sesli tepki
  function playGoalFanfare(options = {}) {
    const speakGoal = options.speakGoal !== false;

    // Tribün uğultusu & coşku kabarması
    playFilteredNoise({
      duration: 1.85,
      filterType: 'bandpass',
      startFreq: 500,
      endFreq: 1260,
      q: 0.78,
      peakGain: 0.28,
      attackSec: 0.14
    });
    playFilteredNoise({
      duration: 1.45,
      delaySec: 0.16,
      filterType: 'lowpass',
      startFreq: 1050,
      endFreq: 560,
      q: 0.7,
      peakGain: 0.18,
      attackSec: 0.18
    });

    // Stadyum zafer akoru (C Major dolgun akor)
    [261.63, 329.63, 392.0, 523.25].forEach((freq) => {
      playTone(freq, 0.85, 'triangle', 0.075, freq * 1.004, 0.03);
    });

    // Yükselen coşkulu fanfar melodisi
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      playTone(f, 0.3, 'triangle', 0.11, f * 1.005, idx * 0.085);
    });

    if (speakGoal) {
      speakGoalShout();
    }
  }

  // 3. Kaleci kurtarışı: eldiven/blok çarpma sesi
  function playSaveSound() {
    playFilteredNoise({
      duration: 0.075,
      filterType: 'bandpass',
      startFreq: 760,
      endFreq: 280,
      q: 1.7,
      peakGain: 0.28,
      attackSec: 0.006
    });
    playTone(195, 0.12, 'sine', 0.24, 68);
    playTone(320, 0.06, 'triangle', 0.1, 145, 0.03);
  }

  // Baraj çarpma sesi
  function playWallThud() {
    playTone(118, 0.16, 'triangle', 0.26, 48);
    playFilteredNoise({
      duration: 0.065,
      filterType: 'lowpass',
      startFreq: 520,
      endFreq: 180,
      q: 1.0,
      peakGain: 0.2,
      attackSec: 0.005
    });
  }

  // 4. Direğe çarpma: tok ve metalik direk sekme sesi
  function playPostClang() {
    playTone(210, 0.24, 'sine', 0.26, 118);
    playTone(620, 0.36, 'triangle', 0.14, 595);
    playTone(1165, 0.28, 'sine', 0.1, 1120, 0.008);
    playTone(1790, 0.19, 'sine', 0.06, 1730, 0.012);
    playFilteredNoise({
      duration: 0.036,
      filterType: 'highpass',
      startFreq: 1400,
      endFreq: 900,
      q: 1.2,
      peakGain: 0.16,
      attackSec: 0.003
    });
  }

  // 5. Kaçan şut / tribün tepkisi: kısa ıslık + hayal kırıklığı uğultusu
  function playCrowdGroan() {
    // Tribün uğultusu ("Ooooh!")
    playFilteredNoise({
      duration: 0.78,
      filterType: 'bandpass',
      startFreq: 420,
      endFreq: 210,
      q: 1.9,
      peakGain: 0.18,
      attackSec: 0.07
    });
    playTone(215, 0.55, 'sawtooth', 0.036, 128);
    playTone(178, 0.52, 'triangle', 0.05, 108, 0.06);
    // Kısa stadyum ıslığı
    playTone(2420, 0.24, 'sine', 0.042, 1960, 0.05);
    playTone(2580, 0.2, 'sine', 0.032, 2240, 0.14);
  }

  // Hedef Modu isabet çanı (parlak bullseye tınısı)
  function playTargetHitChime() {
    playTone(880, 0.14, 'triangle', 0.14, 1320, 0);
    playTone(1320, 0.22, 'sine', 0.13, 1760, 0.06);
  }

  // 90+X Son Dakika gerilim kalp atışı sesi
  function playClutchCue() {
    playTone(92, 0.14, 'sine', 0.22, 54, 0);
    playTone(104, 0.16, 'sine', 0.24, 58, 0.22);
    playTone(440, 0.22, 'triangle', 0.045, 523.25, 0.24);
  }

  // 90+X Son Dakika başarı coşku vurgusu
  function playClutchVictoryBoost() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
      playTone(freq, 0.36, 'triangle', 0.095, freq * 1.01, 0.06 + idx * 0.06);
    });
  }

  // Süreli Mod bitiş düdüğü (3 kısa-uzun hakem düdüğü)
  function playFinalWhistle() {
    playTone(2680, 0.14, 'sine', 0.11, 2560, 0);
    playTone(2720, 0.14, 'sine', 0.11, 2600, 0.19);
    playTone(2760, 0.44, 'sine', 0.13, 2500, 0.4);
  }

  /* =========================================================
     4. YARDIMCI FONKSİYONLAR
     ========================================================= */
  function getTeam() {
    return TEAMS[state.teamId] || TEAMS.bjk;
  }

  function getCurrentStadium() {
    const team = getTeam();
    return team.stadiums[state.stadiumIndex] || team.stadiums[0];
  }

  function getChar() {
    return CHARACTERS.find((c) => c.id === state.charId) || CHARACTERS[0];
  }

  function getKit() {
    const team = getTeam();
    return team.kits.find((k) => k.id === state.kitId) || team.kits[0];
  }

  function getGearVisuals(team = getTeam()) {
    const g = state.gear;
    const bootCol = GEAR_PALETTE_MAP[g.boot] || GEAR_PALETTE_MAP.red;
    const bandCol = GEAR_PALETTE_MAP[g.bandColor] || GEAR_PALETTE_MAP.white;
    const gloveCol = GEAR_PALETTE_MAP[g.glove] || GEAR_PALETTE_MAP.white;
    return {
      boot: { fill: bootCol.hex, sole: bootCol.contrast, label: bootCol.label },
      bandType: g.bandType,
      bandColor: bandCol.hex,
      bandLabel: bandCol.label,
      hasWrist: g.bandType === 'wrist' || g.bandType === 'both',
      hasHeadband: g.bandType === 'headband' || g.bandType === 'both',
      glove: {
        fill: gloveCol.hex,
        stroke: gloveCol.id === 'black' ? '#94a3b8' : gloveCol.darkText ? '#1e293b' : '#0f172a',
        detail: gloveCol.darkText ? 'rgba(15, 23, 42, 0.28)' : 'rgba(255, 255, 255, 0.34)',
        cuff: team.accent,
        label: gloveCol.label
      }
    };
  }

  function formatPlayerName(raw) {
    const cleaned = (raw || '')
      .replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ0-9 .\-]/g, '')
      .trim()
      .slice(0, 14);
    return cleaned ? cleaned.toLocaleUpperCase('tr-TR') : getTeam().defaultPlayerName;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================
     5. KULÜP ARMALARI & SVG FORMA / KARAKTER MOTORU
     ========================================================= */
  function buildBrandCrestSVG(teamId) {
    if (teamId === 'fb') {
      return `
        <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 3L58 13V37C58 54 46.8 66.4 32 73C17.2 66.4 6 54 6 37V13L32 3Z" fill="#0B2559" stroke="#FACC15" stroke-width="3"/>
          <path d="M14 17H23V54C17.5 48.5 14 42.2 14 35V17Z" fill="#FACC15"/>
          <path d="M27.5 15H36.5V62L32 65L27.5 62V15Z" fill="#FACC15"/>
          <path d="M41 17H50V35C50 42.2 46.5 48.5 41 54V17Z" fill="#FACC15"/>
          <circle cx="32" cy="37" r="11" fill="#FFFFFF" stroke="#0B2559" stroke-width="2.5"/>
          <text x="32" y="41.5" text-anchor="middle" fill="#0B2559" font-family="Oswald, sans-serif" font-size="13" font-weight="700">FB</text>
        </svg>
      `;
    }
    if (teamId === 'gs') {
      return `
        <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 3L58 13V37C58 54 46.8 66.4 32 73C17.2 66.4 6 54 6 37V13L32 3Z" fill="#A90432" stroke="#FDB912" stroke-width="3"/>
          <path d="M32 5L55 14V37C55 52 45 63.5 32 69.5V5Z" fill="#FDB912"/>
          <circle cx="32" cy="37" r="14" fill="#111318" stroke="#FDB912" stroke-width="2"/>
          <text x="32" y="42" text-anchor="middle" fill="#FDB912" font-family="Oswald, sans-serif" font-size="14" font-weight="700">GS</text>
        </svg>
      `;
    }
    if (teamId === 'ts') {
      return `
        <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 3L58 13V37C58 54 46.8 66.4 32 73C17.2 66.4 6 54 6 37V13L32 3Z" fill="#8B0E2E" stroke="#38BDF8" stroke-width="3"/>
          <path d="M32 5L55 14V37C55 52 45 63.5 32 69.5V5Z" fill="#2EB5E5"/>
          <circle cx="32" cy="37" r="13" fill="#8B0E2E" stroke="#FFFFFF" stroke-width="2"/>
          <text x="32" y="42" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="14" font-weight="700">TS</text>
        </svg>
      `;
    }
    // BJK
    return `
      <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 3L58 12V36C58 53.5 46.8 66.2 32 73C17.2 66.2 6 53.5 6 36V12L32 3Z" fill="#0B0C0E" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M12 16H22V56C15.5 50 12 43.2 12 35.5V16Z" fill="#FFFFFF"/>
        <path d="M42 16H52V35.5C52 43.2 48.5 50 42 56V16Z" fill="#FFFFFF"/>
        <path d="M25 14H39V63.5L32 67L25 63.5V14Z" fill="#E30A17"/>
        <circle cx="32" cy="34" r="6.2" fill="#FFFFFF"/>
        <circle cx="34" cy="34" r="4.8" fill="#E30A17"/>
        <text x="32" y="22.5" text-anchor="middle" fill="#FFFFFF" font-family="Oswald, sans-serif" font-size="8.5" font-weight="700">1903</text>
      </svg>
    `;
  }

  function buildCrestSVG(x, y, scale = 1, teamId = state.teamId) {
    if (teamId === 'fb') {
      return `
        <g transform="translate(${x}, ${y}) scale(${scale})">
          <path d="M12 1 L23 5 V14.5 C23 21.5 18.2 26 12 28.5 C5.8 26 1 21.5 1 14.5 V5 Z" fill="#0b2559" stroke="#facc15" stroke-width="1.4"/>
          <rect x="5" y="6" width="3.5" height="16" fill="#facc15"/>
          <rect x="10.2" y="5" width="3.6" height="19" fill="#facc15"/>
          <rect x="15.5" y="6" width="3.5" height="16" fill="#facc15"/>
          <circle cx="12" cy="14" r="4.6" fill="#ffffff" stroke="#0b2559" stroke-width="1"/>
          <text x="12" y="16" text-anchor="middle" fill="#0b2559" font-family="Oswald, sans-serif" font-size="5.6" font-weight="700">FB</text>
        </g>
      `;
    }
    if (teamId === 'gs') {
      return `
        <g transform="translate(${x}, ${y}) scale(${scale})">
          <path d="M12 1 L23 5 V14.5 C23 21.5 18.2 26 12 28.5 C5.8 26 1 21.5 1 14.5 V5 Z" fill="#a90432" stroke="#fdb912" stroke-width="1.4"/>
          <path d="M12 2 L22 5.6 V14.5 C22 20.8 17.8 25 12 27.2 Z" fill="#fdb912"/>
          <circle cx="12" cy="14" r="5" fill="#111318"/>
          <text x="12" y="16.2" text-anchor="middle" fill="#fdb912" font-family="Oswald, sans-serif" font-size="5.8" font-weight="700">GS</text>
        </g>
      `;
    }
    if (teamId === 'ts') {
      return `
        <g transform="translate(${x}, ${y}) scale(${scale})">
          <path d="M12 1 L23 5 V14.5 C23 21.5 18.2 26 12 28.5 C5.8 26 1 21.5 1 14.5 V5 Z" fill="#8b0e2e" stroke="#38bdf8" stroke-width="1.4"/>
          <path d="M12 2 L22 5.6 V14.5 C22 20.8 17.8 25 12 27.2 Z" fill="#2eb5e5"/>
          <circle cx="12" cy="14" r="4.8" fill="#8b0e2e" stroke="#ffffff" stroke-width="0.9"/>
          <text x="12" y="16.2" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="5.8" font-weight="700">TS</text>
        </g>
      `;
    }
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <path d="M12 1 L23 5 V14.5 C23 21.5 18.2 26 12 28.5 C5.8 26 1 21.5 1 14.5 V5 Z" fill="#0b0c0e" stroke="#ffffff" stroke-width="1.3"/>
        <path d="M3.5 6.8 H8 V21.5 C5 19 3.5 16.2 3.5 13.5 Z" fill="#ffffff"/>
        <path d="M16 6.8 H20.5 V13.5 C20.5 16.2 19 19 16 21.5 Z" fill="#ffffff"/>
        <path d="M9.2 6 H14.8 V24.5 L12 26 L9.2 24.5 Z" fill="#e30a17"/>
        <circle cx="12" cy="14" r="2.2" fill="#ffffff"/>
      </g>
    `;
  }

  function buildKitPatternSVG(kit, uid, isBack) {
    if (kit.pattern === 'stripes') {
      return `
        <g clip-path="url(#${uid}-torso-clip)">
          <rect x="65" y="102" width="170" height="165" fill="${kit.primary}" />
          <rect x="76" y="102" width="18" height="165" fill="${kit.secondary}" />
          <rect x="112" y="102" width="18" height="165" fill="${kit.secondary}" />
          <rect x="148" y="102" width="18" height="165" fill="${kit.secondary}" />
          <rect x="184" y="102" width="18" height="165" fill="${kit.secondary}" />
          <rect x="220" y="102" width="18" height="165" fill="${kit.secondary}" />
          ${isBack && kit.backPanel ? `<rect x="104" y="120" width="92" height="118" rx="10" fill="${kit.backPanel}" opacity="0.96"/>` : ''}
        </g>
      `;
    }
    if (kit.pattern === 'halves') {
      // İkonik Parçalı Forma (Galatasaray Sarı-Kırmızı Parçalı)
      return `
        <g clip-path="url(#${uid}-torso-clip)">
          <rect x="65" y="102" width="85" height="165" fill="${kit.primary}" />
          <rect x="150" y="102" width="85" height="165" fill="${kit.secondary}" />
          <!-- Zıt renk kollar -->
          <rect x="65" y="102" width="38" height="70" fill="${kit.secondary}" />
          <rect x="197" y="102" width="38" height="70" fill="${kit.primary}" />
          ${isBack && kit.backPanel ? `<rect x="104" y="120" width="92" height="118" rx="10" fill="${kit.backPanel}" opacity="0.95"/>` : ''}
        </g>
      `;
    }
    if (kit.pattern === 'classic-white') {
      return `
        <g clip-path="url(#${uid}-torso-clip)">
          <rect x="65" y="102" width="170" height="165" fill="${kit.primary}" />
          <path d="M96 102 L112 260 L96 260 Z" fill="#e2e8f0" opacity="0.55"/>
          <path d="M204 102 L188 260 L204 260 Z" fill="#e2e8f0" opacity="0.55"/>
          <rect x="97" y="162" width="6" height="92" fill="${kit.secondary}"/>
          <rect x="197" y="162" width="6" height="92" fill="${kit.secondary}"/>
          <rect x="103" y="176" width="2.8" height="78" fill="${kit.accent}"/>
          <rect x="194.2" y="176" width="2.8" height="78" fill="${kit.accent}"/>
        </g>
      `;
    }
    if (kit.pattern === 'stealth-dark') {
      return `
        <g clip-path="url(#${uid}-torso-clip)">
          <rect x="65" y="102" width="170" height="165" fill="${kit.primary}" />
          <path d="M90 128 L150 164 L210 128 L210 140 L150 176 L90 140 Z" fill="#ffffff" opacity="0.08"/>
          <path d="M90 156 L150 192 L210 156 L210 168 L150 204 L90 168 Z" fill="#ffffff" opacity="0.05"/>
          <rect x="97" y="165" width="5" height="90" fill="${kit.accent}" opacity="0.88"/>
          <rect x="198" y="165" width="5" height="90" fill="${kit.accent}" opacity="0.88"/>
        </g>
      `;
    }
    if (kit.pattern === 'wave') {
      return `
        <g clip-path="url(#${uid}-torso-clip)">
          <rect x="65" y="102" width="170" height="165" fill="${kit.primary}" />
          <path d="M70 190 Q150 150 230 195 L230 265 L70 265 Z" fill="${kit.secondary}" opacity="0.62"/>
          <rect x="97" y="165" width="5" height="90" fill="${kit.accent}" opacity="0.85"/>
          <rect x="198" y="165" width="5" height="90" fill="${kit.accent}" opacity="0.85"/>
        </g>
      `;
    }
    if (kit.pattern === 'gold-chevron') {
      return `
        <g clip-path="url(#${uid}-torso-clip)">
          <rect x="65" y="102" width="170" height="165" fill="${kit.primary}" />
          <polygon points="88,136 150,174 212,136 212,148 150,186 88,148" fill="${kit.accent}" opacity="0.22"/>
          <polygon points="88,158 150,196 212,158 212,165 150,203 88,165" fill="${kit.accent}" opacity="0.14"/>
          <rect x="97" y="164" width="4.5" height="90" fill="${kit.accent}"/>
          <rect x="198.5" y="164" width="4.5" height="90" fill="${kit.accent}"/>
        </g>
      `;
    }
    // keeper-geo
    return `
      <g clip-path="url(#${uid}-torso-clip)">
        <rect x="65" y="102" width="170" height="165" fill="${kit.primary}" />
        <polygon points="95,115 150,155 110,205 85,170" fill="${kit.secondary}" opacity="0.4"/>
        <polygon points="205,115 150,155 190,205 215,170" fill="${kit.secondary}" opacity="0.4"/>
        <polygon points="150,155 190,215 110,215" fill="#ffffff" opacity="0.18"/>
      </g>
    `;
  }

  function buildHeadFrontSVG(char) {
    let hair = '';
    if (char.hairStyle === 'fade') {
      hair = `
        <path d="M119 52 C119 25, 181 25, 181 52 C178 39, 169 34, 150 34 C131 34, 122 39, 119 52 Z" fill="${char.hairColor}"/>
        <path d="M123 41 C132 24, 170 22, 179 41 C170 33, 134 32, 123 41 Z" fill="${char.hairColor}"/>
      `;
    } else if (char.hairStyle === 'slick') {
      hair = `
        <path d="M117 55 C115 24, 182 22, 183 54 C177 39, 165 36, 146 37 C131 38, 123 43, 117 55 Z" fill="${char.hairColor}"/>
        <path d="M124 34 C142 22, 169 24, 180 39 C165 31, 140 31, 124 34 Z" fill="#ffffff" opacity="0.12"/>
      `;
    } else if (char.hairStyle === 'curly') {
      hair = `
        <g fill="${char.hairColor}">
          <circle cx="126" cy="36" r="10"/>
          <circle cx="138" cy="30" r="11"/>
          <circle cx="152" cy="28" r="11"/>
          <circle cx="165" cy="31" r="10.5"/>
          <circle cx="176" cy="39" r="9.5"/>
          <circle cx="121" cy="46" r="8"/>
          <circle cx="180" cy="48" r="7.5"/>
        </g>
      `;
    } else if (char.hairStyle === 'buzz') {
      hair = `
        <path d="M121 52 C121 29, 179 29, 179 52 C174 41, 165 38, 150 38 C135 38, 126 41, 121 52 Z" fill="${char.hairColor}" opacity="0.92"/>
      `;
    } else if (char.hairStyle === 'wavy') {
      hair = `
        <path d="M117 56 C115 26, 185 25, 183 55 C177 42, 167 36, 152 38 C139 40, 130 37, 117 56 Z" fill="${char.hairColor}"/>
        <path d="M125 38 Q138 20 155 28 Q170 22 180 40" fill="${char.hairColor}"/>
      `;
    } else if (char.hairStyle === 'ponytail') {
      hair = `
        <path d="M174 44 C194 46, 198 68, 190 88 C184 78, 183 62, 174 56 Z" fill="${char.hairColor}"/>
        <path d="M117 56 C116 25, 184 25, 183 56 C176 41, 165 36, 150 36 C135 36, 124 41, 117 56 Z" fill="${char.hairColor}"/>
      `;
    } else if (char.hairStyle === 'keeper') {
      hair = `
        <path d="M118 54 C116 24, 184 24, 182 54 C176 40, 167 35, 150 35 C133 35, 124 40, 118 54 Z" fill="${char.hairColor}"/>
        <path d="M126 36 C136 21, 166 20, 177 36 C165 29, 138 29, 126 36 Z" fill="${char.hairColor}"/>
        <path d="M132 32 Q150 25 168 32" stroke="#ffffff" stroke-opacity="0.16" stroke-width="2" fill="none" stroke-linecap="round"/>
      `;
    }

    let beard = '';
    if (char.beard === 'stubble') {
      beard = `<path d="M124 68 C126 91, 174 91, 176 68 C172 82, 128 82, 124 68 Z" fill="${char.hairColor}" opacity="0.22"/>`;
    } else if (char.beard === 'trimmed') {
      beard = `<path d="M124 66 C125 94, 175 94, 176 66 C171 80, 162 85, 150 85 C138 85, 129 80, 124 66 Z" fill="${char.hairColor}" opacity="0.82"/>`;
    } else if (char.beard === 'goatee') {
      beard = `<path d="M138 76 C140 92, 160 92, 162 76 C158 84, 142 84, 138 76 Z" fill="${char.hairColor}" opacity="0.86"/>`;
    }

    const gearVis = getGearVisuals();
    const showHeadband = gearVis.hasHeadband;
    const headband = showHeadband
      ? `<path d="M119 46 Q150 39 181 46 L181 52 Q150 45 119 52 Z" fill="${gearVis.bandColor}" stroke="#111318" stroke-width="1"/>`
      : '';

    return `
      <path d="M136 86 H164 V112 H136 Z" fill="${char.skinShadow}"/>
      <path d="M139 86 H161 V108 H139 Z" fill="${char.skin}"/>
      <ellipse cx="119" cy="63" rx="6" ry="9" fill="${char.skinShadow}"/>
      <ellipse cx="181" cy="63" rx="6" ry="9" fill="${char.skinShadow}"/>
      <rect x="121" y="34" width="58" height="58" rx="26" fill="${char.skin}"/>
      <path d="M124 72 C128 91, 172 91, 176 72 C170 86, 130 86, 124 72 Z" fill="${char.skinShadow}" opacity="0.35"/>
      ${beard}
      ${hair}
      ${headband}
      <path d="M131 55 Q138 52 145 55" stroke="${char.hairColor}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M155 55 Q162 52 169 55" stroke="${char.hairColor}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <ellipse cx="138" cy="61" rx="3.4" ry="2.8" fill="#111318"/>
      <ellipse cx="162" cy="61" rx="3.4" ry="2.8" fill="#111318"/>
      <circle cx="139" cy="60" r="1" fill="#ffffff"/>
      <circle cx="163" cy="60" r="1" fill="#ffffff"/>
      <path d="M150 61 L148 71 L153 71" stroke="${char.skinShadow}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M141 78 Q150 83 159 78" stroke="#7c2d12" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    `;
  }

  function buildHeadBackSVG(char) {
    let extraBackHair = '';
    if (char.hairStyle === 'ponytail') {
      extraBackHair = `
        <circle cx="150" cy="60" r="6" fill="${getTeam().accent}"/>
        <path d="M144 62 C138 82, 142 106, 150 116 C158 106, 162 82, 156 62 Z" fill="${char.hairColor}"/>
      `;
    } else if (char.hairStyle === 'curly') {
      extraBackHair = `
        <g fill="${char.hairColor}">
          <circle cx="126" cy="44" r="11"/>
          <circle cx="138" cy="34" r="12"/>
          <circle cx="152" cy="32" r="12"/>
          <circle cx="166" cy="35" r="11.5"/>
          <circle cx="176" cy="45" r="10.5"/>
          <circle cx="134" cy="54" r="11"/>
          <circle cx="150" cy="52" r="12"/>
          <circle cx="166" cy="54" r="11"/>
        </g>
      `;
    }

    const gearVis = getGearVisuals();
    const headband = gearVis.hasHeadband
      ? `<path d="M120 48 Q150 53 180 48 L180 54 Q150 59 120 54 Z" fill="${gearVis.bandColor}" stroke="#111318" stroke-width="1"/>`
      : '';

    return `
      <path d="M135 84 H165 V112 H135 Z" fill="${char.skinShadow}"/>
      <ellipse cx="119" cy="63" rx="6" ry="9" fill="${char.skinShadow}"/>
      <ellipse cx="181" cy="63" rx="6" ry="9" fill="${char.skinShadow}"/>
      <rect x="121" y="34" width="58" height="58" rx="26" fill="${char.skin}"/>
      <path d="M120 68 C120 26, 180 26, 180 68 C174 82, 164 85, 150 85 C136 85, 126 82, 120 68 Z" fill="${char.hairColor}"/>
      ${headband}
      ${extraBackHair}
    `;
  }

  function renderPlayerSVG(char, kit, opts = {}) {
    const team = getTeam();
    const view = opts.view || 'front';
    const uid = opts.uid || 'main';
    const name = formatPlayerName(opts.name ?? state.name);
    const num = String(opts.number ?? state.number);
    const captain = opts.captain ?? state.captain;
    const includeBall = opts.includeBall ?? true;
    const isBack = view === 'back';
    const isMissPose = opts.pose === 'miss';

    const shoulderScale = char.build === 'broad' ? 1.05 : char.build === 'agile' ? 0.96 : 1;
    const torsoPath = 'M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z';

    const backTextColor = kit.backTextColor || kit.textColor;
    const nameFontSize = name.length > 11 ? 10.5 : name.length > 8 ? 12.5 : 15;
    const numFontSize = num.length > 1 ? 50 : 56;
    const chestFontSize = team.chestName.length > 9 ? 11.8 : 13.8;

    const gearVis = getGearVisuals(team);
    const isKeeperChar = isKeeperCharacter(char);
    const isKeeperKit = kit.tag === 'Kaleci' || kit.pattern === 'keeper-geo';
    const useKeeperSleeves = isKeeperChar || isKeeperKit;
    const inLockerGlovePreview = !fk.active && state.activeGearTab === 'glove' && uid === 'stage-main';
    const showKeeperGloves =
      opts.showKeeperGloves !== undefined
        ? opts.showKeeperGloves
        : isKeeperChar || isKeeperKit || state.position === 'GK' || inLockerGlovePreview;

    const captainArmband = captain
      ? `
        <g transform="translate(${isBack ? '194' : '82'}, 148) rotate(${isBack ? '-24' : '24'})">
          <rect x="0" y="0" width="24" height="11" rx="2.5" fill="#f5c451" stroke="#111318" stroke-width="1"/>
          <text x="12" y="8.5" text-anchor="middle" fill="#111318" font-family="Oswald, sans-serif" font-size="8.5" font-weight="700">C</text>
        </g>
      `
      : '';

    const frontBanner = kit.frontBannerBg
      ? `<rect x="106" y="165" width="88" height="39" rx="5" fill="${kit.frontBannerBg}" opacity="0.92"/>`
      : '';

    const frontChestDetails = !isBack
      ? `
        ${buildCrestSVG(166, 127, 0.92, team.id)}
        <path d="M114 139 L123 132 L134 139 L123 136 Z" fill="${kit.sponsorColor}" opacity="0.9"/>
        ${frontBanner}
        <text x="150" y="182" text-anchor="middle" fill="${kit.sponsorColor}" font-family="'Oswald', 'Arial Narrow', Impact, sans-serif" font-size="${chestFontSize}" font-weight="700" letter-spacing="0.9">${escapeXml(team.chestName)}</text>
        <rect x="122" y="188" width="56" height="2" rx="1" fill="${kit.accent}" opacity="0.9"/>
        <text x="150" y="199" text-anchor="middle" fill="${kit.sponsorColor}" font-family="'Outfit', Arial, sans-serif" font-size="6.2" font-weight="700" letter-spacing="1.4" opacity="0.86">${escapeXml(team.arenaTag)}</text>
      `
      : `
        <text x="150" y="144" text-anchor="middle" fill="${backTextColor}" font-family="'Oswald', 'Arial Narrow', sans-serif" font-size="${nameFontSize}" font-weight="700" letter-spacing="1.4">${escapeXml(name)}</text>
        <text x="150" y="206" text-anchor="middle" fill="${backTextColor}" font-family="'Oswald', 'Arial Narrow', sans-serif" font-size="${numFontSize}" font-weight="700" letter-spacing="-1">${escapeXml(num)}</text>
        <text x="150" y="232" text-anchor="middle" fill="${backTextColor}" font-family="'Oswald', 'Arial Narrow', sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.8" opacity="0.78">${escapeXml(team.fullName)}</text>
      `;

    const ballSVG = includeBall
      ? `
        <g transform="translate(216, 405)">
          <ellipse cx="22" cy="43" rx="20" ry="6" fill="rgba(0,0,0,0.45)"/>
          <circle cx="22" cy="22" r="21" fill="#f8fafc" stroke="#111318" stroke-width="1.6"/>
          <polygon points="22,12 31,18 28,28 16,28 13,18" fill="#111318"/>
          <polygon points="22,1 28,7 16,7" fill="#111318"/>
          <polygon points="41,16 35,20 38,28 43,24" fill="#111318"/>
          <polygon points="3,16 9,20 6,28 1,24" fill="#111318"/>
          <polygon points="11,39 16,33 10,32" fill="#111318"/>
          <polygon points="33,39 28,33 34,32" fill="#111318"/>
        </g>
      `
      : '';

    return `
      <svg viewBox="0 0 300 465" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(team.name)} - ${escapeXml(char.name)} - ${escapeXml(kit.name)}">
        <defs>
          <clipPath id="${uid}-torso-clip">
            <path d="${torsoPath}" />
          </clipPath>
          <linearGradient id="${uid}-shade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.22"/>
            <stop offset="22%" stop-color="#ffffff" stop-opacity="0.06"/>
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0.0"/>
            <stop offset="82%" stop-color="#000000" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.28"/>
          </linearGradient>
        </defs>

        <g id="${uid}-legs">
          <rect x="108" y="302" width="28" height="44" rx="10" fill="${char.skin}"/>
          <rect x="164" y="302" width="28" height="44" rx="10" fill="${char.skin}"/>
          <rect x="108" y="302" width="8" height="44" rx="4" fill="${char.skinShadow}" opacity="0.45"/>
          <rect x="184" y="302" width="8" height="44" rx="4" fill="${char.skinShadow}" opacity="0.45"/>

          <rect x="108" y="342" width="28" height="72" rx="8" fill="${kit.socks}" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
          <rect x="164" y="342" width="28" height="72" rx="8" fill="${kit.socks}" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
          <rect x="108" y="352" width="28" height="7" fill="${kit.socksStripe}"/>
          <rect x="164" y="352" width="28" height="7" fill="${kit.socksStripe}"/>
          <rect x="108" y="363" width="28" height="3" fill="${kit.accent}"/>
          <rect x="164" y="363" width="28" height="3" fill="${kit.accent}"/>

          <path d="M104 410 H137 C140 410 142 426 135 430 H96 C90 430 92 414 104 410 Z" fill="${gearVis.boot.fill}" stroke="#0b0c0e" stroke-width="2"/>
          <path d="M163 410 H196 C208 414 210 430 204 430 H165 C158 426 160 410 163 410 Z" fill="${gearVis.boot.fill}" stroke="#0b0c0e" stroke-width="2"/>
          <line x1="98" y1="427" x2="136" y2="427" stroke="${gearVis.boot.sole}" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="164" y1="427" x2="202" y2="427" stroke="${gearVis.boot.sole}" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <g id="${uid}-shorts">
          <path d="M100 248 H200 L205 316 L156 318 L150 286 L144 318 L95 316 Z" fill="${kit.shorts}" stroke="rgba(0,0,0,0.3)" stroke-width="1.5"/>
          <rect x="100" y="252" width="5" height="62" fill="${kit.shortsStripe}" opacity="0.88"/>
          <rect x="195" y="252" width="5" height="62" fill="${kit.shortsStripe}" opacity="0.88"/>
          ${!isBack ? `<text x="122" y="302" text-anchor="middle" fill="${kit.shortsNumColor}" font-family="'Oswald', sans-serif" font-size="22" font-weight="700">${escapeXml(num)}</text>` : ''}
        </g>

        <g id="${uid}-arms">
          ${isMissPose
            ? `
              <!-- Ellerini başına götürme (kaçırdım tepkisi) -->
              <path d="M96 142 L68 102 L116 54" fill="none" stroke="${useKeeperSleeves ? kit.primary : char.skin}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M204 142 L232 102 L184 54" fill="none" stroke="${useKeeperSleeves ? kit.primary : char.skin}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
              ${showKeeperGloves
                ? `
                  <circle cx="118" cy="52" r="11.5" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2"/>
                  <circle cx="182" cy="52" r="11.5" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2"/>
                `
                : `
                  <circle cx="118" cy="52" r="9.5" fill="${char.skin}" stroke="${char.skinShadow}" stroke-width="1.4"/>
                  <circle cx="182" cy="52" r="9.5" fill="${char.skin}" stroke="${char.skinShadow}" stroke-width="1.4"/>
                `
              }
            `
            : `
              ${useKeeperSleeves
                ? `
                  <!-- Uzun Kaleci Forması Kolları & Dirsek Paneli -->
                  <path d="M80 148 L63 213 C62 219 77 224 81 217 L101 158 Z" fill="${kit.primary}" stroke="rgba(0,0,0,0.28)" stroke-width="1.5"/>
                  <path d="M220 148 L237 213 C238 219 223 224 219 217 L199 158 Z" fill="${kit.primary}" stroke="rgba(0,0,0,0.28)" stroke-width="1.5"/>
                  <path d="M74 170 L92 175 L87 195 L69 190 Z" fill="${kit.secondary}" opacity="0.62"/>
                  <path d="M226 170 L208 175 L213 195 L231 190 Z" fill="${kit.secondary}" opacity="0.62"/>
                  <rect x="63" y="206" width="17" height="6" rx="2" transform="rotate(15 71.5 209)" fill="${kit.cuff}"/>
                  <rect x="220" y="206" width="17" height="6" rx="2" transform="rotate(-15 228.5 209)" fill="${kit.cuff}"/>
                `
                : `
                  <path d="M84 152 L66 218 C64 226 76 232 82 223 L100 160 Z" fill="${char.skin}"/>
                  <path d="M216 152 L234 218 C236 226 224 232 218 223 L200 160 Z" fill="${char.skin}"/>
                `
              }
              ${gearVis.hasWrist && !showKeeperGloves ? `
                <rect x="65" y="204" width="16" height="8" rx="2.5" transform="rotate(15 73 208)" fill="${gearVis.bandColor}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>
                <rect x="219" y="204" width="16" height="8" rx="2.5" transform="rotate(-15 227 208)" fill="${gearVis.bandColor}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>
              ` : ''}
              ${showKeeperGloves ? `
                <!-- Sol Kaleci Eldiveni (Seçilen 14 Renkten Biri) -->
                <g transform="translate(70, 227) rotate(14)">
                  <rect x="-10" y="-17" width="20" height="7" rx="2.5" fill="${gearVis.glove.cuff}" stroke="#0f172a" stroke-width="1.2"/>
                  <path d="M-12 -11 H12 C14 -11 15 -5 14 4 C13 13 9 17 0 17 C-9 17 -13 13 -14 4 C-15 -5 -14 -11 -12 -11 Z" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2.1"/>
                  <ellipse cx="13.5" cy="-1" rx="4.2" ry="7" transform="rotate(-18 13.5 -1)" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
                  <line x1="-6" y1="-2" x2="-6" y2="12" stroke="${gearVis.glove.detail}" stroke-width="1.6" stroke-linecap="round"/>
                  <line x1="0" y1="-3" x2="0" y2="13" stroke="${gearVis.glove.detail}" stroke-width="1.6" stroke-linecap="round"/>
                  <line x1="6" y1="-2" x2="6" y2="12" stroke="${gearVis.glove.detail}" stroke-width="1.6" stroke-linecap="round"/>
                </g>
                <!-- Sağ Kaleci Eldiveni -->
                <g transform="translate(230, 227) rotate(-14)">
                  <rect x="-10" y="-17" width="20" height="7" rx="2.5" fill="${gearVis.glove.cuff}" stroke="#0f172a" stroke-width="1.2"/>
                  <path d="M-12 -11 H12 C14 -11 15 -5 14 4 C13 13 9 17 0 17 C-9 17 -13 13 -14 4 C-15 -5 -14 -11 -12 -11 Z" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2.1"/>
                  <ellipse cx="-13.5" cy="-1" rx="4.2" ry="7" transform="rotate(18 -13.5 -1)" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
                  <line x1="-6" y1="-2" x2="-6" y2="12" stroke="${gearVis.glove.detail}" stroke-width="1.6" stroke-linecap="round"/>
                  <line x1="0" y1="-3" x2="0" y2="13" stroke="${gearVis.glove.detail}" stroke-width="1.6" stroke-linecap="round"/>
                  <line x1="6" y1="-2" x2="6" y2="12" stroke="${gearVis.glove.detail}" stroke-width="1.6" stroke-linecap="round"/>
                </g>
              ` : ''}
            `
          }
        </g>

        <g transform="translate(150, 175) scale(${shoulderScale}, 1) translate(-150, -175)">
          <path d="${torsoPath}" fill="${kit.primary}" stroke="rgba(0,0,0,0.28)" stroke-width="1.8"/>
          ${buildKitPatternSVG(kit, uid, isBack)}
          <path d="M72 152 L95 166 L99 159 L76 145 Z" fill="${kit.cuff}"/>
          <path d="M228 152 L205 166 L201 159 L224 145 Z" fill="${kit.cuff}"/>
          ${!isBack
            ? `<path d="M126 103 L150 124 L174 103 L167 101 L150 116 L133 101 Z" fill="${kit.collar}"/>`
            : `<path d="M126 103 Q150 114 174 103 L170 98 Q150 107 130 98 Z" fill="${kit.collar}"/>`
          }
          <path d="${torsoPath}" fill="url(#${uid}-shade)" pointer-events="none"/>
          ${frontChestDetails}
          ${captainArmband}
        </g>

        <g id="${uid}-head">
          ${isBack ? buildHeadBackSVG(char) : buildHeadFrontSVG(char)}
        </g>

        ${ballSVG}
      </svg>
    `;
  }

  function renderMiniJerseyBack(kit, name, number) {
    const uid = `mini-${kit.id}`;
    const displayName = formatPlayerName(name);
    const backTextColor = kit.backTextColor || kit.textColor;
    const nameSize = displayName.length > 11 ? 10 : displayName.length > 8 ? 12 : 14;

    return `
      <svg viewBox="62 96 176 164" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="${uid}-torso-clip">
            <path d="M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z" />
          </clipPath>
        </defs>
        <path d="M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z" fill="${kit.primary}" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
        ${buildKitPatternSVG(kit, uid, true)}
        <path d="M126 103 Q150 114 174 103 L170 99 Q150 107 130 99 Z" fill="${kit.collar}"/>
        <text x="150" y="146" text-anchor="middle" fill="${backTextColor}" font-family="'Oswald', 'Arial Narrow', sans-serif" font-size="${nameSize}" font-weight="700" letter-spacing="1.2">${escapeXml(displayName)}</text>
        <text x="150" y="210" text-anchor="middle" fill="${backTextColor}" font-family="'Oswald', 'Arial Narrow', sans-serif" font-size="56" font-weight="700">${escapeXml(number)}</text>
      </svg>
    `;
  }

  function renderKitThumbSVG(kit, teamId) {
    const uid = `thumb-${kit.id}`;
    return `
      <svg viewBox="62 96 176 164" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="${uid}-torso-clip">
            <path d="M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z" />
          </clipPath>
        </defs>
        <path d="M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z" fill="${kit.primary}" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        ${buildKitPatternSVG(kit, uid, false)}
        <path d="M126 103 L150 124 L174 103 L167 101 L150 116 L133 101 Z" fill="${kit.collar}"/>
        ${buildCrestSVG(166, 128, 0.9, teamId)}
      </svg>
    `;
  }

  function renderCharBustSVG(char, kit, uid, teamId = state.teamId) {
    const team = TEAMS[teamId] || getTeam();
    const gearVis = getGearVisuals(team);
    const showBustGloves = isKeeperCharacter(char) || kit.tag === 'Kaleci';
    return `
      <svg viewBox="82 22 136 155" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="${uid}-torso-clip">
            <path d="M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z" />
          </clipPath>
        </defs>
        <path d="M102 108 L128 103 L150 112 L172 103 L198 108 L228 152 L205 166 L198 150 L201 252 L99 252 L102 150 L95 166 L72 152 Z" fill="${kit.primary}"/>
        ${buildKitPatternSVG(kit, uid, false)}
        <path d="M126 103 L150 124 L174 103 L167 101 L150 116 L133 101 Z" fill="${kit.collar}"/>
        ${buildCrestSVG(166, 128, 0.85, teamId)}
        ${buildHeadFrontSVG(char)}
        ${showBustGloves ? `
          <g transform="translate(96, 152) rotate(-14)">
            <rect x="-8" y="8" width="16" height="6" rx="2" fill="${gearVis.glove.cuff}" stroke="#0f172a" stroke-width="1"/>
            <rect x="-10" y="-12" width="20" height="22" rx="7" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2"/>
            <line x1="-4" y1="-8" x2="-4" y2="5" stroke="${gearVis.glove.detail}" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="2" y1="-8" x2="2" y2="5" stroke="${gearVis.glove.detail}" stroke-width="1.5" stroke-linecap="round"/>
          </g>
          <g transform="translate(204, 152) rotate(14)">
            <rect x="-8" y="8" width="16" height="6" rx="2" fill="${gearVis.glove.cuff}" stroke="#0f172a" stroke-width="1"/>
            <rect x="-10" y="-12" width="20" height="22" rx="7" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2"/>
            <line x1="-2" y1="-8" x2="-2" y2="5" stroke="${gearVis.glove.detail}" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="4" y1="-8" x2="4" y2="5" stroke="${gearVis.glove.detail}" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        ` : ''}
      </svg>
    `;
  }

  /* =========================================================
     6. DOM REFERANSLARI
     ========================================================= */
  const el = {
    bgA: document.getElementById('stadium-bg-a'),
    bgB: document.getElementById('stadium-bg-b'),
    previewStage: document.querySelector('.preview-stage'),
    particles: document.getElementById('stadium-particles'),
    brandCrest: document.getElementById('brand-crest'),
    brandSub: document.getElementById('brand-sub'),
    teamPills: document.getElementById('team-pills'),
    cameraPills: document.getElementById('camera-pills'),
    btnSound: document.getElementById('btn-sound'),
    soundIcon: document.getElementById('sound-icon'),
    soundLabel: document.getElementById('sound-label'),
    btnMatchSound: document.getElementById('btn-match-sound'),
    matchSoundIcon: document.getElementById('match-sound-icon'),
    matchSoundText: document.getElementById('match-sound-text'),
    btnRandom: document.getElementById('btn-random'),
    btnPlayMatch: document.getElementById('btn-play-match'),
    btnPlayMatchText: document.getElementById('btn-play-match-text'),
    studioScreen: document.getElementById('studio-screen'),
    lockerRoomScene: document.getElementById('locker-room-scene'),
    viewTabs: document.querySelectorAll('.view-tab'),
    previewOvrPill: document.getElementById('preview-ovr-pill'),
    previewPosPill: document.getElementById('preview-pos-pill'),
    playerShowcase: document.getElementById('player-showcase'),
    playerSvgWrap: document.getElementById('player-svg-wrap'),
    miniBackPreview: document.getElementById('mini-back-preview'),
    miniBackSvg: document.getElementById('mini-back-svg'),
    cardShowcase: document.getElementById('card-showcase'),
    futCard: document.getElementById('fut-card'),
    cardOvr: document.getElementById('card-ovr'),
    cardPos: document.getElementById('card-pos'),
    cardClubMini: document.getElementById('card-club-mini'),
    cardPortrait: document.getElementById('card-portrait'),
    cardNum: document.getElementById('card-num'),
    cardName: document.getElementById('card-name'),
    cardStatsGrid: document.getElementById('card-stats-grid'),
    cardKitTag: document.getElementById('card-kit-tag'),
    plateNumber: document.getElementById('plate-number'),
    plateName: document.getElementById('plate-name'),
    plateCaptain: document.getElementById('plate-captain'),
    plateSub: document.getElementById('plate-sub'),
    btnFlip: document.getElementById('btn-flip'),
    btnDownload: document.getElementById('btn-download'),
    inputName: document.getElementById('input-name'),
    inputNumber: document.getElementById('input-number'),
    quickNumbers: document.getElementById('quick-numbers'),
    posSelector: document.getElementById('pos-selector'),
    toggleCaptain: document.getElementById('toggle-captain'),
    characterGrid: document.getElementById('character-grid'),
    kitGrid: document.getElementById('kit-grid'),
    selectedCharLabel: document.getElementById('selected-char-label'),
    selectedKitLabel: document.getElementById('selected-kit-label'),
    exportCanvas: document.getElementById('export-canvas'),
    // Saha modları (Frikik & Penaltı) elemanları
    matchModal: document.getElementById('match-modal'),
    btnCloseMatch: document.getElementById('btn-close-match'),
    sbClub: document.getElementById('sb-club'),
    matchPlayerLabel: document.getElementById('match-player-label'),
    matchScoreLabel: document.getElementById('match-score-label'),
    matchGoals: document.getElementById('match-goals'),
    matchScoreTotal: document.getElementById('match-score-total'),
    matchScoreMax: document.getElementById('match-score-max'),
    matchShotLabel: document.getElementById('match-shot-label'),
    matchShotNum: document.getElementById('match-shot-num'),
    matchTotalWrap: document.getElementById('match-total-wrap'),
    matchTotal: document.getElementById('match-total'),
    matchBest: document.getElementById('match-best'),
    arenaModeSwitcher: document.getElementById('arena-mode-switcher'),
    matchDots: document.getElementById('match-dots'),
    pitchArena: document.getElementById('pitch-arena'),
    arenaBg: document.getElementById('arena-bg'),
    weatherPills: document.getElementById('weather-pills'),
    difficultyPills: document.getElementById('difficulty-pills'),
    timedDurationGroup: document.getElementById('timed-duration-group'),
    timedDurationPills: document.getElementById('timed-duration-pills'),
    timedSubmodeGroup: document.getElementById('timed-submode-group'),
    timedSubmodePills: document.getElementById('timed-submode-pills'),
    versusSubmodeGroup: document.getElementById('versus-submode-group'),
    versusSubmodePills: document.getElementById('versus-submode-pills'),
    versusP2TeamGroup: document.getElementById('versus-p2-team-group'),
    versusP2TeamPills: document.getElementById('versus-p2-team-pills'),
    versusP2NameGroup: document.getElementById('versus-p2-name-group'),
    versusP2Name: document.getElementById('versus-p2-name'),
    versusHud: document.getElementById('versus-hud'),
    vsP1Card: document.getElementById('vs-p1-card'),
    vsP2Card: document.getElementById('vs-p2-card'),
    vsP1Team: document.getElementById('vs-p1-team'),
    vsP2Team: document.getElementById('vs-p2-team'),
    vsP1Name: document.getElementById('vs-p1-name'),
    vsP2Name: document.getElementById('vs-p2-name'),
    vsP1Rem: document.getElementById('vs-p1-rem'),
    vsP2Rem: document.getElementById('vs-p2-rem'),
    vsP1Dots: document.getElementById('vs-p1-dots'),
    vsP2Dots: document.getElementById('vs-p2-dots'),
    vsP1Score: document.getElementById('vs-p1-score'),
    vsP2Score: document.getElementById('vs-p2-score'),
    vsTurnPill: document.getElementById('vs-turn-pill'),
    vsRoundSub: document.getElementById('vs-round-sub'),
    weatherFxCanvas: document.getElementById('weather-fx-canvas'),
    fkDistanceBadge: document.getElementById('fk-distance-badge'),
    clutchBadge: document.getElementById('clutch-badge'),
    timedClockBadge: document.getElementById('timed-clock-badge'),
    timedClockText: document.getElementById('timed-clock-text'),
    shotPowerHud: document.getElementById('shot-power-hud'),
    shotPowerZoneTag: document.getElementById('shot-power-zone-tag'),
    shotPowerPct: document.getElementById('shot-power-pct'),
    shotPowerFill: document.getElementById('shot-power-fill'),
    shotPowerMarker: document.getElementById('shot-power-marker'),
    postCallout: document.getElementById('post-callout'),
    goalFrame: document.getElementById('goal-frame'),
    goalTargetsLayer: document.getElementById('goal-targets-layer'),
    aimCrosshair: document.getElementById('aim-crosshair'),
    goalkeeper: document.getElementById('goalkeeper'),
    defensiveWall: document.getElementById('defensive-wall'),
    fkFxCanvas: document.getElementById('fk-fx-canvas'),
    fkBall: document.getElementById('fk-ball'),
    shooterAvatar: document.getElementById('shooter-avatar'),
    stadiumCrowdStrip: document.getElementById('stadium-crowd-strip'),
    crowdBubblesLayer: document.getElementById('crowd-bubbles-layer'),
    shotBanner: document.getElementById('shot-banner'),
    goalCelebrationBanner: document.getElementById('goal-celebration-banner'),
    gcbClubBadge: document.getElementById('gcb-club-badge'),
    gcbScorer: document.getElementById('gcb-scorer'),
    gcbTitle: document.getElementById('gcb-title'),
    gcbSub: document.getElementById('gcb-sub'),
    matchSummary: document.getElementById('match-summary'),
    summaryNewRecord: document.getElementById('summary-new-record'),
    summaryPlayerPortrait: document.getElementById('summary-player-portrait'),
    summaryPlayerNumname: document.getElementById('summary-player-numname'),
    summaryPlayerKit: document.getElementById('summary-player-kit'),
    summaryPlayerClub: document.getElementById('summary-player-club'),
    summaryBadge: document.getElementById('summary-badge'),
    summaryTitle: document.getElementById('summary-title'),
    summaryDesc: document.getElementById('summary-desc'),
    summaryScore: document.getElementById('summary-score'),
    summaryStatsRow: document.getElementById('summary-stats-row'),
    summaryClutchNote: document.getElementById('summary-clutch-note'),
    btnRetryMatch: document.getElementById('btn-retry-match'),
    btnBackStudio: document.getElementById('btn-back-studio'),
    fkControls: document.getElementById('fk-controls'),
    fkDir: document.getElementById('fk-dir'),
    fkDirVal: document.getElementById('fk-dir-val'),
    fkHeight: document.getElementById('fk-height'),
    fkHeightVal: document.getElementById('fk-height-val'),
    fkCurve: document.getElementById('fk-curve'),
    fkCurveVal: document.getElementById('fk-curve-val'),
    fkCurvePresets: document.getElementById('fk-curve-presets'),
    fkPower: document.getElementById('fk-power'),
    fkPowerVal: document.getElementById('fk-power-val'),
    btnFkShoot: document.getElementById('btn-fk-shoot'),
    penControls: document.getElementById('pen-controls'),
    penHint: document.getElementById('pen-hint'),
    penPowerIndicator: document.getElementById('pen-power-indicator'),
    // Kaleci Modu elemanları
    keeperPovLayer: document.getElementById('keeper-pov-layer'),
    keeperAiStriker: document.getElementById('keeper-ai-striker'),
    keeperTimingPill: document.getElementById('keeper-timing-pill'),
    keeperPovGoal: document.getElementById('keeper-pov-goal'),
    keeperZonesGrid: document.getElementById('keeper-zones-grid'),
    keeperUserAvatar: document.getElementById('keeper-user-avatar'),
    keeperControls: document.getElementById('keeper-controls'),
    keeperHint: document.getElementById('keeper-hint'),
    keeperDiveBtns: document.getElementById('keeper-dive-btns'),
    keeperScoreChip: document.getElementById('keeper-score-chip'),
    // Soyunma Odası Ekipman Özelleştirme elemanları (3 Sekme & 14 Renk Paleti)
    selectedGearLabel: document.getElementById('selected-gear-label'),
    gearTabs: document.getElementById('gear-tabs'),
    gearBandTypeRow: document.getElementById('gear-band-type-row'),
    gearBandTypePills: document.getElementById('gear-band-type-pills'),
    gearPaletteTitle: document.getElementById('gear-palette-title'),
    gearChipDot: document.getElementById('gear-chip-dot'),
    gearChipName: document.getElementById('gear-chip-name'),
    gearPaletteGrid: document.getElementById('gear-palette-grid'),
    // Soyunma Odası & Maç Hazırlık elemanları
    lockerTeamName: document.getElementById('locker-team-name'),
    btnPanelContinue: document.getElementById('btn-panel-continue'),
    upgradePointsPill: document.getElementById('upgrade-points-pill'),
    btnUpgradeReset: document.getElementById('btn-upgrade-reset'),
    upgradeList: document.getElementById('upgrade-list'),
    upgValPower: document.getElementById('upg-val-power'),
    upgValCurve: document.getElementById('upg-val-curve'),
    upgValReflex: document.getElementById('upg-val-reflex'),
    upgBarPower: document.getElementById('upg-bar-power'),
    upgBarCurve: document.getElementById('upg-bar-curve'),
    upgBarReflex: document.getElementById('upg-bar-reflex'),
    matchSetupScreen: document.getElementById('match-setup-screen'),
    setupTeamEyebrow: document.getElementById('setup-team-eyebrow'),
    setupPlayerPortrait: document.getElementById('setup-player-portrait'),
    setupPlayerNumname: document.getElementById('setup-player-numname'),
    setupPlayerKit: document.getElementById('setup-player-kit'),
    setupPlayerClub: document.getElementById('setup-player-club'),
    setupUpgradesSummary: document.getElementById('setup-upgrades-summary'),
    setupModeGrid: document.getElementById('setup-mode-grid'),
    setupTimerRow: document.getElementById('setup-timer-row'),
    setupTimerPills: document.getElementById('setup-timer-pills'),
    setupSubmodePills: document.getElementById('setup-submode-pills'),
    setupVersusRow: document.getElementById('setup-versus-row'),
    setupVersusSubmodePills: document.getElementById('setup-versus-submode-pills'),
    setupP2TeamPills: document.getElementById('setup-p2-team-pills'),
    setupP2Name: document.getElementById('setup-p2-name'),
    setupCareerRow: document.getElementById('setup-career-row'),
    setupCareerStage: document.getElementById('setup-career-stage'),
    setupCareerDesc: document.getElementById('setup-career-desc'),
    setupCareerChips: document.getElementById('setup-career-chips'),
    setupCareerStats: document.getElementById('setup-career-stats'),
    btnCareerContinue: document.getElementById('btn-career-continue'),
    btnCareerReset: document.getElementById('btn-career-reset'),
    careerEnvGroup: document.getElementById('career-env-group'),
    careerEnvMission: document.getElementById('career-env-mission'),
    btnArenaCareerReset: document.getElementById('btn-arena-career-reset'),
    careerWasdHint: document.getElementById('career-wasd-hint'),
    onevoneTimingPill: document.getElementById('onevone-timing-pill'),
    windIndicator: document.getElementById('wind-indicator'),
    windPill: document.getElementById('wind-pill'),
    windArrow: document.getElementById('wind-arrow'),
    windText: document.getElementById('wind-text'),
    setupDiffPills: document.getElementById('setup-diff-pills'),
    setupWeatherPills: document.getElementById('setup-weather-pills'),
    btnSetupBackLocker: document.getElementById('btn-setup-back-locker'),
    btnSetupBackFooter: document.getElementById('btn-setup-back-footer'),
    btnSetupStartMatch: document.getElementById('btn-setup-start-match')
  };

  /* =========================================================
     7. TAKIM, TEMA, GERÇEK SOYUNMA ODASI SVG & STADYUM ARKA PLANI
     ========================================================= */
  const LOCKER_THEMES = {
    bjk: {
      wallTop: '#161a24',
      wallBot: '#0c0f15',
      cabinet: '#1c202a',
      cabinetDark: '#101319',
      cabinetInner: '#131720',
      wood: '#2b241f',
      led: '#ffffff',
      ledGlow: 'rgba(255, 255, 255, 0.55)',
      accent: '#e30a17',
      benchTop: '#1b1f29',
      benchTrim: '#ffffff',
      floorTop: '#151922',
      floorBot: '#0a0c11'
    },
    fb: {
      wallTop: '#0b2254',
      wallBot: '#061333',
      cabinet: '#0f2b69',
      cabinetDark: '#07173d',
      cabinetInner: '#091d4a',
      wood: '#182b52',
      led: '#facc15',
      ledGlow: 'rgba(250, 204, 21, 0.6)',
      accent: '#facc15',
      benchTop: '#0a1f4f',
      benchTrim: '#facc15',
      floorTop: '#09183b',
      floorBot: '#040c21'
    },
    gs: {
      wallTop: '#4c071b',
      wallBot: '#24030c',
      cabinet: '#680a25',
      cabinetDark: '#360412',
      cabinetInner: '#460618',
      wood: '#45121c',
      led: '#fdb912',
      ledGlow: 'rgba(253, 185, 18, 0.6)',
      accent: '#fdb912',
      benchTop: '#4b071a',
      benchTrim: '#fdb912',
      floorTop: '#2a050f',
      floorBot: '#140207'
    },
    ts: {
      wallTop: '#4a091c',
      wallBot: '#22040d',
      cabinet: '#650e28',
      cabinetDark: '#350514',
      cabinetInner: '#44081a',
      wood: '#3e1220',
      led: '#38bdf8',
      ledGlow: 'rgba(56, 189, 248, 0.6)',
      accent: '#38bdf8',
      benchTop: '#49091d',
      benchTrim: '#38bdf8',
      floorTop: '#240814',
      floorBot: '#100309'
    }
  };

  function renderLockerRoomScene() {
    if (!el.lockerRoomScene) return;
    const team = getTeam();
    const lt = LOCKER_THEMES[team.id] || LOCKER_THEMES.bjk;
    const gearVis = getGearVisuals(team);
    const spareKit = team.kits[1] || team.kits[0];
    const cleanName = formatPlayerName(state.name);
    const numStr = String(state.number);
    const nameSize = cleanName.length > 10 ? 18 : 22;

    el.lockerRoomScene.innerHTML = `
      <svg viewBox="0 0 800 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lk-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${lt.wallTop}"/>
            <stop offset="100%" stop-color="${lt.wallBot}"/>
          </linearGradient>
          <linearGradient id="lk-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${lt.floorTop}"/>
            <stop offset="100%" stop-color="${lt.floorBot}"/>
          </linearGradient>
          <radialGradient id="lk-led-cone" cx="50%" cy="0%" r="75%">
            <stop offset="0%" stop-color="${lt.led}" stop-opacity="0.32"/>
            <stop offset="52%" stop-color="${lt.led}" stop-opacity="0.09"/>
            <stop offset="100%" stop-color="${lt.led}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="lk-bay-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${lt.led}" stop-opacity="0.3"/>
            <stop offset="45%" stop-color="${lt.led}" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.35"/>
          </linearGradient>
          <filter id="lk-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <!-- Duvar ve Tavan Paneli -->
        <rect x="0" y="0" width="800" height="635" fill="url(#lk-wall)"/>
        <rect x="0" y="0" width="800" height="72" fill="#07090e" opacity="0.72"/>
        <!-- Tavan LED Aydınlatma Şeritleri -->
        <rect x="75" y="18" width="650" height="10" rx="5" fill="#0d1118" stroke="rgba(255,255,255,0.14)"/>
        <rect x="92" y="20" width="616" height="6" rx="3" fill="${lt.led}" filter="url(#lk-glow)"/>
        <polygon points="90,26 710,26 785,460 15,460" fill="url(#lk-led-cone)"/>

        <!-- Zemin (Cilalı Soyunma Odası Zemini & Perspektif Karo Çizgileri) -->
        <rect x="0" y="618" width="800" height="142" fill="url(#lk-floor)"/>
        <line x1="0" y1="620" x2="800" y2="620" stroke="${lt.led}" stroke-opacity="0.35" stroke-width="2"/>
        <line x1="160" y1="620" x2="70" y2="760" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
        <line x1="320" y1="620" x2="285" y2="760" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
        <line x1="480" y1="620" x2="515" y2="760" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
        <line x1="640" y1="620" x2="730" y2="760" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>

        <!-- ================= SOL DOLAP (ASILI YEDEK FORMA & SU MATARASI) ================= -->
        <g id="locker-bay-left">
          <rect x="26" y="112" width="198" height="474" rx="8" fill="${lt.cabinet}" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
          <rect x="38" y="126" width="174" height="444" rx="5" fill="${lt.cabinetInner}"/>
          <rect x="38" y="126" width="174" height="444" rx="5" fill="url(#lk-bay-glow)"/>
          <!-- Dolap İçi LED Şerit -->
          <rect x="46" y="132" width="158" height="4" rx="2" fill="${lt.led}" filter="url(#lk-glow)"/>
          <!-- Üst Raf & Katlı Havlu -->
          <rect x="38" y="205" width="174" height="10" fill="${lt.wood}" stroke="rgba(255,255,255,0.1)"/>
          <rect x="64" y="182" width="66" height="23" rx="4" fill="#f8fafc" opacity="0.9"/>
          <rect x="64" y="191" width="66" height="5" fill="${lt.accent}"/>
          <rect x="142" y="176" width="46" height="29" rx="5" fill="${lt.cabinetDark}" stroke="rgba(255,255,255,0.16)"/>
          <!-- Metal Askı Çubuğu -->
          <rect x="44" y="242" width="162" height="5" rx="2.5" fill="#94a3b8"/>
          <!-- Asılı Yedek Forma -->
          <g transform="translate(56, 245)">
            <path d="M58 2 C58 -6, 70 -6, 70 2 L64 8" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <path d="M36 22 L64 8 L92 22" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <path d="M26 26 L44 18 H84 L102 26 L118 62 L98 72 L92 56 L94 148 H34 L36 56 L30 72 L10 62 Z" fill="${spareKit.primary}" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
            <rect x="36" y="64" width="56" height="10" fill="${spareKit.secondary}" opacity="0.85"/>
            <path d="M46 18 Q64 30 82 18" fill="none" stroke="${spareKit.collar}" stroke-width="5"/>
            <text x="64" y="102" text-anchor="middle" fill="${spareKit.textColor}" font-family="'Oswald', sans-serif" font-size="26" font-weight="700" opacity="0.92">${escapeXml(team.short)}</text>
          </g>
          <!-- Su Matarası (Sol Bank Üstü) -->
          <g transform="translate(56, 488)">
            <rect x="8" y="14" width="24" height="52" rx="7" fill="${lt.accent}" stroke="#ffffff" stroke-width="1.5"/>
            <rect x="8" y="32" width="24" height="14" fill="#ffffff" opacity="0.85"/>
            <rect x="13" y="6" width="14" height="10" rx="3" fill="#1e293b"/>
            <rect x="17" y="1" width="6" height="6" rx="2" fill="#e2e8f0"/>
          </g>
        </g>

        <!-- ================= MERKEZ AÇIK OYUNCU DOLABI (İSİM + NUMARA + ARMA) ================= -->
        <g id="locker-bay-center">
          <rect x="238" y="96" width="324" height="492" rx="10" fill="${lt.cabinet}" stroke="${lt.led}" stroke-opacity="0.55" stroke-width="2.5"/>
          <rect x="252" y="112" width="296" height="460" rx="6" fill="${lt.cabinetInner}"/>
          <rect x="252" y="112" width="296" height="460" rx="6" fill="url(#lk-bay-glow)"/>
          <!-- Dolap İçi Yan & Üst LED Işıklandırma -->
          <rect x="262" y="118" width="276" height="6" rx="3" fill="${lt.led}" filter="url(#lk-glow)"/>
          <rect x="258" y="132" width="4" height="422" rx="2" fill="${lt.led}" opacity="0.72" filter="url(#lk-glow)"/>
          <rect x="538" y="132" width="4" height="422" rx="2" fill="${lt.led}" opacity="0.72" filter="url(#lk-glow)"/>

          <!-- Oyuncu İsim & Numara Plakası (Dolap Üstü) -->
          <rect x="274" y="134" width="252" height="58" rx="8" fill="${lt.cabinetDark}" stroke="${lt.led}" stroke-width="2"/>
          <rect x="274" y="134" width="64" height="58" rx="8" fill="${lt.accent}"/>
          <text x="306" y="173" text-anchor="middle" fill="${team.accentText || '#ffffff'}" font-family="'Oswald', sans-serif" font-size="30" font-weight="700">${escapeXml(numStr)}</text>
          <text x="430" y="169" text-anchor="middle" fill="#ffffff" font-family="'Oswald', sans-serif" font-size="${nameSize}" font-weight="700" letter-spacing="1.6">${escapeXml(cleanName)}</text>
          <text x="430" y="185" text-anchor="middle" fill="${lt.led}" font-family="'Outfit', sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.5">${escapeXml(team.fullName)}</text>

          <!-- Dolap Arka Duvar Ahşap/Metal Çıtalar & Kulüp Arması -->
          <line x1="290" y1="208" x2="290" y2="554" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
          <line x1="345" y1="208" x2="345" y2="554" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
          <line x1="400" y1="208" x2="400" y2="554" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
          <line x1="455" y1="208" x2="455" y2="554" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
          <line x1="510" y1="208" x2="510" y2="554" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
          <rect x="262" y="210" width="276" height="9" fill="${lt.wood}" stroke="rgba(255,255,255,0.12)"/>
          <!-- Üst Rafta Kulüp Arması (Büyük Silik Amblem) -->
          <g transform="translate(366, 250) scale(2.8)" opacity="0.22">
            ${buildCrestSVG(0, 0, 1, team.id)}
          </g>
        </g>

        <!-- ================= SAĞ DOLAP (KRAMPONLAR, ELDİVEN & ANTRENMAN EKİPMANI) ================= -->
        <g id="locker-bay-right">
          <rect x="576" y="112" width="198" height="474" rx="8" fill="${lt.cabinet}" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
          <rect x="588" y="126" width="174" height="444" rx="5" fill="${lt.cabinetInner}"/>
          <rect x="588" y="126" width="174" height="444" rx="5" fill="url(#lk-bay-glow)"/>
          <!-- Dolap İçi LED Şerit -->
          <rect x="596" y="132" width="158" height="4" rx="2" fill="${lt.led}" filter="url(#lk-glow)"/>
          <!-- Üst Raf & Maç Topu -->
          <rect x="588" y="205" width="174" height="10" fill="${lt.wood}" stroke="rgba(255,255,255,0.1)"/>
          <g transform="translate(650, 152)">
            <circle cx="26" cy="26" r="24" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
            <polygon points="26,15 36,22 32,34 20,34 16,22" fill="#0f172a"/>
            <polygon points="26,2 32,9 20,9" fill="#0f172a"/>
            <polygon points="48,20 41,24 44,33 49,29" fill="#0f172a"/>
            <polygon points="4,20 11,24 8,33 3,29" fill="#0f172a"/>
          </g>
          <!-- Orta Raf & Seçili Kaleci Eldiveni -->
          <rect x="588" y="346" width="174" height="10" fill="${lt.wood}" stroke="rgba(255,255,255,0.1)"/>
          <rect x="612" y="302" width="24" height="42" rx="9" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2.2"/>
          <rect x="614" y="334" width="20" height="8" rx="3" fill="${gearVis.glove.cuff}"/>
          <rect x="642" y="302" width="24" height="42" rx="9" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2.2"/>
          <rect x="644" y="334" width="20" height="8" rx="3" fill="${gearVis.glove.cuff}"/>
          <rect x="692" y="294" width="44" height="50" rx="6" fill="${lt.cabinetDark}" stroke="rgba(255,255,255,0.2)"/>
          <text x="714" y="324" text-anchor="middle" fill="${lt.led}" font-family="'Oswald', sans-serif" font-size="12" font-weight="700">PRO</text>
          <!-- Alt Raf: Seçili Krampon Çifti -->
          <g transform="translate(604, 496)">
            <!-- Sol Krampon -->
            <path d="M6 34 C10 18, 28 16, 42 22 L66 32 C74 35, 74 46, 64 46 H8 C2 46, 2 39, 6 34 Z" fill="${gearVis.boot.fill}" stroke="#0b0d12" stroke-width="2"/>
            <line x1="12" y1="44" x2="64" y2="44" stroke="${gearVis.boot.sole}" stroke-width="2.5"/>
            <line x1="22" y1="24" x2="36" y2="30" stroke="${gearVis.boot.sole}" stroke-width="2"/>
            <!-- Sağ Krampon -->
            <path d="M84 34 C88 18, 106 16, 120 22 L144 32 C152 35, 152 46, 142 46 H86 C80 46, 80 39, 84 34 Z" fill="${gearVis.boot.fill}" stroke="#0b0d12" stroke-width="2"/>
            <line x1="90" y1="44" x2="142" y2="44" stroke="${gearVis.boot.sole}" stroke-width="2.5"/>
            <line x1="100" y1="24" x2="114" y2="30" stroke="${gearVis.boot.sole}" stroke-width="2"/>
          </g>
        </g>

        <!-- ================= OTURMA BANKI (TAM GENİŞLİK + ALT LED) ================= -->
        <g id="locker-bench">
          <rect x="18" y="556" width="764" height="24" rx="7" fill="${lt.benchTop}" stroke="${lt.benchTrim}" stroke-opacity="0.55" stroke-width="2"/>
          <rect x="18" y="578" width="764" height="16" rx="3" fill="${lt.wood}"/>
          <!-- Bank Ayakları -->
          <rect x="46" y="594" width="16" height="44" fill="#0b0e14"/>
          <rect x="234" y="594" width="16" height="44" fill="#0b0e14"/>
          <rect x="550" y="594" width="16" height="44" fill="#0b0e14"/>
          <rect x="738" y="594" width="16" height="44" fill="#0b0e14"/>
          <!-- Bank Altı Kulüp LED Şeridi -->
          <rect x="64" y="594" width="672" height="4" rx="2" fill="${lt.led}" opacity="0.65" filter="url(#lk-glow)"/>
        </g>
      </svg>
    `;
  }

  function applyTeamTheme() {
    const team = getTeam();
    document.documentElement.style.setProperty('--club-accent', team.accent);
    document.documentElement.style.setProperty('--club-accent-text', team.accentText || '#ffffff');
    document.documentElement.style.setProperty('--club-accent-2', team.accent2);
    document.documentElement.style.setProperty('--club-glow', team.glow);

    // Soyunma odası takım renk teması (Beşiktaş / Fenerbahçe / Galatasaray / Trabzonspor)
    document.body.classList.remove('team-bjk', 'team-fb', 'team-gs', 'team-ts');
    document.body.classList.add(`team-${team.id}`);

    el.brandCrest.innerHTML = buildBrandCrestSVG(team.id);
    el.brandSub.textContent = `${team.name} • ${team.stadiumName}`;
    if (el.lockerTeamName) {
      el.lockerTeamName.textContent = `${team.fullName} • KULÜP SOYUNMA ODASI`;
    }

    el.teamPills.querySelectorAll('.team-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.team === team.id);
    });

    renderLockerRoomScene();

    if (el.matchSetupScreen && !el.matchSetupScreen.classList.contains('hidden')) {
      renderMatchSetupSummary();
    }
  }

  function saveGear() {
    try {
      localStorage.setItem('superArenaGear', JSON.stringify(state.gear));
    } catch (_) {}
  }

  function renderGearUI() {
    const g = state.gear;
    const tab = state.activeGearTab;
    const vis = getGearVisuals();

    el.gearTabs.querySelectorAll('.gear-tab').forEach((btn) => {
      const act = btn.dataset.gearTab === tab;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    const isBandTab = tab === 'band';
    el.gearBandTypeRow.classList.toggle('hidden', !isBandTab);
    el.gearBandTypePills.querySelectorAll('.gear-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.band === g.bandType);
    });

    const activeColorId = tab === 'boot' ? g.boot : tab === 'band' ? g.bandColor : g.glove;
    const activeCol = GEAR_PALETTE_MAP[activeColorId] || GEAR_PALETTE[0];
    const isPaletteDisabled = isBandTab && g.bandType === 'none';

    const titleMap = {
      boot: 'Krampon Rengi (14 Renk)',
      band: isPaletteDisabled ? 'Bant Kapalı (Renk Seçimi Pasif)' : 'Bileklik / Bant Rengi (14 Renk)',
      glove: 'Kaleci Eldiveni Rengi (14 Renk)'
    };
    el.gearPaletteTitle.textContent = titleMap[tab] || titleMap.boot;
    el.gearChipDot.style.background = isPaletteDisabled ? 'transparent' : activeCol.hex;
    el.gearChipName.textContent = isPaletteDisabled ? 'Bant Yok' : activeCol.label;
    el.selectedGearLabel.textContent = `${vis.boot.label} • ${vis.glove.label}`;

    el.gearPaletteGrid.classList.toggle('disabled', isPaletteDisabled);
    el.gearPaletteGrid.innerHTML = GEAR_PALETTE.map((c) => {
      const isAct = !isPaletteDisabled && c.id === activeColorId;
      const checkCol = c.darkText ? '#111827' : '#ffffff';
      return `
        <button
          type="button"
          class="gear-color-box ${isAct ? 'active' : ''}"
          data-color="${c.id}"
          role="radio"
          aria-checked="${isAct}"
          aria-label="${escapeXml(c.label)}"
          title="${escapeXml(c.label)}"
          style="background:${c.hex}; --swatch-check:${checkCol};"
        ></button>
      `;
    }).join('');
  }

  function updateGear(patch) {
    playClick();
    state.gear = { ...state.gear, ...patch };
    saveGear();
    renderGearUI();
    renderCharacterGrid();
    updateLivePreview(false);
    if (fk.active) {
      syncPitchPlayerAndClub();
    }
  }

  /* ----- SOYUNMA ODASI ÖZELLİK GELİŞTİRME & MAÇ HAZIRLIK AKIŞI ----- */
  function getRemainingUpgradePoints() {
    const used = state.upgrades.power + state.upgrades.curve + state.upgrades.reflex;
    return Math.max(0, getMaxUpgradePoints() - used);
  }

  function saveUpgrades() {
    try {
      localStorage.setItem('superArenaUpgrades', JSON.stringify(state.upgrades));
    } catch (_) {}
  }

  function renderUpgradesUI() {
    const rem = getRemainingUpgradePoints();
    const bonusBadge =
      career.bonusUpgradePoints > 0 ? ` <small>(+${career.bonusUpgradePoints} Kariyer)</small>` : '';
    el.upgradePointsPill.innerHTML = `Kalan Puan: <strong>${rem}</strong>${bonusBadge}`;

    const map = [
      { key: 'power', valEl: el.upgValPower, barEl: el.upgBarPower },
      { key: 'curve', valEl: el.upgValCurve, barEl: el.upgBarCurve },
      { key: 'reflex', valEl: el.upgValReflex, barEl: el.upgBarReflex }
    ];

    map.forEach(({ key, valEl, barEl }) => {
      const v = state.upgrades[key];
      valEl.textContent = `+${v}`;
      barEl.style.width = `${(v / MAX_STAT_LEVEL) * 100}%`;

      const row = el.upgradeList.querySelector(`.upgrade-row[data-stat="${key}"]`);
      if (row) {
        const minusBtn = row.querySelector('.upg-btn[data-delta="-1"]');
        const plusBtn = row.querySelector('.upg-btn[data-delta="1"]');
        if (minusBtn) minusBtn.disabled = v <= 0;
        if (plusBtn) plusBtn.disabled = v >= MAX_STAT_LEVEL || rem <= 0;
      }
    });
  }

  function adjustUpgrade(statKey, delta) {
    if (!Object.prototype.hasOwnProperty.call(state.upgrades, statKey)) return;
    const cur = state.upgrades[statKey];
    const rem = getRemainingUpgradePoints();
    if (delta > 0 && (cur >= MAX_STAT_LEVEL || rem <= 0)) return;
    if (delta < 0 && cur <= 0) return;

    playClick();
    state.upgrades[statKey] = cur + delta;
    saveUpgrades();
    renderUpgradesUI();
    updateLivePreview(false);
  }

  function resetUpgrades() {
    playClick();
    state.upgrades = { power: 0, curve: 0, reflex: 0 };
    saveUpgrades();
    renderUpgradesUI();
    updateLivePreview(false);
  }

  function renderCareerSetupUI() {
    if (!el.setupCareerRow) return;
    const stage = getCurrentCareerStage();
    const allDone = career.completedStages.length >= CAREER_STAGES.length;
    if (el.setupCareerStage) {
      el.setupCareerStage.textContent = allDone
        ? `🏆 Kariyer Tamamlandı (${CAREER_STAGES.length}/${CAREER_STAGES.length}) • ${stage.title}`
        : `🏆 Aşama ${stage.id}/${CAREER_STAGES.length}: ${stage.title}`;
    }
    if (el.setupCareerDesc) {
      el.setupCareerDesc.textContent = `Görev: ${stage.desc} • Baraj: ${stage.targetCount}/${stage.totalShots} • Kademeli Ödül: +1 / +2 / +3 Gelişim Puanı`;
    }
    if (el.btnCareerContinue) {
      el.btnCareerContinue.textContent = career.started ? '▶ Kariyere Devam Et' : '▶ Kariyere Başla';
    }
    if (el.setupCareerChips) {
      const maxUnlockedIdx = Math.min(CAREER_STAGES.length - 1, Math.max(career.stageIndex, career.completedStages.length));
      el.setupCareerChips.innerHTML = CAREER_STAGES.map((st, idx) => {
        const done = career.completedStages.includes(st.id);
        const cur = idx === career.stageIndex;
        const unlocked = idx <= maxUnlockedIdx;
        const cls = `${done ? 'done' : cur ? 'current' : ''} ${unlocked ? 'clickable' : ''}`.trim();
        const shortTxt = st.shortLabel || st.title.split(' ')[0];
        const bestScore = career.stageBestScores && career.stageBestScores[st.id];
        const scoreSuffix = done && bestScore !== undefined ? ` (${bestScore}/${st.totalShots})` : '';
        return `<button type="button" class="career-stage-chip ${cls}" data-career-stage="${idx}" ${unlocked ? '' : 'disabled'} title="${escapeXml(st.title)} — ${escapeXml(st.desc)}${escapeXml(scoreSuffix)}">${done ? '✓ ' : ''}${st.id}. ${escapeXml(shortTxt)}</button>`;
      }).join('');
    }
    if (el.setupCareerStats) {
      el.setupCareerStats.innerHTML = `
        <span>⭐ Puan: <strong>${career.careerPoints}</strong></span>
        <span>🏅 Aşama: <strong>${career.completedStages.length}/${CAREER_STAGES.length}</strong></span>
        <span>⚡ Gelişim Ödülü: <strong>+${career.bonusUpgradePoints}</strong></span>
        <span>⚽ ${career.stats.goals} Gol • 🎯 ${career.stats.targetHits} Hedef • 🧤 ${career.stats.saves} Kurtarış</span>
      `;
    }
  }

  function resetCareerProgress(restartMatchIfActive = false) {
    playClick();
    career = createDefaultCareer();
    saveCareer();
    // Kariyer bonus puanları sıfırlandıysa mevcut stat toplamını yeni limite göre güvenli ayarla
    const maxPts = getMaxUpgradePoints();
    let totalUsed = state.upgrades.power + state.upgrades.curve + state.upgrades.reflex;
    if (totalUsed > maxPts) {
      state.upgrades = { power: 0, curve: 0, reflex: 0 };
      saveUpgrades();
    }
    renderUpgradesUI();
    updateLivePreview(false);
    renderCareerSetupUI();
    if (restartMatchIfActive && fk.active && fk.mode === 'career') {
      setArenaMode('career', true);
    }
  }

  function renderMatchSetupSummary() {
    const team = getTeam();
    const char = getChar();
    const kit = getKit();
    const cleanName = formatPlayerName(state.name);

    el.setupTeamEyebrow.textContent = `${team.fullName} • ${team.stadiumName.toLocaleUpperCase('tr-TR')}`;
    el.setupPlayerPortrait.innerHTML = renderCharBustSVG(char, kit, 'setup-bust', team.id);
    el.setupPlayerNumname.textContent = `#${state.number} ${cleanName}`;
    el.setupPlayerKit.textContent = `${char.name} • ${kit.name}`;
    el.setupPlayerClub.textContent = `${team.name} • ${team.stadiumName}`;
    el.setupUpgradesSummary.innerHTML = `
      <span>⚡ Şut Gücü +${state.upgrades.power}</span>
      <span>🌀 Falso +${state.upgrades.curve}</span>
      <span>🧤 Refleks +${state.upgrades.reflex}</span>
    `;

    el.setupModeGrid.querySelectorAll('.setup-mode-card').forEach((btn) => {
      const act = btn.dataset.mode === state.selectedSetupMode;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-checked', String(act));
    });
    if (el.setupTimerRow) {
      el.setupTimerRow.classList.toggle('hidden', state.selectedSetupMode !== 'timed');
    }
    if (el.setupVersusRow) {
      el.setupVersusRow.classList.toggle('hidden', state.selectedSetupMode !== 'versus');
    }
    if (el.setupCareerRow) {
      el.setupCareerRow.classList.toggle('hidden', state.selectedSetupMode !== 'career');
      if (state.selectedSetupMode === 'career') renderCareerSetupUI();
    }
    syncTimedDurationPills();
    syncVersusPills();
    el.setupDiffPills.querySelectorAll('.setup-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.diff === state.difficulty);
    });
    el.setupWeatherPills.querySelectorAll('.setup-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.weather === state.weather);
    });
  }

  function openMatchSetup() {
    playClick();
    fk.active = false;
    fk.shooting = false;
    pen.shooting = false;
    stopAllArenaLoops();
    stopWeatherLoop();

    document.body.classList.remove('in-locker');
    el.studioScreen.classList.add('hidden');
    el.matchModal.classList.add('hidden');
    el.matchSetupScreen.classList.remove('hidden');
    if (el.btnPlayMatchText) el.btnPlayMatchText.textContent = 'Soyunma Odası';

    renderMatchSetupSummary();
  }

  function returnToLockerRoom() {
    playClick();
    fk.active = false;
    fk.shooting = false;
    pen.shooting = false;
    stopAllArenaLoops();
    stopWeatherLoop();

    document.body.classList.add('in-locker');
    el.matchModal.classList.add('hidden');
    el.matchSetupScreen.classList.add('hidden');
    el.studioScreen.classList.remove('hidden');
    if (el.btnPlayMatchText) el.btnPlayMatchText.textContent = 'Maça Çık';
    renderLockerRoomScene();
  }

  function renderCameraPills() {
    const team = getTeam();
    el.cameraPills.innerHTML = team.stadiums
      .map(
        (st, idx) => `
          <button type="button" class="camera-pill ${idx === state.stadiumIndex ? 'active' : ''}" data-idx="${idx}">
            ${escapeXml(st.label)}
          </button>
        `
      )
      .join('');
  }

  function applyStadiumLayerVars(layerEl, cfg) {
    layerEl.style.setProperty('--bg-img', `url('${cfg.src}')`);
    layerEl.style.setProperty('--bg-pos', cfg.bgPos || 'center center');
    layerEl.style.setProperty('--bg-max-w', cfg.maxWidth || '880px');
  }

  function applyArenaAndStageBg(cfg) {
    const imgUrl = `url('${cfg.src}')`;
    const pos = cfg.bgPos || 'center center';
    const maxW = cfg.maxWidth || '880px';

    if (el.previewStage) {
      el.previewStage.style.setProperty('--stage-bg-img', imgUrl);
      el.previewStage.style.setProperty('--stage-bg-pos', pos);
      el.previewStage.style.setProperty('--stage-max-w', cfg.narrow ? maxW : '100%');
      el.previewStage.classList.toggle('narrow-photo', !!cfg.narrow);
    }

    el.arenaBg.style.setProperty('--arena-bg-img', imgUrl);
    el.arenaBg.style.setProperty('--arena-bg-pos', pos);
    el.arenaBg.style.setProperty('--arena-max-w', maxW);
  }

  function setStadiumBackground(stadiumIndex, instant = false) {
    const team = getTeam();
    const safeIdx = Math.max(0, Math.min(stadiumIndex, team.stadiums.length - 1));
    state.stadiumIndex = safeIdx;
    const cfg = team.stadiums[safeIdx];

    if (instant) {
      const current = state.activeBgLayer === 'a' ? el.bgA : el.bgB;
      const other = state.activeBgLayer === 'a' ? el.bgB : el.bgA;
      current.style.transition = 'none';
      applyStadiumLayerVars(current, cfg);
      current.classList.toggle('crop-top', !!cfg.cropTop);
      current.classList.add('active');
      other.classList.remove('active');
      void current.offsetWidth;
      current.style.transition = '';
    } else {
      const incoming = state.activeBgLayer === 'a' ? el.bgB : el.bgA;
      const outgoing = state.activeBgLayer === 'a' ? el.bgA : el.bgB;
      applyStadiumLayerVars(incoming, cfg);
      incoming.classList.toggle('crop-top', !!cfg.cropTop);
      requestAnimationFrame(() => {
        incoming.classList.add('active');
        outgoing.classList.remove('active');
      });
      state.activeBgLayer = state.activeBgLayer === 'a' ? 'b' : 'a';
    }

    // Stüdyo sahnesi ve frikik/penaltı sahası arka planını da net çözünürlükle güncelle
    applyArenaAndStageBg(cfg);

    renderCameraPills();
  }

  function switchTeam(teamId, instant = false) {
    if (!TEAMS[teamId]) return;
    const prevTeam = getTeam();
    const wasDefaultName =
      !state.name.trim() ||
      Object.values(TEAMS).some((t) => t.defaultPlayerName === formatPlayerName(state.name));

    state.teamId = teamId;
    const nextTeam = getTeam();
    state.stadiumIndex = 0;
    state.lastFieldKitId = nextTeam.kits[0].id;
    state.kitId = isKeeperCharacter(getChar())
      ? getTeamKeeperKit(nextTeam).id
      : nextTeam.kits[0].id;

    // Eğer kullanıcı özel bir isim yazmadıysa yeni takımın varsayılan ismine geçir
    if (wasDefaultName && prevTeam.id !== nextTeam.id) {
      state.name = nextTeam.defaultPlayerName;
      el.inputName.value = state.name;
    }

    applyTeamTheme();
    setStadiumBackground(0, instant);
    renderKitGrid();
    renderCharacterGrid();
    updateLivePreview(!instant);
    if (fk.active) {
      syncPitchPlayerAndClub();
    }
  }

  function initParticles() {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${9 + Math.random() * 12}s`;
      p.style.animationDelay = `${-Math.random() * 16}s`;
      p.style.width = p.style.height = `${2 + Math.random() * 3}px`;
      frag.appendChild(p);
    }
    el.particles.appendChild(frag);
  }

  /* =========================================================
     8. KARAKTER & FORMA SEÇİM KARTLARI
     ========================================================= */
  function renderCharacterGrid() {
    const kit = getKit();
    const team = getTeam();
    const keeperKit = getTeamKeeperKit(team);
    const gearVis = getGearVisuals(team);
    el.characterGrid.innerHTML = CHARACTERS.map((c) => {
      const isGk = isKeeperCharacter(c);
      const cardKit = isGk ? keeperKit : kit;
      if (isGk) {
        return `
          <button type="button" class="char-card keeper-card ${c.id === state.charId ? 'active' : ''}" data-char="${c.id}" role="radio" aria-checked="${c.id === state.charId}">
            <span class="char-ovr">${c.ovr}</span>
            <div class="char-avatar">${renderCharBustSVG(c, cardKit, `grid-${c.id}`, team.id)}</div>
            <div class="char-info">
              <div class="char-name">${escapeXml(c.name)}</div>
              <div class="char-role">${escapeXml(c.defaultPos)} • ${escapeXml(c.role)}</div>
              <span class="char-gk-badge">🧤 ${escapeXml(keeperKit.name)} • ${escapeXml(gearVis.glove.label)} Eldiven</span>
            </div>
          </button>
        `;
      }
      return `
        <button type="button" class="char-card ${c.id === state.charId ? 'active' : ''}" data-char="${c.id}" role="radio" aria-checked="${c.id === state.charId}">
          <span class="char-ovr">${c.ovr}</span>
          <div class="char-avatar">${renderCharBustSVG(c, cardKit, `grid-${c.id}`, team.id)}</div>
          <div class="char-name">${escapeXml(c.name)}</div>
          <div class="char-role">${escapeXml(c.defaultPos)} • ${escapeXml(c.role)}</div>
        </button>
      `;
    }).join('');
  }

  function renderKitGrid() {
    const team = getTeam();
    el.kitGrid.innerHTML = team.kits.map((k) => `
      <button type="button" class="kit-card ${k.id === state.kitId ? 'active' : ''}" data-kit="${k.id}" role="radio" aria-checked="${k.id === state.kitId}">
        <div class="kit-thumb">${renderKitThumbSVG(k, team.id)}</div>
        <div class="kit-name">${escapeXml(k.name)}</div>
        <div class="kit-tag">${escapeXml(k.tag)}</div>
      </button>
    `).join('');
  }

  /* =========================================================
     9. CANLI ÖNİZLEME GÜNCELLEME (LIVE PREVIEW)
     ========================================================= */
  function updateLivePreview(animateFlip = false) {
    const team = getTeam();
    const char = getChar();
    const kit = getKit();
    const cleanName = formatPlayerName(state.name);
    const numStr = String(state.number);

    const upgTotal = state.upgrades.power + state.upgrades.curve + state.upgrades.reflex;
    const boostedOvr = Math.min(99, char.ovr + Math.round(upgTotal * 0.85));

    el.previewOvrPill.textContent = `${boostedOvr} OVR`;
    el.previewPosPill.textContent = state.position;
    el.plateNumber.textContent = numStr;
    el.plateName.textContent = cleanName;
    el.plateCaptain.classList.toggle('hidden', !state.captain);
    el.plateSub.textContent = `${team.name} • ${char.name} • ${kit.name}`;
    el.selectedCharLabel.textContent = char.name;
    el.selectedKitLabel.textContent = `${team.short} • ${kit.name}`;

    el.viewTabs.forEach((tab) => {
      const isAct = tab.dataset.view === state.view;
      tab.classList.toggle('active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
    });

    const isCard = state.view === 'card';
    el.playerShowcase.classList.toggle('hidden', isCard);
    el.cardShowcase.classList.toggle('hidden', !isCard);

    const renderMain = () => {
      el.playerSvgWrap.innerHTML = renderPlayerSVG(char, kit, {
        view: state.view === 'back' ? 'back' : 'front',
        uid: 'stage-main',
        name: cleanName,
        number: numStr,
        captain: state.captain,
        includeBall: state.view !== 'back'
      });
    };

    if (animateFlip && !isCard) {
      el.playerSvgWrap.classList.add('flipping');
      setTimeout(() => {
        renderMain();
        el.playerSvgWrap.classList.remove('flipping');
      }, 150);
    } else {
      renderMain();
    }

    el.miniBackPreview.classList.toggle('hidden', state.view !== 'front');
    el.miniBackSvg.innerHTML = renderMiniJerseyBack(kit, cleanName, numStr);

    // Holografik Oyuncu Kartı (Soyunma Odası geliştirme puanları yansıtılır)
    el.cardOvr.textContent = String(boostedOvr);
    el.cardPos.textContent = state.position;
    el.cardClubMini.textContent = team.short;
    el.cardNum.textContent = `#${numStr}`;
    el.cardName.textContent = cleanName;
    el.cardPortrait.innerHTML = renderCharBustSVG(char, kit, 'fut-card', team.id);
    el.cardKitTag.textContent = `${team.name} • ${kit.name} • ${team.stadiumName}`;
    const boostedStats = {
      HIZ: Math.min(99, char.stats.HIZ + state.upgrades.reflex),
      ŞUT: Math.min(99, char.stats.ŞUT + state.upgrades.power * 2),
      PAS: Math.min(99, char.stats.PAS + state.upgrades.curve * 2),
      DRİ: Math.min(99, char.stats.DRİ + state.upgrades.curve),
      DEF: Math.min(99, char.stats.DEF + state.upgrades.reflex * 2),
      FİZ: Math.min(99, char.stats.FİZ + state.upgrades.power)
    };
    el.cardStatsGrid.innerHTML = Object.entries(boostedStats)
      .map(
        ([k, v]) => `
        <div class="fut-stat">
          <span class="fut-stat-val">${v}</span>
          <span class="fut-stat-key">${k}</span>
        </div>
      `
      )
      .join('');

    el.quickNumbers.querySelectorAll('.num-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.num) === Number(state.number));
    });
    el.posSelector.querySelectorAll('.pos-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pos === state.position);
    });
    el.toggleCaptain.checked = state.captain;
    renderLockerRoomScene();
  }

  /* =========================================================
     10. OYUNCU KARTI PNG İNDİRME
     ========================================================= */
  function svgToImage(svgString, rasterW, rasterH) {
    return new Promise((resolve, reject) => {
      let prepared = svgString;
      if (rasterW && rasterH) {
        prepared = prepared.replace(
          /<svg\b([^>]*)>/i,
          `<svg$1 width="${Math.round(rasterW)}" height="${Math.round(rasterH)}">`
        );
      }
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(prepared);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = encoded;
    });
  }

  async function downloadPlayerPoster() {
    playClick();
    const team = getTeam();
    const char = getChar();
    const kit = getKit();
    const cleanName = formatPlayerName(state.name);
    const numStr = String(state.number);

    const canvas = el.exportCanvas;
    const W = 900;
    const H = 1150;
    const exportScale = Math.max(2, Math.min(window.devicePixelRatio || 2, 3));
    canvas.width = Math.round(W * exportScale);
    canvas.height = Math.round(H * exportScale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(exportScale, 0, 0, exportScale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#0b0e14');
    bgGrad.addColorStop(0.55, '#131b26');
    bgGrad.addColorStop(0.82, '#0f3319');
    bgGrad.addColorStop(1, '#091a0d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const spotL = ctx.createRadialGradient(140, 80, 10, 140, 80, 420);
    spotL.addColorStop(0, 'rgba(255,255,255,0.28)');
    spotL.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spotL;
    ctx.fillRect(0, 0, W, H);

    const spotR = ctx.createRadialGradient(760, 110, 10, 760, 110, 420);
    spotR.addColorStop(0, team.glow);
    spotR.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spotR;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(245, 196, 81, 0.72)';
    ctx.lineWidth = 6;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 42px Oswald, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${team.name.toLocaleUpperCase('tr-TR')} • ${team.stadiumName.toLocaleUpperCase('tr-TR')}`, W / 2, 104);

    ctx.fillStyle = '#f5c451';
    ctx.font = '600 22px Outfit, sans-serif';
    ctx.fillText(`SÜPER ARENA OYUNCU KARTI • ${kit.name.toLocaleUpperCase('tr-TR')}`, W / 2, 142);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5c451';
    ctx.font = '700 92px Oswald, sans-serif';
    ctx.fillText(String(char.ovr), 76, 262);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 38px Oswald, sans-serif';
    ctx.fillText(state.position, 82, 310);

    try {
      const frontSvg = renderPlayerSVG(char, kit, {
        view: 'front',
        uid: 'exp-front',
        name: cleanName,
        number: numStr,
        captain: state.captain,
        includeBall: true
      });
      const backSvg = renderMiniJerseyBack(kit, cleanName, numStr);
      const [frontImg, backImg] = await Promise.all([
        svgToImage(frontSvg, 450 * exportScale, 695 * exportScale),
        svgToImage(backSvg, 150 * exportScale, 150 * exportScale)
      ]);

      ctx.drawImage(frontImg, 215, 175, 450, 695);
      ctx.fillStyle = 'rgba(10, 12, 18, 0.72)';
      ctx.fillRect(665, 195, 175, 200);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(665, 195, 175, 200);
      ctx.drawImage(backImg, 678, 208, 150, 150);
      ctx.fillStyle = '#f5c451';
      ctx.textAlign = 'center';
      ctx.font = '700 16px Outfit, sans-serif';
      ctx.fillText('SIRT BASKISI', 752, 382);
    } catch (_) {}

    ctx.fillStyle = 'rgba(9, 11, 16, 0.88)';
    ctx.fillRect(66, 895, W - 132, 185);
    ctx.fillStyle = team.accent;
    ctx.fillRect(66, 895, 12, 185);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5c451';
    ctx.font = '700 84px Oswald, sans-serif';
    ctx.fillText(`#${numStr}`, 106, 985);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 64px Oswald, sans-serif';
    ctx.fillText(cleanName + (state.captain ? ' (C)' : ''), 255, 982);

    const statPairs = Object.entries(char.stats);
    ctx.font = '600 24px Oswald, sans-serif';
    statPairs.forEach(([k, v], i) => {
      const sx = 108 + i * 124;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(k, sx, 1044);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(String(v), sx + 48, 1044);
    });

    const link = document.createElement('a');
    link.download = `${team.id}-${cleanName.toLowerCase()}-${numStr}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  /* =========================================================
     11. BARAJLI & FALSOLU FRİKİK MODU (3D KIVRIM FİZİĞİ)
     ========================================================= */
  const FK_SPOTS = [
    { label: 'CEZA YAYI', ballX: 0.50, wallX: 0.56, keeperX: 0.36, defaultDir: 58, defaultCurve: -60, defaultHeight: 72, defaultPower: 66 },
    { label: 'SAĞ ÇAPRAZ', ballX: 0.59, wallX: 0.58, keeperX: 0.34, defaultDir: 62, defaultCurve: -72, defaultHeight: 74, defaultPower: 68 },
    { label: 'SOL ÇAPRAZ', ballX: 0.41, wallX: 0.42, keeperX: 0.66, defaultDir: -62, defaultCurve: 72, defaultHeight: 74, defaultPower: 68 },
    { label: 'ORTA SOL', ballX: 0.46, wallX: 0.45, keeperX: 0.64, defaultDir: -56, defaultCurve: 62, defaultHeight: 76, defaultPower: 70 },
    { label: 'KRİTİK VURUŞ', ballX: 0.54, wallX: 0.55, keeperX: 0.36, defaultDir: 64, defaultCurve: -68, defaultHeight: 74, defaultPower: 68 }
  ];

  // Her atılan golden sonra mesafe ve zorluk kademeli artar (20m -> 25m -> 30m)
  const FK_LEVELS = [
    {
      level: 1,
      distance: 20,
      wallCount: 3,
      wallNums: [4, 5, 6],
      wallMoveClass: '',
      wallJumpPx: 24,
      ballYFactor: 0.80,
      ballStartScale: 1.04,
      keeperDelayT: 0.28,
      keeperTransition: '0.62s',
      keeperReadAcc: 0.64,
      keeperReach: 0.145,
      flightAddMs: 0
    },
    {
      level: 2,
      distance: 25,
      wallCount: 4,
      wallNums: [4, 5, 6, 3],
      wallMoveClass: 'wall-shuffle',
      wallJumpPx: 32,
      ballYFactor: 0.85,
      ballStartScale: 0.94,
      keeperDelayT: 0.21,
      keeperTransition: '0.47s',
      keeperReadAcc: 0.78,
      keeperReach: 0.18,
      flightAddMs: 120
    },
    {
      level: 3,
      distance: 30,
      wallCount: 5,
      wallNums: [4, 5, 6, 3, 2],
      wallMoveClass: 'wall-shuffle-fast',
      wallJumpPx: 38,
      ballYFactor: 0.895,
      ballStartScale: 0.86,
      keeperDelayT: 0.14,
      keeperTransition: '0.35s',
      keeperReadAcc: 0.89,
      keeperReach: 0.215,
      flightAddMs: 240
    }
  ];

  const fk = {
    active: false,
    mode: 'freekick', // 'freekick' | 'penalty' | 'keeper'
    shooting: false,
    shotIndex: 0,
    totalShots: 5,
    goals: 0,
    results: [],
    best: Number(localStorage.getItem('superArenaFkBest') || 0),
    dir: 58,      // -115..+115 (kale sol/sağ)
    height: 72,   // 10..105 (yükseklik)
    curve: -60,   // -100..+100 (sol/sağ falso)
    power: 66,    // 10..100 (şut gücü)
    rafId: null,
    pendingTimeoutId: null,
    confetti: [],
    trail: [],
    isDraggingGoal: false
  };

  const pen = {
    shooting: false,
    shotIndex: 0,
    totalShots: 5,
    goals: 0,
    results: [],
    best: Number(localStorage.getItem('superArenaPenBest') || 0),
    power: 64,
    powerDir: 1,
    curve: 0,
    aimRelX: 0.5,
    aimRelY: 0.5,
    powerRafId: null,
    flightRafId: null,
    pendingTimeoutId: null
  };

  // Frikik ve Penaltı için basılı tutarak güç doldurma (Power Bar) & fare falsosu durumu
  const shotCharge = {
    active: false,
    mode: null, // 'freekick' | 'penalty'
    power: 12,
    startTime: 0,
    startClientX: 0,
    peakHoldStart: 0,
    rafId: null,
    viaSpace: false
  };

  /* ----- KALECİ MODU VERİLERİ & DURUMU ----- */
  const KEEPER_ZONES = {
    'sol-ust': { id: 'sol-ust', label: 'Sol Üst', gx: 0.17, gy: 0.24 },
    'sol-alt': { id: 'sol-alt', label: 'Sol Alt', gx: 0.17, gy: 0.78 },
    orta: { id: 'orta', label: 'Orta', gx: 0.50, gy: 0.48 },
    'sag-ust': { id: 'sag-ust', label: 'Sağ Üst', gx: 0.83, gy: 0.24 },
    'sag-alt': { id: 'sag-alt', label: 'Sağ Alt', gx: 0.83, gy: 0.78 }
  };

  const KEEPER_ZONE_KEYS = ['sol-ust', 'sol-alt', 'orta', 'sag-ust', 'sag-alt'];

  const KEEPER_SPOTS = [
    { label: '11m • PENALTI KURTARIŞI', type: 'penalty', startX: 0.50, startY: 0.48, flightMs: 840, curve: 0 },
    { label: '19m • SOL ÇAPRAZ FRİKİK', type: 'freekick', startX: 0.36, startY: 0.46, flightMs: 960, curve: 42 },
    { label: '11m • KRİTİK PENALTI', type: 'penalty', startX: 0.50, startY: 0.48, flightMs: 800, curve: 0 },
    { label: '20m • SAĞ ÇAPRAZ FRİKİK', type: 'freekick', startX: 0.64, startY: 0.46, flightMs: 960, curve: -42 },
    { label: '18m • CEZA YAYI FRİKİK', type: 'freekick', startX: 0.50, startY: 0.45, flightMs: 920, curve: 34 }
  ];

  const gk = {
    phase: 'idle', // 'idle' | 'prepare' | 'flight' | 'result'
    shotIndex: 0,
    totalShots: 5,
    saves: 0,
    results: [],
    best: Number(localStorage.getItem('superArenaKeeperBest') || 0),
    targetZone: 'orta',
    lastZone: null,
    sameZoneStreak: 0,
    hoverZone: 'orta',
    hoverZoneEnteredT: 0,
    mouseMovedInFlight: false,
    doveZone: null,
    diveTiming: null, // 'early' | 'perfect' | 'late-ok' | null
    diveTimeMs: 0,
    flightT: 0,
    prepareStartMs: 0,
    prepareDurationMs: 960,
    runupTimeoutId: null,
    kickTimeoutId: null,
    nextTimeoutId: null,
    rafId: null,
    trail: [],
    keysHeld: new Set(),
    lastUpKeyTime: 0,
    lastDownKeyTime: 0,
    lastOrtaDiveTime: 0
  };

  // Zorluk profilleri (Kolay / Orta / Zor — varsayılan Orta)
  const DIFFICULTY_CFG = {
    easy: {
      id: 'easy',
      label: 'Kolay',
      wallJumpChance: 0.45,
      wallJumpBonus: -6,
      keeperDelayDelta: 0.06,
      keeperTransDelta: 0.16,
      keeperReadDelta: -0.14,
      keeperReachMult: 0.78,
      curveResist: 1.0,
      topCornerReachMult: 0.68,
      minSaveY: 0.11,
      penGuessBonus: -0.12,
      penSaveMult: 0.8,
      keeperFlightDelta: 150,
      keeperCurveMult: 1.0
    },
    medium: {
      id: 'medium',
      label: 'Orta',
      wallJumpChance: 0.76,
      wallJumpBonus: 0,
      keeperDelayDelta: 0,
      keeperTransDelta: 0,
      keeperReadDelta: 0,
      keeperReachMult: 1.0,
      curveResist: 1.0,
      topCornerReachMult: 0.68,
      minSaveY: 0.11,
      penGuessBonus: 0,
      penSaveMult: 1.0,
      keeperFlightDelta: 0,
      keeperCurveMult: 1.0
    },
    hard: {
      id: 'hard',
      label: 'Zor',
      wallJumpChance: 0.96,
      wallJumpBonus: 14,
      keeperDelayDelta: -0.12,
      keeperTransDelta: -0.22,
      keeperReadDelta: 0.24,
      keeperReachMult: 1.42,
      curveResist: 0.48,
      topCornerReachMult: 0.86,
      minSaveY: 0.05,
      penGuessBonus: 0.36,
      penSaveMult: 1.38,
      keeperFlightDelta: -255,
      keeperCurveMult: 1.75
    }
  };

  function getDifficultyConfig() {
    return DIFFICULTY_CFG[state.difficulty] || DIFFICULTY_CFG.medium;
  }

  /* ----- HAVA DURUMU (GÜNEŞLİ / AKŞAM IŞIKLARI / YAĞMURLU / KARLI) & RÜZGAR SİSTEMİ ----- */
  const WEATHER_WIND_CFG = {
    sunny: { minKmh: 2, maxKmh: 9 },
    night: { minKmh: 3, maxKmh: 11 },
    rain: { minKmh: 12, maxKmh: 22 },
    snow: { minKmh: 14, maxKmh: 25 }
  };

  const wind = {
    dir: 1, // -1: Sol, 0: Sakin, 1: Sağ
    speedKmh: 6,
    yBias: 0, // -0.22..+0.22 hafif dikey rüzgar bileşeni
    angleDeg: 0
  };

  function getWindForce() {
    // [-1..+1] arası normalize rüzgar kuvveti (yağmur/karda daha belirgin)
    return wind.dir * (wind.speedKmh / 25);
  }

  function renderWindIndicator() {
    if (!el.windPill || !el.windArrow || !el.windText) return;
    el.windPill.classList.remove('wind-calm', 'wind-medium', 'wind-strong');
    const tier = wind.speedKmh >= 16 ? 'wind-strong' : wind.speedKmh >= 8 ? 'wind-medium' : 'wind-calm';
    el.windPill.classList.add(tier);

    if (wind.dir === 0 || wind.speedKmh <= 1) {
      el.windArrow.textContent = '•';
      el.windArrow.style.transform = 'rotate(0deg)';
      el.windText.textContent = `Sakin ${wind.speedKmh} km/s`;
    } else {
      const dirLabel = wind.dir > 0 ? 'Sağ' : 'Sol';
      el.windArrow.textContent = '➔';
      el.windArrow.style.transform = `rotate(${wind.angleDeg}deg)`;
      el.windText.textContent = `${dirLabel} ${wind.speedKmh} km/s`;
    }
  }

  function rollWind(weatherId = state.weather) {
    const cfg = WEATHER_WIND_CFG[weatherId] || WEATHER_WIND_CFG.night;
    const speed = cfg.minKmh + Math.floor(Math.random() * (cfg.maxKmh - cfg.minKmh + 1));
    const dir = speed <= 2 && Math.random() < 0.35 ? 0 : Math.random() < 0.5 ? -1 : 1;
    const yBias = Number(((Math.random() - 0.5) * 0.4).toFixed(2));
    wind.speedKmh = speed;
    wind.dir = dir;
    wind.yBias = yBias;
    wind.angleDeg = dir === 0 ? 0 : dir > 0 ? Math.round(-yBias * 45) : 180 + Math.round(yBias * 45);
    renderWindIndicator();
  }

  const weatherFx = {
    rafId: null,
    particles: [],
    lastW: 0,
    lastH: 0
  };

  function syncWeatherCanvas() {
    const rect = el.pitchArena.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width));
    const cssH = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
    const pixelW = Math.round(cssW * dpr);
    const pixelH = Math.round(cssH * dpr);

    if (el.weatherFxCanvas.width !== pixelW || el.weatherFxCanvas.height !== pixelH) {
      el.weatherFxCanvas.width = pixelW;
      el.weatherFxCanvas.height = pixelH;
    }

    const ctx = el.weatherFxCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W: cssW, H: cssH };
  }

  function stopWeatherLoop() {
    if (weatherFx.rafId) {
      cancelAnimationFrame(weatherFx.rafId);
      weatherFx.rafId = null;
    }
    const ctx = el.weatherFxCanvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.weatherFxCanvas.width, el.weatherFxCanvas.height);
    }
  }

  function initWeatherParticles(mode, W, H) {
    weatherFx.lastW = W;
    weatherFx.lastH = H;
    if (mode === 'snow') {
      weatherFx.particles = Array.from({ length: 54 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.6 + Math.random() * 2.6,
        vy: 0.45 + Math.random() * 0.95,
        vx: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.42
      }));
    } else if (mode === 'rain') {
      weatherFx.particles = Array.from({ length: 68 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        len: 10 + Math.random() * 11,
        vy: 8.5 + Math.random() * 4.5,
        vx: -2.2 - Math.random() * 1.1,
        alpha: 0.24 + Math.random() * 0.24
      }));
    } else {
      weatherFx.particles = [];
    }
  }

  function startWeatherLoop() {
    stopWeatherLoop();
    if (!fk.active || (state.weather !== 'snow' && state.weather !== 'rain')) return;

    const { W, H } = syncWeatherCanvas();
    initWeatherParticles(state.weather, W, H);

    const tick = (now) => {
      if (!fk.active || (state.weather !== 'snow' && state.weather !== 'rain')) {
        stopWeatherLoop();
        return;
      }
      const { ctx, W: curW, H: curH } = syncWeatherCanvas();
      if (Math.abs(curW - weatherFx.lastW) > 30 || Math.abs(curH - weatherFx.lastH) > 30) {
        initWeatherParticles(state.weather, curW, curH);
      }
      ctx.clearRect(0, 0, curW, curH);

      const windDrift = getWindForce();
      if (state.weather === 'snow') {
        weatherFx.particles.forEach((p) => {
          p.y += p.vy;
          p.x += p.vx + windDrift * 1.45 + Math.sin(now * 0.0014 + p.phase) * 0.42;
          if (p.y > curH + 6) {
            p.y = -6;
            p.x = Math.random() * curW;
          }
          if (p.x < -8) p.x = curW + 8;
          if (p.x > curW + 8) p.x = -8;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(241, 248, 255, ${p.alpha.toFixed(2)})`;
          ctx.fill();
        });
      } else if (state.weather === 'rain') {
        ctx.lineWidth = 1.25;
        ctx.lineCap = 'round';
        const rainWindVx = windDrift * 3.8;
        weatherFx.particles.forEach((p) => {
          const effVx = rainWindVx !== 0 ? rainWindVx : p.vx;
          p.x += effVx;
          p.y += p.vy;
          if (p.y > curH + 14) {
            p.y = -14;
            p.x = Math.random() * (curW + 60) - 30;
          }
          if (p.x < -24) p.x = curW + 20;
          if (p.x > curW + 24) p.x = -20;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + effVx * 1.35, p.y + p.len);
          ctx.strokeStyle = `rgba(219, 234, 254, ${p.alpha.toFixed(2)})`;
          ctx.stroke();
        });
      }

      weatherFx.rafId = requestAnimationFrame(tick);
    };

    weatherFx.rafId = requestAnimationFrame(tick);
  }

  function setWeather(weatherId, silent = false) {
    const valid = ['sunny', 'night', 'rain', 'snow'].includes(weatherId) ? weatherId : 'night';
    state.weather = valid;
    if (!silent) playClick();

    el.pitchArena.classList.remove('weather-sunny', 'weather-night', 'weather-rain', 'weather-snow');
    el.pitchArena.classList.add(`weather-${valid}`);

    el.weatherPills.querySelectorAll('.env-pill').forEach((btn) => {
      const act = btn.dataset.weather === valid;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-checked', String(act));
    });
    if (el.setupWeatherPills) {
      el.setupWeatherPills.querySelectorAll('.setup-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.weather === valid);
      });
    }

    rollWind(valid);
    if (fk.active) {
      startWeatherLoop();
      if (isFreeKickLikeMode() && !fk.shooting) {
        drawFkFxFrame(null);
      } else if (isPenaltyPlayMode() && !pen.shooting) {
        drawPenaltyFxFrame(null);
      }
    } else {
      stopWeatherLoop();
    }
  }

  function setDifficulty(diffId, silent = false) {
    const valid = DIFFICULTY_CFG[diffId] ? diffId : 'medium';
    state.difficulty = valid;
    if (!silent) playClick();

    el.difficultyPills.querySelectorAll('.env-pill').forEach((btn) => {
      const act = btn.dataset.diff === valid;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-checked', String(act));
    });
    if (el.setupDiffPills) {
      el.setupDiffPills.querySelectorAll('.setup-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.diff === valid);
      });
    }

    if (fk.active && isFreeKickLikeMode() && !fk.shooting) {
      const lvl = getFkLevelConfig();
      const diff = getDifficultyConfig();
      const keeperSec = Math.max(0.18, parseFloat(lvl.keeperTransition) + diff.keeperTransDelta).toFixed(2);
      el.goalkeeper.style.transition = `transform ${keeperSec}s cubic-bezier(0.22, 1, 0.36, 1), left ${keeperSec}s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.32s ease`;
    }
  }

  /* ----- HEDEF MODU (KÖŞE / HEDEF AVI) VERİLERİ & DURUMU ----- */
  const TARGET_CORNERS = {
    'sol-90': { id: 'sol-90', label: 'SOL 90', relX: 0.14, relY: 0.21, pts: 200, cls: 'top90' },
    'sag-90': { id: 'sag-90', label: 'SAĞ 90', relX: 0.86, relY: 0.21, pts: 200, cls: 'top90' },
    'sol-alt': { id: 'sol-alt', label: 'SOL ALT', relX: 0.15, relY: 0.77, pts: 100, cls: 'bottom-corner' },
    'sag-alt': { id: 'sag-alt', label: 'SAĞ ALT', relX: 0.85, relY: 0.77, pts: 100, cls: 'bottom-corner' }
  };

  const TARGET_ROUNDS = [
    { targets: ['sag-90'], ballX: 0.48, wallX: 0.54, keeperX: 0.40, defaultDir: 68, defaultCurve: -58, defaultHeight: 78, defaultPower: 66, label: 'SAĞ 90 HEDEFİ' },
    { targets: ['sol-90', 'sag-alt'], ballX: 0.52, wallX: 0.46, keeperX: 0.58, defaultDir: -68, defaultCurve: 58, defaultHeight: 78, defaultPower: 66, label: 'ÇİFTE HEDEF' },
    { targets: ['sol-alt'], ballX: 0.55, wallX: 0.56, keeperX: 0.42, defaultDir: -66, defaultCurve: 46, defaultHeight: 24, defaultPower: 66, label: 'SOL ALT KÖŞE' },
    { targets: ['sol-90', 'sag-90'], ballX: 0.50, wallX: 0.50, keeperX: 0.50, defaultDir: 68, defaultCurve: -64, defaultHeight: 79, defaultPower: 66, label: '90 AVCI TURU' },
    { targets: ['sag-alt', 'sol-90'], ballX: 0.45, wallX: 0.46, keeperX: 0.60, defaultDir: 66, defaultCurve: -42, defaultHeight: 24, defaultPower: 66, label: 'ÇAPRAZ HEDEF' },
    { targets: ['sol-90'], ballX: 0.56, wallX: 0.55, keeperX: 0.44, defaultDir: -70, defaultCurve: 66, defaultHeight: 79, defaultPower: 66, label: 'SOL 90 HEDEFİ' },
    { targets: ['sol-90', 'sag-90'], ballX: 0.50, wallX: 0.52, keeperX: 0.48, defaultDir: 70, defaultCurve: -68, defaultHeight: 79, defaultPower: 68, label: 'FİNAL 90 TURU' }
  ];

  const TARGET_LEVEL_CFG = {
    level: 1,
    distance: 22,
    wallCount: 3,
    wallNums: [4, 5, 6],
    wallMoveClass: '',
    wallJumpPx: 22,
    ballYFactor: 0.82,
    ballStartScale: 1.0,
    keeperDelayT: 0.25,
    keeperTransition: '0.56s',
    keeperReadAcc: 0.62,
    keeperReach: 0.135,
    flightAddMs: 25
  };

  const tgt = {
    shotIndex: 0,
    totalShots: 7,
    hits: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    results: [],
    best: Number(localStorage.getItem('superArenaTargetBest') || 0),
    activeTargets: []
  };

  /* ----- SÜRELİ MOD (TIME ATTACK: 45s / 60s) VERİLERİ & SAYACI ----- */
  const WEATHER_LABELS = {
    sunny: '☀️ Güneşli',
    night: '🌙 Akşam Işıkları',
    rain: '🌧️ Yağmurlu',
    snow: '❄️ Karlı'
  };

  const TIMED_SUBMODE_META = {
    freekick: { label: 'Frikik', icon: '🎯' },
    penalty: { label: 'Penaltı', icon: '🥅' },
    target: { label: 'Hedef', icon: '🏹' },
    keeper: { label: 'Kaleci', icon: '🧤' }
  };

  const TIMED_LEVEL_CFG = {
    level: 1,
    distance: 21,
    wallCount: 3,
    wallNums: [4, 5, 6],
    wallMoveClass: '',
    wallJumpPx: 20,
    ballYFactor: 0.82,
    ballStartScale: 1.0,
    keeperDelayT: 0.27,
    keeperTransition: '0.54s',
    keeperReadAcc: 0.58,
    keeperReach: 0.125,
    flightAddMs: -65
  };

  const ta = {
    duration: 45,
    subMode: 'freekick',
    remainingMs: 45000,
    endTimeMs: 0,
    intervalId: null,
    running: false,
    shots: 0,
    goals: 0,
    targetHits: 0,
    saves: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    lastTenSecondGoal: false,
    lastTickSec: -1
  };

  function getActivePlayMode() {
    if (fk.mode === 'career') return getCurrentCareerStage().subMode;
    if (fk.mode === 'versus') return vs.subMode;
    return fk.mode === 'timed' ? ta.subMode : fk.mode;
  }

  function isOneVOnePlayMode() {
    return getActivePlayMode() === 'onevone';
  }

  function isFreeMoveMode() {
    return fk.mode === 'career' || fk.mode === 'onevone';
  }

  /* ----- KARİYER MODU: W-A-S-D SERBEST HAREKET, 3D DERİNLİK & 1v1 KARŞI KARŞIYA MOTORU ----- */
  const careerMove = {
    keys: new Set(),
    rafId: null,
    lastTs: 0,
    xNorm: 0.5,
    depth: 0.3, // 0: geride (büyük/yakın kamera), 1: kaleye yakın (derin/küçük perspektif)
    camX: 0,
    camY: 0,
    walkPhase: 0,
    strafeDir: 0,
    wallX: 0.56
  };

  const onevone = {
    keeperRush: 0, // 0: çizgide -> 1: öne çıkıp açıyı daraltıyor
    keeperX: 0.5, // 0.22..0.78 yatay açı kapatma konumu
    timingZone: 'far', // 'far' | 'sweet' | 'danger' | 'tackled'
    tackled: false,
    best: Number(localStorage.getItem('superArenaOneVOneBest') || 0)
  };

  function resetOneVOneState() {
    onevone.keeperRush = 0;
    onevone.keeperX = 0.5;
    onevone.timingZone = 'far';
    onevone.tackled = false;
    if (el.goalkeeper) {
      el.goalkeeper.classList.remove('onevone-rushing');
    }
    if (el.defensiveWall) {
      el.defensiveWall.classList.remove('career-wall-active', 'wall-stepping');
      el.defensiveWall.style.top = '';
      el.defensiveWall.style.removeProperty('--wall-depth-scale');
    }
    updateOneVOneTimingPill();
  }

  function updateOneVOneTimingPill() {
    if (!el.onevoneTimingPill) return;
    if (!fk.active || !isOneVOnePlayMode()) {
      el.onevoneTimingPill.classList.add('hidden');
      return;
    }
    el.onevoneTimingPill.classList.remove('hidden', 'zone-sweet', 'zone-danger');
    const distM = getCareerDistanceMeters();
    if (onevone.timingZone === 'sweet') {
      el.onevoneTimingPill.classList.add('zone-sweet');
      el.onevoneTimingPill.textContent = `⚡ İDEAL VURUŞ ZAMANI (${distM}m) • ŞİMDİ VUR!`;
    } else if (onevone.timingZone === 'danger') {
      el.onevoneTimingPill.classList.add('zone-danger');
      el.onevoneTimingPill.textContent = `⚠️ KALECİ AÇIYI DARALTTI (${distM}m) • HEMEN VUR VEYA A/D ÇALIM!`;
    } else if (onevone.timingZone === 'tackled') {
      el.onevoneTimingPill.classList.add('zone-danger');
      el.onevoneTimingPill.textContent = '🧤 ÇOK YAKLAŞTIN • KALECİ TOPU KAPTI!';
    } else {
      el.onevoneTimingPill.textContent = `🏃 W İLE KALEYE KOŞ (${distM}m) • İDEAL MESAFEDE VUR!`;
    }
  }

  function triggerOneVOneKeeperTackle() {
    if (onevone.tackled || fk.shooting) return;
    onevone.tackled = true;
    onevone.timingZone = 'tackled';
    fk.shooting = true;
    cancelPowerCharge();
    el.btnFkShoot.disabled = true;
    el.aimCrosshair.classList.add('hidden');
    el.goalkeeper.classList.remove('onevone-rushing');
    playSaveSound();
    updateOneVOneTimingPill();
    completeFreeKick(false, 'KALECİ AYAĞINDAN KAPTI! 🧤', 'save');
  }

  function updateOneVOneKeeper(dt) {
    if (!fk.active || !isOneVOnePlayMode() || fk.shooting || onevone.tackled) return;
    const diff = getDifficultyConfig();
    const isHard = diff.id === 'hard';
    const isEasy = diff.id === 'easy';

    // Kaleci oyuncunun yatay hareketine göre yakın direk açısını kapatır
    const targetKx = Math.max(0.22, Math.min(0.78, 0.5 + (careerMove.xNorm - 0.5) * 0.64));
    const trackSpeed = isHard ? 2.8 : isEasy ? 1.55 : 2.15;
    onevone.keeperX += (targetKx - onevone.keeperX) * Math.min(1, trackSpeed * dt);

    // Oyuncu yaklaştıkça veya şut şarj ederken kaleci açıyı daraltmak için öne çıkar
    const rushTrigger = careerMove.depth > 0.16 || shotCharge.active;
    if (rushTrigger) {
      const rushSpeed = (isHard ? 0.34 : isEasy ? 0.19 : 0.26) + careerMove.depth * 0.28;
      const targetRush = Math.min(1, careerMove.depth * 0.92 + 0.12);
      onevone.keeperRush = Math.min(1, Math.max(onevone.keeperRush, targetRush * 0.45) + rushSpeed * dt * 0.65);
    }

    // Kaleci ile oyuncu arasındaki efektif mesafe (açı daralması)
    const lateralSep = Math.abs(careerMove.xNorm - onevone.keeperX);
    const keeperGap = 1 - careerMove.depth * 0.68 - onevone.keeperRush * 0.36 + lateralSep * 0.22;

    if (keeperGap <= 0.08 && careerMove.depth >= 0.72) {
      triggerOneVOneKeeperTackle();
      return;
    }

    if (careerMove.depth < 0.28) {
      onevone.timingZone = 'far';
    } else if (keeperGap > 0.24) {
      onevone.timingZone = 'sweet';
    } else {
      onevone.timingZone = 'danger';
    }

    // Kaleci öne çıktıkça görsel olarak büyür ve aşağı (oyuncuya doğru) yaklaşır
    const kScale = 1 + onevone.keeperRush * 0.42 + careerMove.depth * 0.16;
    const kBottom = -4 - onevone.keeperRush * 38;
    el.goalkeeper.classList.add('onevone-rushing');
    el.goalkeeper.style.left = `${(onevone.keeperX * 100).toFixed(1)}%`;
    el.goalkeeper.style.bottom = `${kBottom.toFixed(1)}px`;
    el.goalkeeper.style.transform = `translateX(-50%) scale(${kScale.toFixed(3)})`;

    updateOneVOneTimingPill();
  }

  function getCareerDistanceMeters() {
    const pm = getActivePlayMode();
    if (pm === 'onevone') return Math.round(28 - careerMove.depth * 20);
    if (pm === 'penalty') return Math.round(16 - careerMove.depth * 6);
    return Math.round(30 - careerMove.depth * 14);
  }

  function getCareerBallScale() {
    const pm = getActivePlayMode();
    if (pm === 'onevone') return 1.16 - careerMove.depth * 0.34;
    if (pm === 'penalty') return 1.12 - careerMove.depth * 0.24;
    return 1.14 - careerMove.depth * 0.34;
  }

  function getCareerShooterScale() {
    const pm = getActivePlayMode();
    if (pm === 'onevone') return 1.1 - careerMove.depth * 0.34;
    if (pm === 'penalty') return 1.06 - careerMove.depth * 0.24;
    return 1.08 - careerMove.depth * 0.34;
  }

  function updateCareerEnvBar() {
    if (!el.careerEnvMission) return;
    const stage = getCurrentCareerStage();
    const pm = stage.subMode;
    const achieved =
      pm === 'target' ? tgt.hits : pm === 'keeper' ? gk.saves : pm === 'penalty' ? pen.goals : fk.goals;
    el.careerEnvMission.textContent = `🏆 Aşama ${stage.id}/${CAREER_STAGES.length}: ${stage.title} • Görev: ${achieved}/${stage.targetCount}`;
    if (el.careerWasdHint) {
      el.careerWasdHint.innerHTML =
        pm === 'onevone'
          ? '🎮 <strong>W A S D</strong>: Kaleye Koş &amp; Çalım • <strong>Space / Tıkla</strong>: Vuruş'
          : pm === 'keeper'
            ? '🎮 <strong>W A S D</strong>: Kalede Konumlan &amp; Atla • <strong>Fare / Oklar</strong>: Kurtarış'
            : pm === 'penalty'
              ? '🎮 <strong>W A S D</strong>: 3D Hareket • <strong>Kaleye Basılı Tut</strong>: Şut'
              : '🎮 <strong>W A S D</strong>: Konum &amp; Açı Ayarla (Baraj Takip Eder) • <strong>Space / Şut</strong>: Vuruş';
    }
  }

  function computeCareerWallTargetX() {
    const arenaRect = el.pitchArena.getBoundingClientRect();
    const wallRect = el.defensiveWall.getBoundingClientRect();
    const arenaW = arenaRect.width || 960;
    const wallW = wallRect.width || 168;
    // Barajın saha dışına taşmasını engelleyen güvenli kenar payı
    const halfWallNorm = Math.min(0.24, Math.max(0.11, (wallW / arenaW) * 0.5 + 0.04));
    // Şut hattı: topun yatay konumu (xNorm) ile hedeflenen kale yönü (fk.dir) arasındaki baraj düzlemi
    const aimNorm = 0.5 + Math.max(-1, Math.min(1, Number(fk.dir || 0) / 100)) * 0.21;
    const rawWallX = careerMove.xNorm * 0.58 + aimNorm * 0.42;
    return Math.max(halfWallNorm, Math.min(1 - halfWallNorm, rawWallX));
  }

  function updateCareerDynamicWall(dt, instant = false) {
    if (!fk.active || fk.mode !== 'career' || fk.shooting) return;
    const pm = getActivePlayMode();
    if (pm !== 'freekick' && pm !== 'target') return;

    const targetX = computeCareerWallTargetX();
    const prevX = careerMove.wallX;
    if (instant) {
      careerMove.wallX = targetX;
    } else {
      const diff = getDifficultyConfig();
      const trackSpeed = diff.id === 'hard' ? 6.2 : diff.id === 'easy' ? 2.6 : 4.2;
      careerMove.wallX += (targetX - careerMove.wallX) * Math.min(1, trackSpeed * dt);
    }

    const deltaX = Math.abs(targetX - careerMove.wallX);
    const moved = Math.abs(careerMove.wallX - prevX);
    const wallTopPct = 40.5 - careerMove.depth * 3.5;
    const wallScale = 1 + careerMove.depth * 0.06;

    el.defensiveWall.classList.remove('wall-shuffle', 'wall-shuffle-fast');
    el.defensiveWall.classList.add('career-wall-active');
    el.defensiveWall.classList.toggle('wall-stepping', !instant && deltaX > 0.005);
    el.defensiveWall.style.left = `${(careerMove.wallX * 100).toFixed(2)}%`;
    el.defensiveWall.style.top = `${wallTopPct.toFixed(2)}%`;
    el.defensiveWall.style.setProperty('--wall-depth-scale', wallScale.toFixed(3));

    if (!instant && moved > 0.0008) {
      drawFkFxFrame(null);
    }
  }

  function clearCareer3DVisuals() {
    careerMove.keys.clear();
    if (el.pitchArena) {
      el.pitchArena.style.removeProperty('--cam-x');
      el.pitchArena.style.removeProperty('--cam-y');
      el.pitchArena.style.removeProperty('--cam-zoom');
      el.pitchArena.style.removeProperty('--onevone-goal-scale');
    }
    if (el.shooterAvatar) {
      el.shooterAvatar.style.bottom = '';
      el.shooterAvatar.style.transform = '';
      el.shooterAvatar.style.filter = '';
    }
    if (el.goalkeeper) {
      el.goalkeeper.classList.remove('onevone-rushing');
    }
    if (el.defensiveWall) {
      el.defensiveWall.classList.remove('career-wall-active', 'wall-stepping');
      el.defensiveWall.style.top = '';
      el.defensiveWall.style.removeProperty('--wall-depth-scale');
    }
    if (el.onevoneTimingPill) {
      el.onevoneTimingPill.classList.add('hidden');
    }
    if (el.keeperUserAvatar) {
      el.keeperUserAvatar.classList.remove('career-free-move');
      el.keeperUserAvatar.style.left = '';
      el.keeperUserAvatar.style.bottom = '';
      el.keeperUserAvatar.style.transform = '';
    }
  }

  function resetCareerMoveForShot(defaultX = 0.5) {
    const pm = getActivePlayMode();
    careerMove.xNorm = Math.max(0.2, Math.min(0.8, defaultX));
    careerMove.depth = pm === 'onevone' ? 0.08 : pm === 'penalty' ? 0.45 : pm === 'keeper' ? 0.25 : 0.28;
    careerMove.walkPhase = 0;
    careerMove.strafeDir = 0;
    careerMove.camX = (0.5 - careerMove.xNorm) * 26;
    careerMove.camY = (careerMove.depth - 0.3) * 14;
    if (pm === 'onevone') {
      resetOneVOneState();
    }
  }

  function applyCareer3DVisuals(redrawCanvas = false) {
    if (!fk.active || !isFreeMoveMode()) return;
    const pm = getActivePlayMode();
    const isOneVOne = pm === 'onevone';
    const targetCamX = (0.5 - careerMove.xNorm) * (isOneVOne ? 42 : 28);
    const targetCamY = (careerMove.depth - (isOneVOne ? 0.12 : 0.3)) * (isOneVOne ? 24 : 14);
    careerMove.camX += (targetCamX - careerMove.camX) * 0.22;
    careerMove.camY += (targetCamY - careerMove.camY) * 0.22;
    const camZoom = (careerMove.depth * (isOneVOne ? 0.14 : 0.045)).toFixed(4);

    el.pitchArena.style.setProperty('--cam-x', `${careerMove.camX.toFixed(1)}px`);
    el.pitchArena.style.setProperty('--cam-y', `${careerMove.camY.toFixed(1)}px`);
    el.pitchArena.style.setProperty('--cam-zoom', camZoom);
    if (isOneVOne) {
      const goalScale = (1 + careerMove.depth * 0.18).toFixed(4);
      el.pitchArena.style.setProperty('--onevone-goal-scale', goalScale);
    } else {
      el.pitchArena.style.removeProperty('--onevone-goal-scale');
    }

    if (pm === 'keeper') {
      if (gk.phase === 'prepare' && !gk.doveZone) {
        el.keeperUserAvatar.classList.add('career-free-move');
        const kLeft = 24 + (careerMove.xNorm - 0.18) * (52 / 0.64);
        const kBottom = -6 + careerMove.depth * 32;
        const kScale = 1.04 - careerMove.depth * 0.14;
        const bob = Math.sin(careerMove.walkPhase) * 2.5;
        el.keeperUserAvatar.style.left = `${Math.max(22, Math.min(78, kLeft)).toFixed(1)}%`;
        el.keeperUserAvatar.style.bottom = `${kBottom.toFixed(1)}px`;
        el.keeperUserAvatar.style.transform = `translateX(-50%) translateY(${bob.toFixed(1)}px) scale(${kScale.toFixed(3)})`;
      }
      return;
    }

    if (fk.shooting || pen.shooting) return;

    const geom = pm === 'penalty' ? getPenaltyGeometry() : getFkGeometry();
    const ballScale = getCareerBallScale();
    const shooterScale = getCareerShooterScale();
    const bob = careerMove.keys.size > 0 ? Math.sin(careerMove.walkPhase) * (isOneVOne ? 4.4 : 3.2) : 0;
    const lean = careerMove.strafeDir * (isOneVOne ? 5 : 3.5);
    const shooterOffsetX = Math.round(118 * shooterScale);
    const shooterBottom = -28 + careerMove.depth * (pm === 'penalty' ? 88 : isOneVOne ? 128 : 114);
    const shadowBlur = Math.round(18 * shooterScale);
    const dribbleRoll = isOneVOne ? (careerMove.walkPhase * 28).toFixed(1) : '0';

    el.shooterAvatar.style.left = `${Math.round(geom.ballStartX - shooterOffsetX)}px`;
    el.shooterAvatar.style.bottom = `${shooterBottom.toFixed(1)}px`;
    el.shooterAvatar.style.transform = `translateY(${bob.toFixed(1)}px) scale(${shooterScale.toFixed(3)}) rotate(${lean.toFixed(1)}deg)`;
    el.shooterAvatar.style.filter = `drop-shadow(0 ${Math.round(12 * shooterScale)}px ${shadowBlur}px rgba(0, 0, 0, 0.7))`;

    el.fkBall.style.left = `${geom.ballStartX}px`;
    el.fkBall.style.top = `${geom.ballStartY}px`;
    el.fkBall.style.transform = `translate(-50%, -50%) scale(${ballScale.toFixed(3)}) rotate(${dribbleRoll}deg)`;

    const distM = getCareerDistanceMeters();
    const achieved = pm === 'target' ? tgt.hits : pm === 'penalty' ? pen.goals : fk.goals;
    if (fk.mode === 'onevone') {
      el.fkDistanceBadge.textContent = `⚡ 1v1 KARŞI KARŞIYA • ${distM}m • GOL: ${fk.goals}/${fk.totalShots}`;
    } else {
      const stage = getCurrentCareerStage();
      el.fkDistanceBadge.textContent = isOneVOne
        ? `⚡ 1v1 KARŞI KARŞIYA • ${distM}m • GOL: ${achieved}/${stage.targetCount}`
        : `🏆 AŞAMA ${stage.id}/${CAREER_STAGES.length} • ${distM}m • GÖREV: ${achieved}/${stage.targetCount}`;
    }

    if (redrawCanvas) {
      if (pm === 'penalty') drawPenaltyFxFrame(null);
      else drawFkFxFrame(null);
    }
  }

  function stopCareerMoveLoop() {
    if (careerMove.rafId) cancelAnimationFrame(careerMove.rafId);
    careerMove.rafId = null;
    careerMove.lastTs = 0;
    careerMove.keys.clear();
  }

  function startCareerMoveLoop() {
    stopCareerMoveLoop();
    if (!fk.active || !isFreeMoveMode()) return;

    const step = (now) => {
      if (!fk.active || !isFreeMoveMode()) {
        careerMove.rafId = null;
        return;
      }
      const dt = careerMove.lastTs ? Math.min(0.05, (now - careerMove.lastTs) / 1000) : 0.016;
      careerMove.lastTs = now;

      const summaryHidden = el.matchSummary.classList.contains('hidden');
      const pm = getActivePlayMode();
      const canMove =
        summaryHidden &&
        (pm === 'keeper' ? gk.phase === 'prepare' && !gk.doveZone : !fk.shooting && !pen.shooting);

      if (canMove && careerMove.keys.size > 0) {
        let dx = 0;
        let dz = 0;
        if (careerMove.keys.has('KeyA')) dx -= 1;
        if (careerMove.keys.has('KeyD')) dx += 1;
        if (careerMove.keys.has('KeyW')) dz += 1;
        if (careerMove.keys.has('KeyS')) dz -= 1;

        if (dx !== 0 || dz !== 0) {
          const len = Math.hypot(dx, dz) || 1;
          const agilityMult = pm === 'onevone' ? 1 + state.upgrades.reflex * 0.05 : 1;
          const speedX = (pm === 'keeper' ? 0.65 : pm === 'onevone' ? 0.52 : 0.44) * agilityMult;
          const speedZ = (pm === 'keeper' ? 0.85 : pm === 'onevone' ? 0.62 : 0.72) * agilityMult;
          careerMove.xNorm = Math.max(0.16, Math.min(0.84, careerMove.xNorm + (dx / len) * speedX * dt));
          careerMove.depth = Math.max(0, Math.min(0.95, careerMove.depth + (dz / len) * speedZ * dt));
          careerMove.walkPhase += dt * (pm === 'onevone' ? 16 : 13);
          careerMove.strafeDir = dx;
          applyCareer3DVisuals(true);
        }
      } else if (canMove) {
        careerMove.strafeDir *= 0.8;
        applyCareer3DVisuals(false);
      }

      if (canMove && pm === 'onevone') {
        updateOneVOneKeeper(dt);
      } else if (canMove && (pm === 'freekick' || pm === 'target')) {
        updateCareerDynamicWall(dt, false);
      }

      careerMove.rafId = requestAnimationFrame(step);
    };

    careerMove.rafId = requestAnimationFrame(step);
  }

  function isPenaltyPlayMode() {
    return getActivePlayMode() === 'penalty';
  }

  function isKeeperPlayMode() {
    return getActivePlayMode() === 'keeper';
  }

  function isTargetPlayMode() {
    return getActivePlayMode() === 'target';
  }

  function getTimedBest(dur = ta.duration, sub = ta.subMode) {
    return Number(localStorage.getItem(`superArenaTimedBest_${sub}_${dur}`) || 0);
  }

  function saveTimedBest(dur, val, sub = ta.subMode) {
    localStorage.setItem(`superArenaTimedBest_${sub}_${dur}`, String(val));
  }

  function formatTimedClock(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function syncTimedDurationPills() {
    if (el.setupTimerPills) {
      el.setupTimerPills.querySelectorAll('.setup-pill').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.duration) === ta.duration);
      });
    }
    if (el.timedDurationPills) {
      el.timedDurationPills.querySelectorAll('.env-pill').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.duration) === ta.duration);
      });
    }
    if (el.setupSubmodePills) {
      el.setupSubmodePills.querySelectorAll('.setup-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.submode === ta.subMode);
      });
    }
    if (el.timedSubmodePills) {
      el.timedSubmodePills.querySelectorAll('.env-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.submode === ta.subMode);
      });
    }
  }

  function stopTimedClock() {
    if (ta.intervalId) {
      clearInterval(ta.intervalId);
      ta.intervalId = null;
    }
    ta.running = false;
    ta.lastTickSec = -1;
    if (el.timedClockBadge) {
      el.timedClockBadge.classList.remove('urgent');
    }
  }

  function startTimedClock() {
    stopTimedClock();
    ta.remainingMs = ta.duration * 1000;
    ta.endTimeMs = Date.now() + ta.remainingMs;
    ta.running = true;
    ta.lastTickSec = ta.duration;

    if (el.timedClockText) el.timedClockText.textContent = formatTimedClock(ta.remainingMs);
    if (el.timedClockBadge) {
      el.timedClockBadge.classList.remove('hidden', 'urgent');
    }

    ta.intervalId = setInterval(() => {
      if (!fk.active || fk.mode !== 'timed' || !ta.running) {
        stopTimedClock();
        return;
      }
      const rem = Math.max(0, ta.endTimeMs - Date.now());
      ta.remainingMs = rem;
      const remSec = Math.ceil(rem / 1000);
      if (el.timedClockText) el.timedClockText.textContent = formatTimedClock(rem);

      if (remSec <= 10 && remSec > 0) {
        if (el.timedClockBadge) el.timedClockBadge.classList.add('urgent');
        el.pitchArena.classList.add('clutch-active');
        el.clutchBadge.textContent = `⏱️ SON ${remSec} SN • HIZLAN!`;
        el.clutchBadge.classList.remove('hidden');
        if (remSec !== ta.lastTickSec) {
          ta.lastTickSec = remSec;
          playTone(880, 0.055, 'triangle', 0.045, 760, 0);
        }
      }

      if (rem <= 0) {
        stopTimedClock();
        cancelPowerCharge();
        cancelAnimationFrame(fk.rafId);
        clearTimeout(fk.pendingTimeoutId);
        cancelAnimationFrame(pen.powerRafId);
        cancelAnimationFrame(pen.flightRafId);
        clearTimeout(pen.pendingTimeoutId);
        clearTimeout(gk.runupTimeoutId);
        clearTimeout(gk.kickTimeoutId);
        clearTimeout(gk.nextTimeoutId);
        cancelAnimationFrame(gk.rafId);
        gk.phase = 'idle';
        fk.shooting = true;
        pen.shooting = true;
        el.btnFkShoot.disabled = true;
        el.aimCrosshair.classList.add('hidden');
        playFinalWhistle();
        el.shotBanner.textContent = '⏱️ SÜRE DOLDU!';
        el.shotBanner.className = 'shot-banner post';
        finishMatch();
      }
    }, 100);
  }

  function setTimedDuration(durSec, restartIfActive = false) {
    const validDur = Number(durSec) === 60 ? 60 : 45;
    if (ta.duration === validDur && !restartIfActive) return;
    playClick();
    ta.duration = validDur;
    syncTimedDurationPills();
    if (restartIfActive && fk.active && fk.mode === 'timed') {
      setArenaMode('timed', true);
    }
  }

  function setTimedSubMode(subMode, restartIfActive = false) {
    if (!TIMED_SUBMODE_META[subMode]) return;
    if (ta.subMode === subMode && !restartIfActive) return;
    playClick();
    ta.subMode = subMode;
    syncTimedDurationPills();
    if (restartIfActive && fk.active && fk.mode === 'timed') {
      setArenaMode('timed', true);
    }
  }

  /* ----- 2 KİŞİLİK KAPIŞMA (PASS & PLAY: SIRAYLA 5'ER ŞUT) ----- */
  const vs = {
    subMode: 'freekick', // 'freekick' | 'penalty'
    p2TeamId: 'gs',
    p2Name: localStorage.getItem('superArenaVersusP2Name') || '',
    turn: 0, // 0 = 1. Oyuncu, 1 = 2. Oyuncu
    totalShotsPerPlayer: 5,
    p1: { shots: 0, goals: 0, results: [] },
    p2: { shots: 0, goals: 0, results: [] }
  };

  function getDefaultRivalTeamId(teamId) {
    const order = ['bjk', 'gs', 'fb', 'ts'];
    return order.find((id) => id !== teamId) || 'gs';
  }

  function getP2Team() {
    return TEAMS[vs.p2TeamId] || TEAMS.gs;
  }

  function getP2DisplayName() {
    const cleaned = (vs.p2Name || '')
      .replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ0-9 .\-]/g, '')
      .trim()
      .slice(0, 14);
    return cleaned || '2. Oyuncu';
  }

  function getP2UpperName() {
    return getP2DisplayName().toLocaleUpperCase('tr-TR');
  }

  function setVersusP2Name(rawVal) {
    const sanitized = String(rawVal || '')
      .replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ0-9 .\-]/g, '')
      .slice(0, 14);
    vs.p2Name = sanitized;
    try {
      localStorage.setItem('superArenaVersusP2Name', sanitized.trim());
    } catch (_) {}
    if (el.setupP2Name && document.activeElement !== el.setupP2Name) {
      el.setupP2Name.value = sanitized;
    }
    if (el.versusP2Name && document.activeElement !== el.versusP2Name) {
      el.versusP2Name.value = sanitized;
    }
    if (fk.active && fk.mode === 'versus') {
      renderVersusHud();
      if (vs.turn === 1) {
        const curP = getVersusActivePlayer();
        const pTeam = getP2Team();
        const p2Upper = getP2UpperName();
        if (isPenaltyPlayMode()) {
          el.fkDistanceBadge.textContent = `⚔️ ${p2Upper} (${pTeam.short}) • PENALTI ${curP.shots + 1}/${vs.totalShotsPerPlayer}`;
        } else {
          const lvl = getFkLevelConfig();
          el.fkDistanceBadge.textContent = `⚔️ ${p2Upper} (${pTeam.short}) • ${lvl.distance}m • ŞUT ${curP.shots + 1}/${vs.totalShotsPerPlayer}`;
        }
        renderShooterPose('normal');
      }
    }
  }

  function getVersusActivePlayer() {
    return vs.turn === 0 ? vs.p1 : vs.p2;
  }

  function getVersusWinRecord() {
    try {
      const parsed = JSON.parse(localStorage.getItem('superArenaVersusWins') || '{}');
      return { p1: Number(parsed.p1 || 0), p2: Number(parsed.p2 || 0), draw: Number(parsed.draw || 0) };
    } catch (_) {
      return { p1: 0, p2: 0, draw: 0 };
    }
  }

  function saveVersusWinRecord(rec) {
    try {
      localStorage.setItem('superArenaVersusWins', JSON.stringify(rec));
    } catch (_) {}
  }

  function syncVersusPills() {
    if (el.setupVersusSubmodePills) {
      el.setupVersusSubmodePills.querySelectorAll('.setup-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.vsSubmode === vs.subMode);
      });
    }
    if (el.versusSubmodePills) {
      el.versusSubmodePills.querySelectorAll('.env-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.vsSubmode === vs.subMode);
      });
    }
    if (el.setupP2TeamPills) {
      el.setupP2TeamPills.querySelectorAll('.setup-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.p2Team === vs.p2TeamId);
      });
    }
    if (el.versusP2TeamPills) {
      el.versusP2TeamPills.querySelectorAll('.env-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.p2Team === vs.p2TeamId);
      });
    }
    if (el.setupP2Name && document.activeElement !== el.setupP2Name) {
      el.setupP2Name.value = vs.p2Name;
    }
    if (el.versusP2Name && document.activeElement !== el.versusP2Name) {
      el.versusP2Name.value = vs.p2Name;
    }
  }

  function setVersusSubMode(subMode, restartIfActive = false) {
    const valid = subMode === 'penalty' ? 'penalty' : 'freekick';
    if (vs.subMode === valid && !restartIfActive) return;
    playClick();
    vs.subMode = valid;
    syncVersusPills();
    if (restartIfActive && fk.active && fk.mode === 'versus') {
      setArenaMode('versus', true);
    }
  }

  function setVersusP2Team(teamId, restartIfActive = false) {
    if (!TEAMS[teamId]) return;
    if (vs.p2TeamId === teamId && !restartIfActive) return;
    playClick();
    vs.p2TeamId = teamId;
    syncVersusPills();
    if (restartIfActive && fk.active && fk.mode === 'versus') {
      renderVersusHud();
      renderShooterPose('normal');
    }
  }

  function renderVersusHud() {
    if (!el.versusHud) return;
    const p1Team = getTeam();
    const p2Team = getP2Team();
    const p2Upper = getP2UpperName();
    const p1Rem = Math.max(0, vs.totalShotsPerPlayer - vs.p1.shots);
    const p2Rem = Math.max(0, vs.totalShotsPerPlayer - vs.p2.shots);

    el.vsP1Team.textContent = p1Team.short;
    el.vsP2Team.textContent = p2Team.short;
    el.vsP1Name.textContent = `1. OYUNCU (${formatPlayerName(state.name).slice(0, 8)})`;
    el.vsP2Name.textContent = `${p2Upper} (${p2Team.name})`;
    el.vsP1Rem.textContent = `Kalan: ${p1Rem}`;
    el.vsP2Rem.textContent = `Kalan: ${p2Rem}`;
    el.vsP1Score.textContent = String(vs.p1.goals);
    el.vsP2Score.textContent = String(vs.p2.goals);

    el.vsP1Card.classList.toggle('active', vs.turn === 0);
    el.vsP2Card.classList.toggle('active', vs.turn === 1);
    el.vsTurnPill.textContent = vs.turn === 0 ? `⚔️ 1. OYUNCU SIRASI (${p1Team.short})` : `⚔️ ${p2Upper} SIRASI (${p2Team.short})`;
    el.vsTurnPill.classList.toggle('p2-turn', vs.turn === 1);
    el.vsRoundSub.textContent = `${vs.subMode === 'penalty' ? 'Penaltı' : 'Frikik'} • ${vs.totalShotsPerPlayer}'er Şut`;

    const buildDots = (results) =>
      Array.from({ length: vs.totalShotsPerPlayer }, (_, i) => {
        const r = results[i];
        const cls = r === true ? 'goal' : r === false ? 'miss' : '';
        return `<span class="match-dot ${cls}"></span>`;
      }).join('');

    el.vsP1Dots.innerHTML = buildDots(vs.p1.results);
    el.vsP2Dots.innerHTML = buildDots(vs.p2.results);

    // Üst skor tabelasını da senkron tut
    el.matchGoals.textContent = `${vs.p1.goals} - ${vs.p2.goals}`;
    el.matchShotNum.textContent = vs.turn === 0 ? '1. OYUNCU' : p2Upper;
  }

  function isFreeKickLikeMode() {
    const pm = getActivePlayMode();
    return pm === 'freekick' || pm === 'target' || pm === 'onevone';
  }

  function renderTargetRings() {
    const idx = fk.mode === 'timed' ? ta.shots : tgt.shotIndex;
    const round = TARGET_ROUNDS[idx % TARGET_ROUNDS.length];
    tgt.activeTargets = round.targets.map((id) => TARGET_CORNERS[id]).filter(Boolean);
    el.goalTargetsLayer.innerHTML = tgt.activeTargets
      .map(
        (t) => `
          <div class="goal-target ${t.cls}" data-target-id="${t.id}" style="left:${t.relX * 100}%; top:${t.relY * 100}%;">
            <span class="target-pts-pill">${t.label} • +${t.pts}</span>
          </div>
        `
      )
      .join('');
  }

  function findHitTarget(arrivalRelX, arrivalRelY, geom) {
    if (!tgt.activeTargets.length) return null;
    const hitX = arrivalRelX * geom.gw;
    const hitY = arrivalRelY * geom.gh;
    const hitRadius = Math.max(44, geom.gw * 0.105) + state.upgrades.curve * 3.5;
    let bestHit = null;
    let bestDist = Infinity;
    tgt.activeTargets.forEach((t) => {
      const tx = t.relX * geom.gw;
      const ty = t.relY * geom.gh;
      const d = Math.hypot(hitX - tx, hitY - ty);
      if (d <= hitRadius && d < bestDist) {
        bestDist = d;
        bestHit = t;
      }
    });
    return bestHit;
  }

  function getFkSpot() {
    if (isTargetPlayMode()) {
      const idx = fk.mode === 'timed' ? ta.shots : tgt.shotIndex;
      return TARGET_ROUNDS[idx % TARGET_ROUNDS.length];
    }
    if (fk.mode === 'versus') {
      const curP = getVersusActivePlayer();
      return FK_SPOTS[curP.shots % FK_SPOTS.length];
    }
    const idx = fk.mode === 'timed' ? ta.shots : fk.shotIndex;
    return FK_SPOTS[idx % FK_SPOTS.length];
  }

  function getFkLevelConfig() {
    if (fk.mode === 'onevone') {
      return {
        ...FK_LEVELS[0],
        distance: getCareerDistanceMeters(),
        ballYFactor: 0.85 - careerMove.depth * 0.23,
        ballStartScale: getCareerBallScale()
      };
    }
    if (fk.mode === 'career') {
      const stage = getCurrentCareerStage();
      const base =
        stage.subMode === 'target'
          ? TARGET_LEVEL_CFG
          : stage.subMode === 'onevone'
            ? FK_LEVELS[stage.id >= 6 ? 2 : 0]
            : FK_LEVELS[Math.min(FK_LEVELS.length - 1, stage.id >= 5 ? 2 : stage.id >= 3 ? 1 : 0)];
      return {
        ...base,
        distance: getCareerDistanceMeters(),
        ballYFactor: 0.85 - careerMove.depth * 0.23,
        ballStartScale: getCareerBallScale()
      };
    }
    if (fk.mode === 'versus') {
      const curP = getVersusActivePlayer();
      const idx = Math.min(FK_LEVELS.length - 1, Math.max(0, curP.goals));
      return FK_LEVELS[idx];
    }
    if (fk.mode === 'timed') {
      if (ta.subMode === 'target') return TIMED_LEVEL_CFG;
      const idx = Math.min(FK_LEVELS.length - 1, Math.floor(ta.goals / 2));
      return FK_LEVELS[idx];
    }
    if (fk.mode === 'target') {
      return TARGET_LEVEL_CFG;
    }
    const idx = Math.min(FK_LEVELS.length - 1, Math.max(0, fk.goals));
    return FK_LEVELS[idx];
  }

  function buildWallDefenderSVG(jerseyColor, trimColor, num, hairColor) {
    return `
      <svg viewBox="0 0 90 220" xmlns="http://www.w3.org/2000/svg">
        <!-- Bacaklar & Çorap -->
        <rect x="24" y="138" width="14" height="58" rx="6" fill="#e5b895"/>
        <rect x="52" y="138" width="14" height="58" rx="6" fill="#e5b895"/>
        <rect x="24" y="160" width="14" height="36" rx="5" fill="${jerseyColor}"/>
        <rect x="52" y="160" width="14" height="36" rx="5" fill="${jerseyColor}"/>
        <rect x="24" y="166" width="14" height="5" fill="${trimColor}"/>
        <rect x="52" y="166" width="14" height="5" fill="${trimColor}"/>
        <!-- Krampon -->
        <ellipse cx="31" cy="200" rx="11" ry="6" fill="#111827"/>
        <ellipse cx="59" cy="200" rx="11" ry="6" fill="#111827"/>
        <!-- Şort -->
        <path d="M20 112 H70 L72 146 H48 L45 130 L42 146 H18 Z" fill="#111827"/>
        <!-- Gövde & Kollar (barajda önü koruyan duruş) -->
        <path d="M16 56 L30 50 H60 L74 56 L82 96 L68 102 L68 115 H22 L22 102 L8 96 Z" fill="${jerseyColor}" stroke="rgba(0,0,0,0.3)" stroke-width="2"/>
        <path d="M31 50 L45 62 L59 50" fill="none" stroke="${trimColor}" stroke-width="4"/>
        <!-- Eller önde çapraz -->
        <path d="M22 92 L40 112 L50 112 L68 92" fill="none" stroke="#e5b895" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="45" y="88" text-anchor="middle" fill="${trimColor}" font-family="'Oswald', sans-serif" font-size="18" font-weight="700">${num}</text>
        <!-- Kafa -->
        <rect x="38" y="40" width="14" height="14" fill="#d4a07a"/>
        <circle cx="45" cy="28" r="16" fill="#e5b895"/>
        <path d="M29 26 C29 10, 61 10, 61 26 C55 19, 35 19, 29 26 Z" fill="${hairColor}"/>
        <circle cx="39" cy="29" r="2" fill="#111318"/>
        <circle cx="51" cy="29" r="2" fill="#111318"/>
        <line x1="40" y1="36" x2="50" y2="36" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }

  function renderDefensiveWall() {
    const kit = getKit();
    const lvl = getFkLevelConfig();
    // Kullanıcının formasıyla çakışmayan zıt baraj forması seç
    const isLightOrYellow = ['#f8fafc', '#facc15', '#a3e635'].includes(kit.primary.toLowerCase());
    const wallJersey = isLightOrYellow ? '#334155' : '#f1f5f9';
    const wallTrim = isLightOrYellow ? '#fb923c' : '#1e293b';
    const hairs = ['#18181b', '#3f2a1d', '#0f172a', '#4b3621', '#27272a'];
    const nums = lvl.wallNums;

    el.defensiveWall.classList.remove('level-1', 'level-2', 'level-3', 'wall-shuffle', 'wall-shuffle-fast');
    el.defensiveWall.classList.add(`level-${lvl.level}`);
    if (lvl.wallMoveClass) {
      el.defensiveWall.classList.add(lvl.wallMoveClass);
    }

    el.defensiveWall.innerHTML = nums
      .map(
        (n, i) => `
          <div class="wall-player">
            ${buildWallDefenderSVG(wallJersey, wallTrim, n, hairs[i % hairs.length])}
          </div>
        `
      )
      .join('');
  }

  function getFkGeometry() {
    const arenaRect = el.pitchArena.getBoundingClientRect();
    const goalRect = el.goalFrame.getBoundingClientRect();
    const wallRect = el.defensiveWall.getBoundingClientRect();
    const spot = getFkSpot();
    const lvl = getFkLevelConfig();

    const W = arenaRect.width || 960;
    const H = arenaRect.height || 500;
    const gx0 = goalRect.left - arenaRect.left;
    const gy0 = goalRect.top - arenaRect.top;
    const gw = goalRect.width || 440;
    const gh = goalRect.height || 158;
    const gx1 = gx0 + gw;
    const gy1 = gy0 + gh;

    const ballStartX = isFreeMoveMode() ? W * careerMove.xNorm : W * spot.ballX;
    const ballStartY = isFreeMoveMode() ? H * (0.85 - careerMove.depth * 0.23) : H * lvl.ballYFactor;

    const wx0 = wallRect.left - arenaRect.left;
    const wy0 = wallRect.top - arenaRect.top;
    const ww = wallRect.width || 174;
    const wh = wallRect.height || 122;

    return { W, H, gx0, gy0, gx1, gy1, gw, gh, ballStartX, ballStartY, wx0, wy0, ww, wh, lvl };
  }

  // 3D Kıvrımlı Frikik Yörünge Fonksiyonu: t in [0..1]
  function evaluateShotPoint(t, geom, params) {
    const { gx0, gy0, gw, gh, ballStartX, ballStartY, lvl } = geom;
    const goalCenterX = gx0 + gw * 0.5;
    const distScale = lvl ? 1 + (lvl.distance - 20) * 0.022 : 1;

    // Hedef nokta (kale düzleminde)
    const rawTargetX = goalCenterX + (params.dir / 100) * (gw * 0.5);

    // Dinamik güç fiziği:
    // < 32%: cılız (top yerçekimine yenik düşer, alçak kalır)
    // 50-78%: yeşil bölge (sert, isabetli, tam hedefe gider)
    // > 88%: aşırı güç (üstten auta fırlar!)
    let powerHeightOffset = 0;
    if (params.power < 32) {
      powerHeightOffset = -(32 - params.power) * 1.65;
    } else if (params.power > 88) {
      powerHeightOffset = 28 + (params.power - 88) * 3.8;
    } else if (params.power > 78) {
      powerHeightOffset = (params.power - 78) * 1.15;
    } else if (params.power < 50) {
      powerHeightOffset = -(50 - params.power) * 0.35;
    }

    const effectiveHeight = Math.max(4, params.height + powerHeightOffset);
    // Rüzgarın hafif ve kontrollü aerodinamik yatay/dikey sapma etkisi
    const windForce = getWindForce();
    const windEndDriftPx = windForce * (gw * 0.072) * distScale;
    const windMidBowPx = windForce * (gw * 0.024) * distScale;
    const windVertLiftPx = (wind.speedKmh / 25) * wind.yBias * 12 * distScale;
    const targetY = gy0 + gh - (effectiveHeight / 100) * gh - windVertLiftPx;

    // Magnus falso: barajın üstünden veya yanından havada belirgin kavis (Falso geliştirmesi etki eder)
    const curveUpgradeMult = 1 + state.upgrades.curve * 0.06;
    const curvePowerScale = (0.45 + (params.power / 100) * 0.72) * distScale * curveUpgradeMult;
    const bowPx = -(params.curve / 100) * (gw * 0.4) * curvePowerScale;
    const endDriftPx = (params.curve / 100) * 15 * (params.power / 100);
    const finalX = rawTargetX + endDriftPx + windEndDriftPx;

    // Yükseklik yayı (cılızda alçak, güçlüde yüksek)
    const weakArcFactor = params.power < 32 ? 0.52 : 0.78 + (params.power / 100) * 0.28;
    const arcLift = (32 + (params.height / 100) * 58) * weakArcFactor * distScale;

    const x = ballStartX + (finalX - ballStartX) * t + (bowPx + windMidBowPx) * Math.sin(Math.PI * t);
    const groundY = ballStartY + (gy0 + gh - ballStartY) * t;
    const linearY = ballStartY + (targetY - ballStartY) * t;
    const y = linearY - arcLift * Math.sin(Math.PI * t);
    const startScale = lvl ? lvl.ballStartScale : 1;
    const scale = startScale - (startScale - 0.44) * t;

    return { x, y, groundY, scale, finalX, targetY };
  }

  /* ----- DİNAMİK GÜÇ BARI (POWER BAR), DİREK ÇARPMASI & AĞ YUMUŞAMA FİZİĞİ ----- */
  function updateShotPowerHud(powerVal) {
    const p = Math.max(0, Math.min(100, Math.round(powerVal)));
    el.shotPowerFill.style.width = `${p}%`;
    el.shotPowerMarker.style.left = `${p}%`;
    el.shotPowerPct.textContent = `${p}%`;

    let tagText = 'ORTA GÜÇ';
    let tagCls = '';
    if (p < 32) {
      tagText = 'CILIZ ŞUT';
      tagCls = 'weak';
    } else if (p >= 50 && p <= 78) {
      tagText = 'YEŞİL • SERT & İSABETLİ!';
      tagCls = 'sweet';
    } else if (p > 88) {
      tagText = 'AŞIRI GÜÇ • AUT RİSKİ!';
      tagCls = 'over';
    } else if (p > 78) {
      tagText = 'ÇOK SERT';
      tagCls = 'hot';
    }
    el.shotPowerZoneTag.textContent = tagText;
    el.shotPowerZoneTag.className = `shot-power-zone-tag ${tagCls}`;

    if (isFreeKickLikeMode()) {
      fk.power = Math.max(10, p);
      el.fkPower.value = String(Math.max(Number(el.fkPower.min || 10), Math.min(100, fk.power)));
      el.fkPowerVal.textContent = `${fk.power}%`;
      drawFkFxFrame(null);
    } else if (isPenaltyPlayMode()) {
      pen.power = p;
      el.penPowerIndicator.style.left = `${p}%`;
      drawPenaltyFxFrame(null);
    }
  }

  function cancelPowerCharge() {
    if (shotCharge.rafId) cancelAnimationFrame(shotCharge.rafId);
    shotCharge.active = false;
    shotCharge.mode = null;
    shotCharge.rafId = null;
    shotCharge.viaSpace = false;
    shotCharge.peakHoldStart = 0;
    el.shotPowerHud.classList.add('hidden');
    el.btnFkShoot.classList.remove('charging');
  }

  function startPowerCharge(mode, clientX = 0, viaSpace = false) {
    if (!fk.active || !el.matchSummary.classList.contains('hidden')) return;
    if (fk.mode === 'timed' && !ta.running) return;
    if (mode === 'freekick' && (!isFreeKickLikeMode() || fk.shooting)) return;
    if (mode === 'penalty' && (!isPenaltyPlayMode() || pen.shooting)) return;
    if (shotCharge.active) return;

    shotCharge.active = true;
    shotCharge.mode = mode;
    shotCharge.power = 12;
    shotCharge.startTime = performance.now();
    shotCharge.startClientX = clientX;
    shotCharge.peakHoldStart = 0;
    shotCharge.viaSpace = viaSpace;

    el.shotPowerHud.classList.remove('hidden');
    if (mode === 'freekick') {
      el.btnFkShoot.classList.add('charging');
    }
    updateShotPowerHud(shotCharge.power);

    const tickCharge = (now) => {
      const modeMatches =
        mode === 'freekick' ? isFreeKickLikeMode() : mode === 'penalty' ? isPenaltyPlayMode() : fk.mode === mode;
      if (!shotCharge.active || !fk.active || !modeMatches) {
        cancelPowerCharge();
        return;
      }
      const elapsedSec = (now - shotCharge.startTime) / 1000;
      const nextPower = Math.min(100, 12 + elapsedSec * 82);
      shotCharge.power = nextPower;
      updateShotPowerHud(nextPower);

      if (nextPower >= 100) {
        if (!shotCharge.peakHoldStart) shotCharge.peakHoldStart = now;
        // 100%'de 320ms fazla basılı tutulursa otomatik aşırı güçlü şut çıkar
        if (now - shotCharge.peakHoldStart >= 320) {
          releasePowerCharge();
          return;
        }
      }
      shotCharge.rafId = requestAnimationFrame(tickCharge);
    };

    shotCharge.rafId = requestAnimationFrame(tickCharge);
  }

  function releasePowerCharge() {
    if (!shotCharge.active) return;
    const mode = shotCharge.mode;
    const finalPower = Math.max(10, Math.min(100, Math.round(shotCharge.power)));
    cancelPowerCharge();

    if (mode === 'freekick' && isFreeKickLikeMode() && !fk.shooting) {
      fk.power = finalPower;
      el.fkPower.value = String(Math.max(Number(el.fkPower.min || 10), Math.min(100, finalPower)));
      el.fkPowerVal.textContent = `${finalPower}%`;
      shootFreeKick();
    } else if (mode === 'penalty' && isPenaltyPlayMode() && !pen.shooting) {
      pen.power = finalPower;
      el.penPowerIndicator.style.left = `${finalPower}%`;
      executePenaltyShot(finalPower, pen.curve);
    }
  }

  function showPostCallout(x, y, text = '💥 DİREK!') {
    const arenaRect = el.pitchArena.getBoundingClientRect();
    const clampedX = Math.max(68, Math.min((arenaRect.width || 960) - 68, x));
    const clampedY = Math.max(36, Math.min((arenaRect.height || 500) - 60, y));
    el.postCallout.textContent = text;
    el.postCallout.style.left = `${clampedX}px`;
    el.postCallout.style.top = `${clampedY}px`;
    el.postCallout.classList.add('hidden');
    void el.postCallout.offsetWidth;
    el.postCallout.classList.remove('hidden');
  }

  function evaluatePostCollision(finalX, targetY, geom) {
    const { gx0, gx1, gy0, gy1 } = geom;

    // Sol direk
    if (Math.abs(finalX - gx0) <= 13 && targetY >= gy0 - 10 && targetY <= gy1) {
      const inner = finalX >= gx0 + 1;
      return {
        hit: true,
        inner,
        side: 'left',
        impactX: inner ? gx0 + 2 : gx0 - 2,
        impactY: Math.max(gy0 + 5, Math.min(gy1 - 6, targetY))
      };
    }

    // Sağ direk
    if (Math.abs(finalX - gx1) <= 13 && targetY >= gy0 - 10 && targetY <= gy1) {
      const inner = finalX <= gx1 - 1;
      return {
        hit: true,
        inner,
        side: 'right',
        impactX: inner ? gx1 - 2 : gx1 + 2,
        impactY: Math.max(gy0 + 5, Math.min(gy1 - 6, targetY))
      };
    }

    // Üst direk
    if (Math.abs(targetY - gy0) <= 11 && finalX >= gx0 - 8 && finalX <= gx1 + 8) {
      const inner = targetY >= gy0 + 1;
      return {
        hit: true,
        inner,
        side: 'top',
        impactX: Math.max(gx0 + 8, Math.min(gx1 - 8, finalX)),
        impactY: inner ? gy0 + 2 : gy0 - 2
      };
    }

    return { hit: false, inner: false, side: null };
  }

  // Ağlara giden toplarda ani durma yerine yan ağ / tavan ağı yumuşama ve durulma fiziği
  function animateNetSettle(originPt, geom, mode, arrivalRelX, arrivalRelY) {
    const { gx0, gx1, gy0, gy1 } = geom;
    el.goalFrame.classList.remove('net-shake', 'net-shake-left', 'net-shake-right', 'net-shake-top');

    let settleTargetX = originPt.x;
    let settleTargetY = Math.min(gy1 - 12, originPt.y + 42);
    let pocketLiftY = 0;

    if (arrivalRelY < 0.36) {
      // Tavan ağı hissi: önce üst ağ cebine hafif yükselip yumuşakça çime iner
      el.goalFrame.classList.add('net-shake-top');
      pocketLiftY = -12;
      settleTargetX = originPt.x + (arrivalRelX < 0.5 ? 10 : -10);
      settleTargetY = Math.min(gy1 - 12, gy0 + (gy1 - gy0) * 0.82);
    } else if (arrivalRelX < 0.32) {
      // Sol yan ağ hissi: sol yan ağa gömülüp aşağı yumuşakça kayar
      el.goalFrame.classList.add('net-shake-left');
      settleTargetX = Math.max(gx0 + 14, originPt.x - 10);
      settleTargetY = Math.min(gy1 - 10, originPt.y + 48);
    } else if (arrivalRelX > 0.68) {
      // Sağ yan ağ hissi: sağ yan ağa gömülüp aşağı yumuşakça kayar
      el.goalFrame.classList.add('net-shake-right');
      settleTargetX = Math.min(gx1 - 14, originPt.x + 10);
      settleTargetY = Math.min(gy1 - 10, originPt.y + 48);
    } else {
      // Arka ağ hissi: yumuşak sönümleme
      el.goalFrame.classList.add('net-shake');
      settleTargetY = Math.min(gy1 - 10, originPt.y + 38);
    }

    const startTime = performance.now();
    const dur = 640;

    const tickSettle = (now) => {
      if (!fk.active || getActivePlayMode() !== mode) return;
      const p = Math.min(1, (now - startTime) / dur);
      // Yumuşak sönümlenen eğri (easeOutCubic)
      const easeX = 1 - Math.pow(1 - p, 3);
      const easeDrop = p < 0.25 ? (p / 0.25) * 0.08 : 0.08 + 0.92 * (1 - Math.pow(1 - (p - 0.25) / 0.75, 2.2));
      const x = originPt.x + (settleTargetX - originPt.x) * easeX;
      const netPocket = pocketLiftY * Math.sin(Math.min(1, p * 2.4) * Math.PI);
      const smallBounce = p > 0.74 ? -Math.sin(((p - 0.74) / 0.26) * Math.PI) * 7 : 0;
      const y = originPt.y + (settleTargetY - originPt.y) * easeDrop + netPocket + smallBounce;
      const scale = Math.max(0.42, originPt.scale * (1 - 0.08 * easeX));

      el.fkBall.style.left = `${x}px`;
      el.fkBall.style.top = `${y}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${(p * 110).toFixed(1)}deg)`;

      const pt = { x, y, groundY: gy1 - 4, scale };
      if (mode === 'penalty') drawPenaltyFxFrame(pt);
      else drawFkFxFrame(pt);

      if (p < 1 || fk.confetti.length > 0) {
        if (mode === 'penalty') pen.flightRafId = requestAnimationFrame(tickSettle);
        else fk.rafId = requestAnimationFrame(tickSettle);
      }
    };

    if (mode === 'penalty') pen.flightRafId = requestAnimationFrame(tickSettle);
    else fk.rafId = requestAnimationFrame(tickSettle);
  }

  // İç direğe çarpan topun kaleye sekip ağlarda yumuşakça durulması
  function animatePostInGoal(postInfo, geom, mode, originPt, onGoalEnter) {
    playPostClang();
    el.goalFrame.classList.add('post-hit');
    showPostCallout(postInfo.impactX, postInfo.impactY, '💥 DİREK!');

    const { gx0, gx1, gy0, gy1 } = geom;
    let intoX = postInfo.impactX;
    let intoY = postInfo.impactY;
    if (postInfo.side === 'left') {
      intoX = gx0 + (gx1 - gx0) * 0.26;
      intoY = Math.min(gy1 - 24, postInfo.impactY + 26);
    } else if (postInfo.side === 'right') {
      intoX = gx1 - (gx1 - gx0) * 0.26;
      intoY = Math.min(gy1 - 24, postInfo.impactY + 26);
    } else {
      intoX = postInfo.impactX + (Math.random() - 0.5) * 26;
      intoY = gy0 + (gy1 - gy0) * 0.55;
    }

    const startTime = performance.now();
    const dur = 250;

    const tickRicochet = (now) => {
      if (!fk.active || getActivePlayMode() !== mode) return;
      const p = Math.min(1, (now - startTime) / dur);
      const x = postInfo.impactX + (intoX - postInfo.impactX) * p;
      const y = postInfo.impactY + (intoY - postInfo.impactY) * p;
      const scale = Math.max(0.44, originPt.scale * (1 - 0.05 * p));

      el.fkBall.style.left = `${x}px`;
      el.fkBall.style.top = `${y}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${(p * 240).toFixed(1)}deg)`;

      const pt = { x, y, groundY: gy1 - 4, scale };
      if (mode === 'penalty') drawPenaltyFxFrame(pt);
      else drawFkFxFrame(pt);

      if (p < 1) {
        if (mode === 'penalty') pen.flightRafId = requestAnimationFrame(tickRicochet);
        else fk.rafId = requestAnimationFrame(tickRicochet);
      } else {
        onGoalEnter(pt);
      }
    };

    if (mode === 'penalty') pen.flightRafId = requestAnimationFrame(tickRicochet);
    else fk.rafId = requestAnimationFrame(tickRicochet);
  }

  function syncFkCanvasSize() {
    const rect = el.pitchArena.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width));
    const cssH = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
    const pixelW = Math.round(cssW * dpr);
    const pixelH = Math.round(cssH * dpr);

    if (el.fkFxCanvas.width !== pixelW || el.fkFxCanvas.height !== pixelH) {
      el.fkFxCanvas.width = pixelW;
      el.fkFxCanvas.height = pixelH;
    }

    const ctx = el.fkFxCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    return { ctx, W: cssW, H: cssH, dpr };
  }

  function updateFkLabelsAndCrosshair() {
    const dirNum = Number(fk.dir);
    let dirLabel = 'Orta';
    if (dirNum <= -65) dirLabel = 'Sol Köşe';
    else if (dirNum < -18) dirLabel = 'Sol';
    else if (dirNum >= 65) dirLabel = 'Sağ Köşe';
    else if (dirNum > 18) dirLabel = 'Sağ';
    el.fkDirVal.textContent = dirLabel;

    el.fkHeightVal.textContent = `${Math.round(fk.height)}%`;

    const cNum = Number(fk.curve);
    let curveLabel = 'Düz ↑';
    if (cNum <= -20) curveLabel = `Sol Falso ↶ (${Math.abs(cNum)})`;
    else if (cNum >= 20) curveLabel = `Sağ Falso ↷ (${cNum})`;
    el.fkCurveVal.textContent = curveLabel;

    el.fkPowerVal.textContent = `${Math.round(fk.power)}%`;

    // Hızlı falso butonları aktiflik
    el.fkCurvePresets.querySelectorAll('.fk-mini-btn').forEach((btn) => {
      const preset = Number(btn.dataset.curve);
      const isAct =
        (preset < 0 && cNum <= -35) ||
        (preset === 0 && Math.abs(cNum) < 20) ||
        (preset > 0 && cNum >= 35);
      btn.classList.toggle('active', isAct);
    });

    // Kale üzerindeki hedef nişangahını konumlandır
    const relX = 50 + (fk.dir / 100) * 50;
    const relY = 100 - fk.height;
    el.aimCrosshair.style.left = `${Math.max(-6, Math.min(106, relX))}%`;
    el.aimCrosshair.style.top = `${Math.max(-10, Math.min(96, relY))}%`;
  }

  function willHitWallPreview(geom, params) {
    const pt = evaluateShotPoint(0.45, geom, params);
    const jumpTop = geom.wy0 - (geom.lvl ? geom.lvl.wallJumpPx : 24);
    const wallBottom = geom.wy0 + geom.wh;
    const hitX = pt.x >= geom.wx0 + 8 && pt.x <= geom.wx0 + geom.ww - 8;
    const hitY = pt.y >= jumpTop && pt.y <= wallBottom;
    return hitX && hitY;
  }

  function drawFkFxFrame(currentBall = null) {
    if (!fk.active) return;
    const { ctx, W, H } = syncFkCanvasSize();
    ctx.clearRect(0, 0, W, H);

    const geom = getFkGeometry();
    const team = getTeam();

    // 1. Şut öncesi canlı falsolu yörünge kılavuzu
    if (!fk.shooting) {
      const blocked = isOneVOnePlayMode() ? false : willHitWallPreview(geom, fk);
      ctx.save();
      ctx.beginPath();
      const steps = 28;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const p = evaluateShotPoint(t, geom, fk);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = blocked ? 'rgba(239, 68, 68, 0.78)' : 'rgba(245, 196, 81, 0.85)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 7]);
      ctx.stroke();

      // Yörünge boyunca perspektif noktalar
      ctx.setLineDash([]);
      for (let i = 3; i < steps; i += 4) {
        const t = i / steps;
        const p = evaluateShotPoint(t, geom, fk);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.2 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = blocked ? 'rgba(248, 113, 113, 0.9)' : '#ffffff';
        ctx.fill();
      }
      ctx.restore();

      // Topun yerdeki başlangıç gölgesi (Kariyer / 1v1 3D derinliğine göre ölçeklenir)
      const startShadowScale = isFreeMoveMode() ? getCareerBallScale() : 1;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        geom.ballStartX,
        geom.ballStartY + 15 * startShadowScale,
        17 * startShadowScale,
        6 * startShadowScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
      ctx.fill();
      if (isFreeMoveMode()) {
        const sScale = getCareerShooterScale();
        ctx.beginPath();
        ctx.ellipse(
          geom.ballStartX - 54 * sScale,
          geom.ballStartY + 24 * sScale,
          36 * sScale,
          10 * sScale,
          0,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(0, 0, 0, ${(0.44 - careerMove.depth * 0.14).toFixed(2)})`;
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Şut anında top izi (motion trail) ve yerdeki 3D gölge
    if (fk.trail.length > 1) {
      for (let i = 1; i < fk.trail.length; i++) {
        const prev = fk.trail[i - 1];
        const curr = fk.trail[i];
        const alpha = (i / fk.trail.length) * 0.75;
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.strokeStyle = team.accent;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(2, 11 * curr.scale * (i / fk.trail.length));
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    if (currentBall) {
      const heightAboveGround = Math.max(0, currentBall.groundY - currentBall.y);
      const shadowScale = Math.max(0.28, currentBall.scale * (1 - heightAboveGround / 280));
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(currentBall.x, currentBall.groundY + 6, 18 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.max(0.14, 0.48 - heightAboveGround / 320)})`;
      ctx.fill();
      ctx.restore();
    }

    // 3. Gol konfetileri
    if (fk.confetti.length > 0) {
      fk.confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.18;
        c.rot += c.vrot;
        c.life -= 0.015;
        if (c.life > 0) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = Math.max(0, c.life);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
          ctx.restore();
        }
      });
      fk.confetti = fk.confetti.filter((c) => c.life > 0);
    }
  }

  function spawnGoalConfetti(originX, originY) {
    const team = getTeam();
    const colors = [team.accent, team.accent2, '#f5c451', '#ffffff', '#22c55e'];
    for (let i = 0; i < 48; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 6.5;
      fk.confetti.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        size: 7 + Math.random() * 6,
        color: colors[i % colors.length],
        life: 1
      });
    }
  }

  function renderMatchDots() {
    if (fk.mode === 'timed' || fk.mode === 'versus') {
      el.matchDots.innerHTML = '';
      return;
    }
    const pm = getActivePlayMode();
    const activeData = pm === 'target' ? tgt : pm === 'keeper' ? gk : pm === 'penalty' ? pen : fk;
    el.matchDots.innerHTML = Array.from({ length: activeData.totalShots }, (_, i) => {
      const res = activeData.results[i];
      const cls = res === true ? 'goal' : res === false ? 'miss' : '';
      return `<span class="match-dot ${cls}"></span>`;
    }).join('');
  }

  /* ----- TAKIM RENKLİ GOL KUTLAMA BANNERİ & SES BUTONU SENKRONİZASYONU ----- */
  const TEAM_GOAL_CHANTS = {
    bjk: 'KARTAL GOLÜ • TÜPRAŞ STADYUMU AYAKTA!',
    fb: 'SARI-LACİVERT COŞKU • KADIKÖY İNLİYOR!',
    gs: 'ASLAN KÜKREDİ • ALİ SAMİ YEN AYAKTA!',
    ts: 'BORDO-MAVİ FIRTINA • PAPARA PARK COŞUYOR!'
  };

  let goalBannerFadeTimeoutId = null;
  let goalBubblesCleanTimeoutId = null;

  function spawnGoalCrowdBubbles(opts = {}) {
    clearTimeout(goalBubblesCleanTimeoutId);
    const isVsP2 = fk.mode === 'versus' && vs.turn === 1;
    const team = opts.team || (isVsP2 ? getP2Team() : getTeam());
    const isClutch = Boolean(opts.isClutch);
    const clutchPrefix = opts.clutchLabel || clutchState.minute;
    const mainText = isClutch ? `${clutchPrefix} MÜKEMMEL GOL! 🔥` : 'MÜKEMMEL GOL! ⚽';
    const sideText = isClutch ? `${clutchPrefix} MÜKEMMEL GOL! ${team.short}!` : `MÜKEMMEL GOL! ${team.short}! 🔥`;
    const topText = isClutch ? `${clutchPrefix} MÜKEMMEL GOL! 🙌` : 'MÜKEMMEL GOL! 🙌';
    const clutchCls = isClutch ? 'clutch-goal' : '';

    const chants = [
      { left: '3.5%', top: '20%', rot: '-2.2deg', tail: '', tag: '📣 MARATON TRİBÜNÜ', text: mainText },
      { right: '3.5%', top: '18%', rot: '2deg', tail: 'tail-right', tag: '📢 KALE ARKASI', text: sideText },
      { left: '16%', top: '8%', rot: '1deg', tail: '', tag: '🎉 ÜST TRİBÜN', text: topText }
    ];
    el.crowdBubblesLayer.innerHTML = chants
      .map((c, idx) => {
        const horiz = c.left ? `left:${c.left};` : `right:${c.right};`;
        return `
          <div class="crowd-bubble goal-cheer ${clutchCls} ${c.tail}" style="${horiz} top:${c.top}; --rot:${c.rot}; --delay:${idx * 95}ms;">
            <span class="bubble-tag">${c.tag}</span>
            <div>${escapeXml(c.text)}</div>
          </div>
        `;
      })
      .join('');

    goalBubblesCleanTimeoutId = setTimeout(() => {
      if (el.crowdBubblesLayer && el.crowdBubblesLayer.querySelector('.goal-cheer')) {
        el.crowdBubblesLayer.innerHTML = '';
      }
    }, 2200);
  }

  function hideGoalCelebrationBanner(clearBubbles = true) {
    clearTimeout(goalBannerFadeTimeoutId);
    goalBannerFadeTimeoutId = null;
    el.goalCelebrationBanner.classList.add('hidden');
    el.goalCelebrationBanner.classList.remove('fading-out', 'team-bjk', 'team-fb', 'team-gs', 'team-ts');
    if (clearBubbles) {
      clearTimeout(goalBubblesCleanTimeoutId);
      goalBubblesCleanTimeoutId = null;
      if (el.crowdBubblesLayer.querySelector('.goal-cheer')) {
        el.crowdBubblesLayer.innerHTML = '';
      }
    }
  }

  /* ----- 90+X SON DAKİKA / KRİTİK ATIŞ MEKANİĞİ (TÜM 4 MOD) ----- */
  const CLUTCH_MINUTES = ['90+3', '90+4', '90+5', '90+6'];
  const clutchState = {
    active: false,
    minute: '90+4',
    result: null, // 'success' | 'fail' | null
    note: ''
  };

  function deactivateClutchVisuals() {
    clutchState.active = false;
    el.pitchArena.classList.remove('clutch-active');
    el.clutchBadge.classList.add('hidden');
  }

  function resetClutchSeries() {
    clutchState.minute = CLUTCH_MINUTES[Math.floor(Math.random() * CLUTCH_MINUTES.length)];
    clutchState.result = null;
    clutchState.note = '';
    deactivateClutchVisuals();
    el.summaryClutchNote.classList.add('hidden');
    el.summaryClutchNote.classList.remove('clutch-success', 'clutch-fail');
  }

  function syncClutchForCurrentShot(shotIndex, totalShots) {
    if (shotIndex === totalShots - 1) {
      clutchState.active = true;
      el.pitchArena.classList.add('clutch-active');
      el.clutchBadge.textContent = `⏱️ ${clutchState.minute} • SON ŞANS!`;
      el.clutchBadge.classList.remove('hidden');
      playClutchCue();
    } else {
      deactivateClutchVisuals();
    }
  }

  function showGoalCelebrationBanner(detailText, headlineOverride = null) {
    hideGoalCelebrationBanner();
    const isVsP2 = fk.mode === 'versus' && vs.turn === 1;
    const team = isVsP2 ? getP2Team() : getTeam();
    const p2Upper = getP2UpperName();
    const cleanName = isVsP2 ? `${p2Upper} • ${team.name}` : formatPlayerName(state.name);
    const scorerLine =
      fk.mode === 'versus'
        ? isVsP2
          ? `${p2Upper} • #9 ${team.short}`
          : `1. OYUNCU • #${state.number} ${formatPlayerName(state.name)}`
        : `#${state.number} ${cleanName}`;
    const extraDetail = detailText && !/^GOOOOL/i.test(detailText.trim()) ? `${detailText} • ` : '';

    el.shotBanner.classList.add('hidden');
    el.gcbClubBadge.textContent = team.fullName;
    el.gcbScorer.textContent = scorerLine;
    el.gcbTitle.textContent = headlineOverride || 'GOOOOL! ⚽';
    el.gcbSub.textContent = `${extraDetail}${TEAM_GOAL_CHANTS[team.id] || `${team.stadiumName.toLocaleUpperCase('tr-TR')} AYAKTA!`}`;

    el.goalCelebrationBanner.classList.add(`team-${team.id}`);
    el.goalCelebrationBanner.classList.remove('hidden', 'fading-out');
    spawnGoalCrowdBubbles({ isClutch: clutchState.active, team });

    // ~1.9s sonra yumuşakça sönümlenip 2.3s'de yeni atışa geçer
    goalBannerFadeTimeoutId = setTimeout(() => {
      el.goalCelebrationBanner.classList.add('fading-out');
    }, 1900);
  }

  function syncSoundButtons() {
    const on = state.soundEnabled;
    el.btnSound.setAttribute('aria-pressed', String(on));
    el.soundIcon.textContent = on ? '🔊' : '🔇';
    if (el.soundLabel) el.soundLabel.textContent = on ? 'Ses: Açık' : 'Ses: Kapalı';

    el.btnMatchSound.setAttribute('aria-pressed', String(on));
    el.btnMatchSound.classList.toggle('muted', !on);
    el.matchSoundIcon.textContent = on ? '🔊' : '🔇';
    el.matchSoundText.textContent = on ? 'Ses: Açık' : 'Ses: Kapalı';
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    syncSoundButtons();
    if (state.soundEnabled) playClick();
    else stopSpeech();
  }

  function stopAllArenaLoops() {
    stopTimedClock();
    stopCareerMoveLoop();
    cancelPowerCharge();
    hideGoalCelebrationBanner();
    deactivateClutchVisuals();
    stopSpeech();
    cancelAnimationFrame(fk.rafId);
    clearTimeout(fk.pendingTimeoutId);
    cancelAnimationFrame(pen.powerRafId);
    cancelAnimationFrame(pen.flightRafId);
    clearTimeout(pen.pendingTimeoutId);
    clearTimeout(gk.runupTimeoutId);
    clearTimeout(gk.kickTimeoutId);
    clearTimeout(gk.nextTimeoutId);
    cancelAnimationFrame(gk.rafId);
    gk.phase = 'idle';
    el.postCallout.classList.add('hidden');
    clearMissReactions();
  }

  /* =========================================================
     11A. CANLI TRİBÜN TARAFTAR ŞERİDİ (96 RENKLİ TARAFTAR • 3 KATMAN)
     ========================================================= */
  const CROWD_PALETTES = {
    bjk: ['#f8fafc', '#14171f', '#e30a17', '#e2e8f0', '#262b36', '#ffffff'],
    fb: ['#facc15', '#0b2559', '#fde047', '#1d4ed8', '#f8fafc', '#eab308'],
    gs: ['#a90432', '#fdb912', '#dc2626', '#18181b', '#facc15', '#f8fafc'],
    ts: ['#8b0e2e', '#2eb5e5', '#9f1239', '#38bdf8', '#f8fafc', '#0284c7']
  };

  function buildCrowdFanGroupSVG(opts, cx, yShift = 0) {
    const { shirt, accent, skin, hair, hasScarf, hasCap, armsUp } = opts;
    const armsSvg = hasScarf
      ? `<path d="M16 39 L8 22 M44 39 L52 22" stroke="${shirt}" stroke-width="6.5" stroke-linecap="round"/><circle cx="8" cy="21" r="3.4" fill="${skin}"/><circle cx="52" cy="21" r="3.4" fill="${skin}"/><rect x="7" y="13" width="46" height="6.5" rx="2.5" fill="${accent}" stroke="#0b0c0e" stroke-width="1"/><rect x="17" y="13" width="8" height="6.5" fill="${shirt}"/><rect x="35" y="13" width="8" height="6.5" fill="${shirt}"/>`
      : armsUp
        ? `<path d="M16 40 L7 25 M44 40 L53 25" stroke="${shirt}" stroke-width="6.5" stroke-linecap="round"/><circle cx="7" cy="24" r="3.4" fill="${skin}"/><circle cx="53" cy="24" r="3.4" fill="${skin}"/>`
        : `<path d="M16 40 L10 56 M44 40 L50 56" stroke="${shirt}" stroke-width="6.5" stroke-linecap="round"/>`;

    const capSvg = hasCap
      ? `<path d="M21 24 C21 15, 39 15, 39 24 Z" fill="${accent}" stroke="#0b0c0e" stroke-width="0.9"/><rect x="20" y="23" width="21" height="3" rx="1.5" fill="${accent}"/>`
      : `<path d="M21 26 C21 16, 39 16, 39 26 C36 22, 24 22, 21 26 Z" fill="${hair}"/>`;

    return `<g transform="translate(${cx.toFixed(1)}, ${yShift.toFixed(1)})">${armsSvg}<path d="M15 38 C16 33, 44 33, 45 38 L47 72 H13 Z" fill="${shirt}" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/><rect x="26" y="36" width="8" height="34" fill="${accent}" opacity="0.88"/><path d="M21 36 Q30 42 39 36 L39 41 Q30 46 21 41 Z" fill="${accent}"/><circle cx="30" cy="27" r="9.5" fill="${skin}" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>${capSvg}<circle cx="27" cy="28" r="1.2" fill="#111318"/><circle cx="33" cy="28" r="1.2" fill="#111318"/></g>`;
  }

  function renderStadiumCrowd() {
    if (!el.stadiumCrowdStrip) return;
    const team = getTeam();
    const palette = CROWD_PALETTES[team.id] || CROWD_PALETTES.bjk;
    const skins = ['#f1c29b', '#e2ad84', '#c98e64', '#f6d2b6', '#a46c47'];
    const hairs = ['#18181b', '#3b2416', '#5c3c22', '#27272a', '#78350f'];

    // Her tribün katmanı için 2 dönüşümlü dalga SVG'si: 96 taraftar, yalnızca 6 hafif animasyon katmanı
    const buildTier = (tierCls, count, seedOffset, baseDur, baseDelay) => {
      const vw = 1200;
      const vh = 78;
      const step = (vw - 56) / Math.max(1, count - 1);
      const waveA = [];
      const waveB = [];

      for (let i = 0; i < count; i++) {
        const idx = i + seedOffset;
        const shirt = palette[idx % palette.length];
        const accent = palette[(idx + 2) % palette.length];
        const skin = skins[(idx * 3) % skins.length];
        const hair = hairs[(idx * 5) % hairs.length];
        const hasScarf = idx % 5 === 1;
        const hasCap = idx % 4 === 2;
        const armsUp = !hasScarf && idx % 3 === 0;
        const jitterX = ((idx * 13) % 7) - 3;
        const yShift = ((idx * 11) % 6) + 2;
        const cx = i * step + jitterX - 2;
        const fanMarkup = buildCrowdFanGroupSVG({ shirt, accent, skin, hair, hasScarf, hasCap, armsUp }, cx, yShift);
        if (i % 2 === 0) waveA.push(fanMarkup);
        else waveB.push(fanMarkup);
      }

      return `
        <div class="crowd-tier ${tierCls}">
          <svg class="crowd-wave-svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="none" style="--bob-dur:${baseDur}s; --bob-delay:${baseDelay}s;">
            ${waveA.join('')}
          </svg>
          <svg class="crowd-wave-svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="none" style="--bob-dur:${(baseDur + 0.18).toFixed(2)}s; --bob-delay:${(baseDelay - 0.34).toFixed(2)}s;">
            ${waveB.join('')}
          </svg>
        </div>
      `;
    };

    const ledItems = Array.from(
      { length: 4 },
      () => `<span class="crowd-led-text">${escapeXml(team.fullName)} • ${escapeXml(team.stadiumName)}</span>`
    ).join('');

    el.stadiumCrowdStrip.innerHTML = `
      ${buildTier('tier-upper', 36, 7, 1.38, -0.45)}
      ${buildTier('tier-mid', 32, 3, 1.24, -0.22)}
      ${buildTier('tier-front', 28, 0, 1.12, 0)}
      <div class="crowd-led-board">${ledItems}</div>
    `;
  }

  function setCrowdMood(mood = 'idle') {
    if (!el.stadiumCrowdStrip) return;
    el.stadiumCrowdStrip.classList.remove('celebrating', 'groaning');
    if (mood === 'goal') el.stadiumCrowdStrip.classList.add('celebrating');
    else if (mood === 'miss') el.stadiumCrowdStrip.classList.add('groaning');
  }

  /* =========================================================
     11B. KAÇAN ŞUT TRİBÜN TEPKİSİ, BALONLAR & FIRLATILAN EŞYALAR
     ========================================================= */
  const CROWD_QUOTES = [
    'Bunu dağlara taşlara vurdun!',
    'Nasıl atamadın bunu be?!',
    'O parayı bana verin ben atardım!',
    'Gözünü kapatıp mı vurdun kardeşim?!',
    'Tribündeki teyzeyi vurdun be usta!'
  ];

  const missFx = {
    items: [],
    rafId: null,
    fadeTimeoutId: null,
    active: false
  };

  function clearMissReactions() {
    missFx.active = false;
    missFx.items = [];
    cancelAnimationFrame(missFx.rafId);
    clearTimeout(missFx.fadeTimeoutId);

    if (el.crowdBubblesLayer) {
      el.crowdBubblesLayer.innerHTML = '';
    }
    setCrowdMood('idle');
  }

  function renderShooterPose(pose = 'normal') {
    if (fk.mode === 'versus' && vs.turn === 1) {
      const p2Team = getP2Team();
      const fieldChars = CHARACTERS.filter((c) => !isKeeperCharacter(c));
      const p1CharIdx = fieldChars.findIndex((c) => c.id === state.charId);
      const p2Char = fieldChars[(p1CharIdx + 1) % fieldChars.length] || fieldChars[0];
      const p2Kit = p2Team.kits[0];
      el.shooterAvatar.innerHTML = renderPlayerSVG(p2Char, p2Kit, {
        view: 'back',
        uid: 'fk-shooter',
        name: getP2UpperName(),
        number: 9,
        captain: false,
        includeBall: false,
        showKeeperGloves: false,
        pose
      });
      return;
    }
    const char = getChar();
    const kit = getKit();
    const cleanName = formatPlayerName(state.name);
    el.shooterAvatar.innerHTML = renderPlayerSVG(char, kit, {
      view: 'back',
      uid: 'fk-shooter',
      name: cleanName,
      number: state.number,
      captain: state.captain,
      includeBall: false,
      pose
    });
  }

  function spawnCrowdBubbles() {
    // 5 mizahi tribün tepkisinden 3 farklı tanesini arka tribün sıraları hizasında çıkar
    const shuffled = [...CROWD_QUOTES].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, 3);

    // Tribün taraftar şeridinin hemen üstünden çıkan konuşma balonları
    const slots = [
      { left: '3%', top: '20%', rot: '-2.2deg', theme: '', tail: '', tag: '📢 MARATON TRİBÜNÜ' },
      { right: '3%', top: '19%', rot: '2deg', theme: 'comic-yellow', tail: 'tail-right', tag: '🗣️ KALE ARKASI' },
      { left: '16%', top: '6%', rot: '1.4deg', theme: 'comic-pink', tail: '', tag: '📣 ÜST TRİBÜN' }
    ];

    el.crowdBubblesLayer.innerHTML = chosen
      .map((text, idx) => {
        const s = slots[idx];
        const horiz = s.left ? `left:${s.left};` : `right:${s.right};`;
        return `
          <div class="crowd-bubble ${s.theme} ${s.tail}" style="${horiz} top:${s.top}; --rot:${s.rot}; --delay:${idx * 110}ms;">
            <span class="bubble-tag">${s.tag}</span>
            <div>${escapeXml(text)}</div>
          </div>
        `;
      })
      .join('');
  }

  function spawnThrownItems() {
    const { W: rawW, H: rawH } = syncFkCanvasSize();
    const W = rawW || 1000;
    const H = rawH || 520;
    const types = ['bottle', 'cup', 'seeds', 'paper', 'bottle', 'seeds', 'paper'];

    // Arka tribün koltuklarından başlayıp parabolik eğriyle sahaya ve oyuncunun çevresine doğru uçan nesneler
    missFx.items = types.map((type, idx) => {
      // Sol tribün, sağ tribün veya kale arkası tribün sıralarından çıkış
      const zone = idx % 3;
      let startX;
      if (zone === 0) startX = W * (0.08 + Math.random() * 0.18);
      else if (zone === 1) startX = W * (0.74 + Math.random() * 0.18);
      else startX = W * (0.28 + Math.random() * 0.44);

      const startY = H * (0.33 + Math.random() * 0.11); // Doğrudan tribün taraftar şeridi hizasından fırlatma
      const endX = W * (0.26 + Math.random() * 0.48);   // Saha & oyuncunun çevresi
      const endY = H * (0.64 + Math.random() * 0.24);   // Yeşil çim zemin

      return {
        type,
        startX,
        startY,
        endX,
        endY,
        x: startX,
        y: startY,
        scale: 0.44,
        arcPeak: 64 + Math.random() * 54,
        lateralCurve: (Math.random() - 0.5) * 68,
        durationMs: 740 + Math.random() * 280,
        delayMs: idx * 75,
        rotSpeed: (startX < W * 0.5 ? 1 : -1) * (0.0085 + Math.random() * 0.007),
        rotInit: Math.random() * Math.PI * 2,
        rot: 0,
        bounceOffsetX: (endX - startX) * 0.07,
        alpha: 1,
        color: ['#f8fafc', '#fef08a', '#e2e8f0', '#fca5a5'][idx % 4]
      };
    });
  }

  function drawThrownItem(ctx, item, groundY) {
    // Çim üzerindeki derinlik gölgesi
    const distToGround = Math.max(0, groundY - item.y);
    const shadowAlpha = Math.max(0.08, 0.38 - distToGround / 280) * item.alpha;
    const shadowW = Math.max(4, 11 * item.scale - distToGround / 36);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(item.x, groundY + 4, shadowW, Math.max(2, shadowW * 0.34), 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha.toFixed(2)})`;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.scale(item.scale, item.scale);
    ctx.rotate(item.rot);
    ctx.globalAlpha = item.alpha;

    if (item.type === 'bottle') {
      // Plastik su şişesi
      ctx.fillStyle = 'rgba(219, 234, 254, 0.92)';
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-5.5, -11, 11, 20, 3.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-4.5, -2, 9, 5.5);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(-3, -15, 6, 4);
    } else if (item.type === 'seeds') {
      // Çekirdek külahı
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-8.5, -7);
      ctx.lineTo(8.5, -7);
      ctx.lineTo(0, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.ellipse(-3.5, -8.5, 2.2, 1.4, 0.4, 0, Math.PI * 2);
      ctx.ellipse(1, -9.5, 2.2, 1.4, -0.3, 0, Math.PI * 2);
      ctx.ellipse(4.5, -8, 2, 1.3, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'cup') {
      // Pet bardak
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-7.5, -8.5);
      ctx.lineTo(7.5, -8.5);
      ctx.lineTo(5, 9.5);
      ctx.lineTo(-5, 9.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e30a17';
      ctx.fillRect(-6, -2, 12, 3.8);
    } else {
      // Buruşturulmuş kağıt topağı
      ctx.fillStyle = item.color;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-7, -2);
      ctx.lineTo(-3, -8);
      ctx.lineTo(5, -6);
      ctx.lineTo(8, 1);
      ctx.lineTo(3, 7);
      ctx.lineTo(-5, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.lineTo(3, 2);
      ctx.moveTo(2, -4);
      ctx.lineTo(-2, 3);
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();
  }

  function updateAndDrawThrownItems(ctx, elapsedMs) {
    if (!missFx.items.length) return;
    missFx.items.forEach((item) => {
      const tMs = elapsedMs - item.delayMs;
      if (tMs < 0) return;

      let groundY;
      if (tMs <= item.durationMs) {
        const p = tMs / item.durationMs;
        item.x = item.startX + (item.endX - item.startX) * p + item.lateralCurve * Math.sin(Math.PI * p);
        const linearY = item.startY + (item.endY - item.startY) * p;
        item.y = linearY - item.arcPeak * Math.sin(Math.PI * p);
        // Arka tribünden öne geldikçe 3D perspektif büyümesi
        item.scale = 0.44 + 0.62 * p;
        item.rot = item.rotInit + tMs * item.rotSpeed;
        groundY = Math.max(item.endY * 0.72, linearY);
      } else {
        // Çime düştükten sonra küçük doğal sekme ve durma
        const bMs = tMs - item.durationMs;
        const bp = Math.min(1, bMs / 360);
        const bounceH = Math.sin(bp * Math.PI) * 16 * (1 - bp * 0.45);
        item.x = item.endX + item.bounceOffsetX * bp;
        item.y = item.endY - (bp < 1 ? bounceH : 0);
        item.scale = 1.06;
        item.rot = item.rotInit + (item.durationMs + Math.min(bMs, 360) * 0.4) * item.rotSpeed;
        groundY = item.endY;
      }

      // 2000ms sonrası yumuşak sönümleme
      if (elapsedMs > 2000) {
        item.alpha = Math.max(0, 1 - (elapsedMs - 2000) / 420);
      } else {
        item.alpha = 1;
      }

      if (item.alpha > 0.02) {
        drawThrownItem(ctx, item, groundY);
      }
    });
  }

  function triggerMissReactions() {
    clearMissReactions();
    missFx.active = true;
    missFx.startTime = null;
    setCrowdMood('miss');
    playCrowdGroan();

    // 1. Arka tribün sıralarından çıkan konuşma balonları
    spawnCrowdBubbles();

    // 2. Arka tribünden sahaya ve oyuncunun çevresine fırlatılan maddeler
    spawnThrownItems();

    // 2.05s sonra balonları yumuşakça soldur
    missFx.fadeTimeoutId = setTimeout(() => {
      el.crowdBubblesLayer.querySelectorAll('.crowd-bubble').forEach((b) => b.classList.add('fading-out'));
    }, 2050);

    // Zaman tabanlı (rAF timestamp) tutarlı canvas animasyon döngüsü
    const loopItems = (now) => {
      if (!fk.active || !missFx.active) return;
      if (missFx.startTime === null) missFx.startTime = now;
      const elapsedMs = Math.max(0, now - missFx.startTime);
      const { ctx, W, H } = syncFkCanvasSize();
      ctx.clearRect(0, 0, W, H);
      updateAndDrawThrownItems(ctx, elapsedMs);
      missFx.rafId = requestAnimationFrame(loopItems);
    };
    missFx.rafId = requestAnimationFrame(loopItems);
  }

  /* ----- PENALTI MODU MEKANİĞİ (11m BİRE BİR VURUŞ) ----- */
  function getPenaltyGeometry() {
    const arenaRect = el.pitchArena.getBoundingClientRect();
    const goalRect = el.goalFrame.getBoundingClientRect();
    const W = arenaRect.width || 960;
    const H = arenaRect.height || 500;
    const gx0 = goalRect.left - arenaRect.left;
    const gy0 = goalRect.top - arenaRect.top;
    const gw = goalRect.width || 510;
    const gh = goalRect.height || 186;
    // Tam penaltı noktası (Kariyer modunda WASD 3D konumuna göre hareket eder)
    const ballStartX = fk.mode === 'career' ? W * careerMove.xNorm : W * 0.5;
    const ballStartY = fk.mode === 'career' ? H * (0.83 - careerMove.depth * 0.2) : H * 0.732;
    const ballStartScale = fk.mode === 'career' ? getCareerBallScale() : 1;
    return { W, H, gx0, gy0, gx1: gx0 + gw, gy1: gy0 + gh, gw, gh, ballStartX, ballStartY, ballStartScale };
  }

  function drawPenaltyFxFrame(currentBall = null) {
    if (!fk.active || !isPenaltyPlayMode()) return;
    const { ctx, W, H } = syncFkCanvasSize();
    ctx.clearRect(0, 0, W, H);

    const geom = getPenaltyGeometry();
    const team = getTeam();

    if (!pen.shooting) {
      // Basılı tutarken canlı falso, rüzgar sapması & yön önizleme eğrisi
      if (shotCharge.active && shotCharge.mode === 'penalty') {
        const penWindForce = getWindForce();
        const targetX = geom.gx0 + (pen.aimRelX + penWindForce * 0.032) * geom.gw;
        const targetY = geom.gy0 + pen.aimRelY * geom.gh;
        const bowPx = -(pen.curve / 100) * (geom.gw * 0.28) + penWindForce * (geom.gw * 0.02);
        const arcLift = pen.power < 32 ? 12 : 24;
        ctx.save();
        ctx.beginPath();
        const steps = 24;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const px = geom.ballStartX + (targetX - geom.ballStartX) * t + bowPx * Math.sin(Math.PI * t);
          const py = geom.ballStartY + (targetY - geom.ballStartY) * t - arcLift * Math.sin(Math.PI * t);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const isSweet = pen.power >= 50 && pen.power <= 78;
        const isOver = pen.power > 88;
        ctx.strokeStyle = isOver
          ? 'rgba(248, 113, 113, 0.85)'
          : isSweet
            ? 'rgba(74, 222, 128, 0.9)'
            : 'rgba(245, 196, 81, 0.85)';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 6]);
        ctx.stroke();
        ctx.restore();
      }

      const pShadowScale = fk.mode === 'career' ? getCareerBallScale() : 1;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        geom.ballStartX,
        geom.ballStartY + 15 * pShadowScale,
        17 * pShadowScale,
        6 * pShadowScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
      ctx.fill();
      if (fk.mode === 'career') {
        const sScale = getCareerShooterScale();
        ctx.beginPath();
        ctx.ellipse(
          geom.ballStartX - 54 * sScale,
          geom.ballStartY + 24 * sScale,
          36 * sScale,
          10 * sScale,
          0,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(0, 0, 0, ${(0.44 - careerMove.depth * 0.14).toFixed(2)})`;
        ctx.fill();
      }
      ctx.restore();
    }

    if (fk.trail.length > 1) {
      for (let i = 1; i < fk.trail.length; i++) {
        const prev = fk.trail[i - 1];
        const curr = fk.trail[i];
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.strokeStyle = team.accent;
        ctx.globalAlpha = (i / fk.trail.length) * 0.7;
        ctx.lineWidth = Math.max(2, 10 * curr.scale * (i / fk.trail.length));
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    if (currentBall) {
      const hAbove = Math.max(0, currentBall.groundY - currentBall.y);
      const sScale = Math.max(0.32, currentBall.scale * (1 - hAbove / 280));
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(currentBall.x, currentBall.groundY + 6, 17 * sScale, 5.5 * sScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.max(0.16, 0.48 - hAbove / 320)})`;
      ctx.fill();
      ctx.restore();
    }

    if (fk.confetti.length > 0) {
      fk.confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.18;
        c.rot += c.vrot;
        c.life -= 0.015;
        if (c.life > 0) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = Math.max(0, c.life);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
          ctx.restore();
        }
      });
      fk.confetti = fk.confetti.filter((c) => c.life > 0);
    }
  }

  function startPenaltyPowerLoop() {
    // Penaltı gücü artık basılı tutarak (Power Bar) doluyor; başlangıç göstergesini sıfırla
    cancelAnimationFrame(pen.powerRafId);
    pen.power = 12;
    el.penPowerIndicator.style.left = '12%';
  }

  function setupPenaltySpot() {
    cancelPowerCharge();
    clearMissReactions();
    rollWind(state.weather);
    renderShooterPose('normal');
    fk.trail = [];
    fk.confetti = [];
    pen.curve = 0;
    pen.power = 12;
    el.penPowerIndicator.style.left = '12%';

    if (fk.mode === 'versus') {
      const curP = getVersusActivePlayer();
      const pTeam = vs.turn === 0 ? getTeam() : getP2Team();
      const who = vs.turn === 0 ? '1. OYUNCU' : getP2UpperName();
      el.fkDistanceBadge.textContent = `⚔️ ${who} (${pTeam.short}) • PENALTI ${curP.shots + 1}/${vs.totalShotsPerPlayer}`;
      renderVersusHud();
      syncClutchForCurrentShot(curP.shots, vs.totalShotsPerPlayer);
    } else if (fk.mode === 'timed') {
      const comboBadge = ta.combo >= 2 ? ` • 🔥 x${Math.min(4, ta.combo)} KOMBO` : '';
      el.fkDistanceBadge.textContent = `⏱️ SÜRELİ PENALTI (${ta.duration}s) • GOL: ${ta.goals}${comboBadge}`;
      el.matchShotNum.textContent = String(ta.goals);
    } else if (fk.mode === 'career') {
      const stage = getCurrentCareerStage();
      resetCareerMoveForShot(0.5);
      el.fkDistanceBadge.textContent = `🏆 AŞAMA ${stage.id}/${CAREER_STAGES.length} • ${getCareerDistanceMeters()}m • GÖREV: ${pen.goals}/${stage.targetCount}`;
      el.matchShotNum.textContent = String(Math.min(pen.shotIndex + 1, pen.totalShots));
      updateCareerEnvBar();
      syncClutchForCurrentShot(pen.shotIndex, pen.totalShots);
    } else {
      el.fkDistanceBadge.textContent = 'Mesafe: 11m • PENALTI NOKTASI';
      el.matchShotNum.textContent = String(Math.min(pen.shotIndex + 1, pen.totalShots));
      syncClutchForCurrentShot(pen.shotIndex, pen.totalShots);
    }

    // Baraj tamamen gizli, kaleci çizgide ortada bekliyor
    el.defensiveWall.classList.remove('jumping');
    el.goalkeeper.style.transition = '';
    el.goalkeeper.style.left = '50%';
    el.goalkeeper.style.bottom = '-4px';
    el.goalkeeper.style.transform = 'translateX(-50%) rotate(0deg)';

    el.shooterAvatar.classList.remove('kicking');
    el.shooterAvatar.style.left = 'calc(50% - 122px)';

    el.goalFrame.classList.remove('net-shake', 'net-shake-left', 'net-shake-right', 'net-shake-top', 'post-hit');
    el.postCallout.classList.add('hidden');
    hideGoalCelebrationBanner(fk.mode !== 'timed');
    el.shotBanner.classList.add('hidden');
    el.aimCrosshair.classList.add('hidden');
    el.fkBall.classList.remove('behind-wall');

    const geom = getPenaltyGeometry();
    el.fkBall.style.left = `${geom.ballStartX}px`;
    el.fkBall.style.top = `${geom.ballStartY}px`;
    el.fkBall.style.transform = `translate(-50%, -50%) scale(${(geom.ballStartScale || 1).toFixed(3)}) rotate(0deg)`;

    if (fk.mode === 'career') {
      applyCareer3DVisuals(false);
    }
    drawPenaltyFxFrame(null);
  }

  function beginPenaltyCharge(ev) {
    if (!fk.active || !isPenaltyPlayMode() || pen.shooting || !el.matchSummary.classList.contains('hidden')) return;
    if (fk.mode === 'timed' && !ta.running) return;
    const goalRect = el.goalFrame.getBoundingClientRect();
    let relX = (ev.clientX - goalRect.left) / goalRect.width;
    let relY = (ev.clientY - goalRect.top) / goalRect.height;
    pen.aimRelX = Math.max(-0.02, Math.min(1.02, relX));
    pen.aimRelY = Math.max(-0.02, Math.min(0.92, relY));
    pen.curve = 0;

    el.aimCrosshair.style.left = `${Math.max(0, Math.min(100, pen.aimRelX * 100))}%`;
    el.aimCrosshair.style.top = `${Math.max(0, Math.min(95, pen.aimRelY * 100))}%`;
    el.aimCrosshair.classList.remove('hidden');

    startPowerCharge('penalty', ev.clientX, false);
  }

  function executePenaltyShot(chargedPower, curveVal = 0) {
    if (!fk.active || !isPenaltyPlayMode() || pen.shooting || !el.matchSummary.classList.contains('hidden')) return;
    if (fk.mode === 'timed' && !ta.running) return;
    pen.shooting = true;
    playKick();

    const geom = getPenaltyGeometry();
    let relX = pen.aimRelX;
    let relY = pen.aimRelY;

    const powerUpg = state.upgrades.power;
    const curveUpg = state.upgrades.curve;
    const isWeak = chargedPower < 32;
    const inSweetSpot = chargedPower >= 50 - powerUpg * 1.4 && chargedPower <= 78 + powerUpg * 1.4;
    const isOverpower = chargedPower > 88 + powerUpg * 0.8;

    if (isWeak) {
      // Çok az basılırsa cılız ve alçak şut
      relY = Math.min(0.92, relY + (32 - chargedPower) * 0.015);
    } else if (isOverpower) {
      // Aşırı basılırsa üstten auta fırlar
      relY = -0.22 - (chargedPower - 88) * 0.018;
      relX += (Math.random() - 0.5) * 0.14;
    } else if (chargedPower > 78) {
      relY = Math.max(-0.04, relY - (chargedPower - 78) * 0.012);
    }

    // Falso ve rüzgar son varışa hafif/kontrollü kayma ekler
    const curveDriftRel = (curveVal / 100) * 0.045;
    const penWindDriftRel = getWindForce() * 0.032;
    relX += curveDriftRel + penWindDriftRel;

    el.aimCrosshair.classList.add('hidden');
    el.shooterAvatar.classList.add('kicking');

    const targetX = geom.gx0 + relX * geom.gw;
    const targetY = geom.gy0 + relY * geom.gh;

    const postInfo = evaluatePostCollision(targetX, targetY, geom);
    const isOut = !postInfo.hit && (targetX < geom.gx0 + 3 || targetX > geom.gx1 - 3 || targetY < geom.gy0 + 2);

    const diff = getDifficultyConfig();
    const isHard = diff.id === 'hard';
    const diveChoices = [0.22, 0.5, 0.78];
    const guessChance = Math.max(0.18, Math.min(0.78, 0.33 + diff.penGuessBonus));
    let keeperDive;
    if (isWeak) {
      keeperDive = Math.max(0.14, Math.min(0.86, relX));
    } else if (Math.random() < guessChance) {
      if (isHard) {
        // Zor modda kaleci köşeyi ve derinliği daha keskin okur
        keeperDive = relX < 0.4 ? Math.max(0.13, relX + 0.03) : relX > 0.6 ? Math.min(0.87, relX - 0.03) : 0.5;
      } else {
        keeperDive = relX < 0.38 ? 0.22 : relX > 0.62 ? 0.78 : 0.5;
      }
    } else {
      keeperDive = diveChoices[Math.floor(Math.random() * diveChoices.length)];
    }
    const diveAngle = keeperDive < 0.4 ? -54 : keeperDive > 0.6 ? 54 : 0;
    const diveBottom = keeperDive === 0.5 ? '6px' : isHard && relY < 0.42 ? '28px' : '18px';
    const penKeeperSec = Math.max(0.2, 0.52 + diff.keeperTransDelta).toFixed(2);
    el.goalkeeper.style.transition = `transform ${penKeeperSec}s cubic-bezier(0.22, 1, 0.36, 1), left ${penKeeperSec}s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.32s ease`;

    const distToKeeper = Math.abs(relX - keeperDive);
    const saveRadius = isWeak
      ? 0.36
      : Math.max(
          isHard ? 0.115 : 0.08,
          (inSweetSpot ? 0.125 : 0.2) * diff.penSaveMult - powerUpg * (isHard ? 0.005 : 0.008) - curveUpg * (isHard ? 0.003 : 0.005)
        );
    const penMinSaveY = isHard ? 0.1 : 0.18;
    const isSaved = !isOut && !postInfo.hit && distToKeeper < saveRadius && (isWeak || relY > penMinSaveY);

    const durationMs = Math.max(360, (isWeak ? 840 : inSweetSpot ? 440 : isOverpower ? 420 : 530) - powerUpg * 16);
    const bowPx = -(curveVal / 100) * (geom.gw * 0.28) * (isWeak ? 0.45 : 1 + curveUpg * 0.06);
    const arcLift = isWeak ? 10 : isOverpower ? 36 : 24;
    const spinRate = (curveVal >= 0 ? 1 : -1) * (340 + Math.abs(curveVal) * 5.2);
    let startTime = null;
    let keeperDived = false;
    fk.trail = [];

    const penDiveDelayT = isHard ? 0.07 : 0.14;
    const tickFlight = (now) => {
      if (!fk.active || !isPenaltyPlayMode()) return;
      if (startTime === null) startTime = now;
      const t = Math.max(0, Math.min(1, (now - startTime) / durationMs));

      if (!keeperDived && t >= penDiveDelayT) {
        keeperDived = true;
        el.goalkeeper.style.left = `${keeperDive * 100}%`;
        el.goalkeeper.style.bottom = diveBottom;
        el.goalkeeper.style.transform = `translateX(-50%) rotate(${diveAngle}deg)`;
      }

      const x = geom.ballStartX + (targetX - geom.ballStartX) * t + bowPx * Math.sin(Math.PI * t);
      const linearY = geom.ballStartY + (targetY - geom.ballStartY) * t;
      const y = linearY - arcLift * Math.sin(Math.PI * t);
      const groundY = geom.ballStartY + (geom.gy1 - geom.ballStartY) * t;
      const startScale = geom.ballStartScale || 1;
      const scale = startScale - (startScale - 0.56) * t;

      el.fkBall.style.left = `${x}px`;
      el.fkBall.style.top = `${y}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${(t * spinRate).toFixed(1)}deg)`;

      const pt = { x, y, groundY, scale };
      fk.trail.push(pt);
      if (fk.trail.length > 18) fk.trail.shift();
      drawPenaltyFxFrame(pt);

      if (t < 1) {
        pen.flightRafId = requestAnimationFrame(tickFlight);
      } else {
        const speakGoal = fk.mode !== 'timed';
        if (postInfo.hit && postInfo.inner) {
          // İç direğe çarpıp kaleye girer!
          animatePostInGoal(postInfo, geom, 'penalty', pt, (goalPt) => {
            spawnGoalConfetti(goalPt.x, goalPt.y);
            playGoalFanfare({ speakGoal });
            const gRelX = (goalPt.x - geom.gx0) / geom.gw;
            const gRelY = (goalPt.y - geom.gy0) / geom.gh;
            animateNetSettle(goalPt, geom, 'penalty', gRelX, gRelY);
            completePenaltyShot(true, 'DİREKTEN GOL! 💥⚽', 'goal', goalPt, true);
          });
        } else if (postInfo.hit && !postInfo.inner) {
          // Dış direğe çarpıp sahaya/auta seker!
          playPostClang();
          el.goalFrame.classList.add('post-hit');
          showPostCallout(postInfo.impactX, postInfo.impactY, '💥 DİREK!');
          const bounceDx = postInfo.side === 'left' ? -130 : postInfo.side === 'right' ? 130 : (relX - 0.5) * 90;
          const bounceDy = postInfo.side === 'top' ? -95 : 85;
          animatePenaltyBounce(pt, bounceDx, bounceDy, () => {
            completePenaltyShot(false, 'DİREK! 💥', 'post');
          });
        } else if (isOut) {
          animatePenaltyBounce(pt, (relX - 0.5) * 110, -85, () => {
            completePenaltyShot(false, isOverpower ? 'AŞIRI GÜÇ • AUT! ↗️' : 'AUTA GİTTİ! ↗️', 'save');
          });
        } else if (isSaved) {
          playSaveSound();
          animatePenaltyBounce(pt, (relX < 0.5 ? -90 : 90), 70, () => {
            completePenaltyShot(false, isWeak ? 'CILIZ ŞUT • KALECİ TUTTU! 🧤' : 'KALECİ KURTARDI! 🧤', 'save');
          });
        } else {
          spawnGoalConfetti(x, y);
          playGoalFanfare({ speakGoal });
          animateNetSettle(pt, geom, 'penalty', relX, relY);
          const lbl = inSweetSpot && Math.abs(curveVal) >= 35
            ? 'FALSOLU FÜZE GOL! 🔥'
            : inSweetSpot
              ? 'DOKSANA GOL! 🔥'
              : 'GOOOOL! ⚽';
          completePenaltyShot(true, lbl, 'goal', pt, true);
        }
      }
    };

    pen.flightRafId = requestAnimationFrame(tickFlight);
  }

  function animatePenaltyBounce(originPt, dx, dy, onDone) {
    const start = performance.now();
    const dur = 400;
    const tick = (now) => {
      if (!fk.active || !isPenaltyPlayMode()) return;
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 2);
      const bx = originPt.x + dx * ease;
      const by = originPt.y + dy * ease + 24 * p * p;
      const bScale = Math.max(0.36, originPt.scale * (1 - 0.1 * p));
      el.fkBall.style.left = `${bx}px`;
      el.fkBall.style.top = `${by}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${bScale.toFixed(3)}) rotate(${(p * 300).toFixed(1)}deg)`;
      drawPenaltyFxFrame({ x: bx, y: by, groundY: originPt.groundY + dy * ease * 0.35, scale: bScale });
      if (p < 1) pen.flightRafId = requestAnimationFrame(tick);
      else onDone();
    };
    pen.flightRafId = requestAnimationFrame(tick);
  }

  function completePenaltyShot(isGoal, bannerText, bannerClass, finalPt = null, settledByNet = false) {
    if (fk.mode === 'versus') {
      const curP = getVersusActivePlayer();
      const who = vs.turn === 0 ? '1. OYUNCU' : getP2UpperName();
      const wasClutch = clutchState.active;
      const m = clutchState.minute;
      curP.shots += 1;
      curP.results.push(isGoal);
      if (isGoal) {
        curP.goals += 1;
        if (wasClutch) {
          playClutchVictoryBoost();
          if (finalPt) spawnGoalConfetti(finalPt.x, finalPt.y);
          showGoalCelebrationBanner(bannerText, `${who} • ${m}'TE GOOOOL! 🔥⚽`);
        } else {
          showGoalCelebrationBanner(bannerText, `${who} • GOOOOL! ⚽`);
        }
        setCrowdMood('goal');
      } else {
        hideGoalCelebrationBanner();
        el.shotBanner.textContent = wasClutch ? `${who} • ${m}'TE KAÇTI! 😱` : `${who} • ${bannerText}`;
        el.shotBanner.className = `shot-banner ${bannerClass}`;
        triggerMissReactions();
      }
      renderVersusHud();

      const resetDelay = isGoal ? 2100 : 2150;
      pen.pendingTimeoutId = setTimeout(() => {
        if (!fk.active || fk.mode !== 'versus' || !isPenaltyPlayMode()) return;
        cancelAnimationFrame(pen.flightRafId);
        hideGoalCelebrationBanner();
        clearMissReactions();
        if (vs.p1.shots >= vs.totalShotsPerPlayer && vs.p2.shots >= vs.totalShotsPerPlayer) {
          finishMatch();
        } else {
          vs.turn = vs.turn === 0 ? 1 : 0;
          pen.shooting = false;
          setupPenaltySpot();
        }
      }, resetDelay);
      return;
    }

    if (fk.mode === 'timed') {
      if (!ta.running) return;
      ta.shots += 1;
      let msg = bannerText;
      if (isGoal) {
        ta.goals += 1;
        ta.combo += 1;
        if (ta.combo > ta.maxCombo) ta.maxCombo = ta.combo;
        const mult = Math.min(4, ta.combo);
        const earned = 100 * mult;
        ta.score += earned;
        msg = `${bannerText} +${earned}${ta.combo >= 2 ? ` (x${mult})` : ''}`;
        if (ta.remainingMs <= 10000) {
          ta.lastTenSecondGoal = true;
          playClutchVictoryBoost();
        }
        setCrowdMood('goal');
        spawnGoalCrowdBubbles({ isClutch: ta.remainingMs <= 10000, clutchLabel: 'SON 10s' });
      } else {
        ta.combo = 0;
        setCrowdMood('miss');
      }

      el.matchGoals.textContent = String(ta.score);
      el.matchShotNum.textContent = String(ta.goals);
      if (!isGoal) hideGoalCelebrationBanner();
      el.shotBanner.textContent = msg;
      el.shotBanner.className = `shot-banner ${bannerClass}`;

      const resetDelay = isGoal ? 700 : 760;
      pen.pendingTimeoutId = setTimeout(() => {
        if (!fk.active || !isPenaltyPlayMode() || !ta.running) return;
        cancelAnimationFrame(pen.flightRafId);
        clearMissReactions();
        pen.shooting = false;
        setupPenaltySpot();
      }, resetDelay);
      return;
    }

    const wasClutch = clutchState.active;
    const m = clutchState.minute;
    pen.shotIndex += 1;
    pen.results.push(isGoal);
    if (isGoal) {
      pen.goals += 1;
      el.matchGoals.textContent = String(pen.goals);
      if (wasClutch) {
        clutchState.result = 'success';
        clutchState.note = `⏱️ ${m}'te SON DAKİKA PENALTISI GOL! Soğukkanlı kritik vuruş!`;
        playClutchVictoryBoost();
        if (finalPt) spawnGoalConfetti(finalPt.x, finalPt.y);
        showGoalCelebrationBanner(bannerText, `${m}'TE GOOOOL! 🔥⚽`);
      } else {
        showGoalCelebrationBanner(bannerText);
      }
    } else {
      hideGoalCelebrationBanner();
      if (wasClutch) {
        clutchState.result = 'fail';
        clutchState.note = `⏱️ ${m}'te son dakika penaltı şansı kaçtı!`;
        el.shotBanner.textContent = `${m}'TE KAÇTI! 😱`;
      } else {
        el.shotBanner.textContent = bannerText;
      }
      el.shotBanner.className = `shot-banner ${bannerClass}`;
    }
    renderMatchDots();

    if (isGoal && finalPt) {
      setCrowdMood('goal');
      if (!settledByNet) {
        const confettiLoop = () => {
          if (!fk.active || !isPenaltyPlayMode() || fk.confetti.length === 0) return;
          drawPenaltyFxFrame(finalPt);
          pen.flightRafId = requestAnimationFrame(confettiLoop);
        };
        pen.flightRafId = requestAnimationFrame(confettiLoop);
      }
    } else if (!isGoal) {
      triggerMissReactions();
    }

    if (fk.mode === 'career') updateCareerEnvBar();

    const resetDelay = isGoal ? 2300 : 2450;
    pen.pendingTimeoutId = setTimeout(() => {
      if (!fk.active || !isPenaltyPlayMode()) return;
      cancelAnimationFrame(pen.flightRafId);
      hideGoalCelebrationBanner();
      clearMissReactions();
      if (pen.shotIndex >= pen.totalShots) {
        finishMatch();
      } else {
        pen.shooting = false;
        setupPenaltySpot();
      }
    }, resetDelay);
  }

  /* ----- KALECİ MODU MEKANİĞİ (KALECİ PERSPEKTİFİ & REFLEKS KURTARIŞ) ----- */
  function buildAiStrikerSVG(team) {
    // Kullanıcının takımıyla kontrast oluşturan rakip forvet renkleri
    const isRedTeam = team.id === 'gs' || team.id === 'ts';
    const jersey = isRedTeam ? '#1d4ed8' : '#dc2626';
    const trim = isRedTeam ? '#facc15' : '#ffffff';
    return `
      <svg viewBox="0 0 90 140" xmlns="http://www.w3.org/2000/svg">
        <!-- Bacaklar & Krampon -->
        <rect x="27" y="92" width="12" height="36" rx="5" fill="#e5b895"/>
        <rect x="51" y="92" width="12" height="36" rx="5" fill="#e5b895"/>
        <rect x="27" y="106" width="12" height="20" rx="4" fill="${jersey}"/>
        <rect x="51" y="106" width="12" height="20" rx="4" fill="${jersey}"/>
        <ellipse cx="33" cy="130" rx="10" ry="5" fill="#111827"/>
        <ellipse cx="57" cy="130" rx="10" ry="5" fill="#111827"/>
        <!-- Şort -->
        <path d="M23 72 H67 L69 98 H48 L45 86 L42 98 H21 Z" fill="#0f172a"/>
        <!-- Gövde & Kollar -->
        <path d="M18 36 L30 31 H60 L72 36 L82 64 L70 70 L66 56 L66 74 H24 L24 56 L20 70 L8 64 Z" fill="${jersey}" stroke="rgba(0,0,0,0.35)" stroke-width="1.8"/>
        <path d="M32 31 L45 41 L58 31" fill="none" stroke="${trim}" stroke-width="3.2"/>
        <text x="45" y="61" text-anchor="middle" fill="${trim}" font-family="'Oswald', sans-serif" font-size="18" font-weight="700">9</text>
        <!-- Kafa -->
        <rect x="39" y="23" width="12" height="10" fill="#d4a07a"/>
        <circle cx="45" cy="16" r="12" fill="#e5b895"/>
        <path d="M33 15 C33 4, 57 4, 57 15 C51 10, 39 10, 33 15 Z" fill="#18181b"/>
        <circle cx="40.5" cy="17" r="1.6" fill="#111318"/>
        <circle cx="49.5" cy="17" r="1.6" fill="#111318"/>
      </svg>
    `;
  }

  function buildUserKeeperPOVSVG(team, char, number, name) {
    const activeKit = getKit();
    const gkKit =
      activeKit && (activeKit.tag === 'Kaleci' || activeKit.pattern === 'keeper-geo')
        ? activeKit
        : getTeamKeeperKit(team);
    const gearVis = getGearVisuals(team);
    const primary = gkKit.primary || '#10b981';
    const secondary = gkKit.secondary || '#047857';
    const accent = gkKit.accent || '#064e3b';
    const cuff = gkKit.cuff || accent;
    const textCol = gkKit.backTextColor || gkKit.textColor || '#ffffff';
    const cleanName = formatPlayerName(name);
    const numStr = String(number);
    const shoulderScale = char.build === 'broad' ? 1.05 : char.build === 'agile' ? 0.96 : 1;

    let extraHair = '';
    if (char.hairStyle === 'ponytail') {
      extraHair = `
        <circle cx="110" cy="34" r="4.5" fill="${team.accent}"/>
        <path d="M105 36 C101 49, 104 62, 110 68 C116 62, 119 49, 115 36 Z" fill="${char.hairColor}"/>
      `;
    } else if (char.hairStyle === 'curly') {
      extraHair = `
        <g fill="${char.hairColor}">
          <circle cx="95" cy="20" r="7"/>
          <circle cx="105" cy="14" r="7.5"/>
          <circle cx="116" cy="14" r="7.5"/>
          <circle cx="125" cy="21" r="7"/>
        </g>
      `;
    }

    const captainArmband = state.captain
      ? `
        <g transform="translate(154, 71) rotate(-32)">
          <rect x="0" y="0" width="16" height="8" rx="2" fill="#f5c451" stroke="#111318" stroke-width="1"/>
          <text x="8" y="6.4" text-anchor="middle" fill="#111318" font-family="Oswald, sans-serif" font-size="6.4" font-weight="700">C</text>
        </g>
      `
      : '';

    return `
      <svg viewBox="0 0 220 210" xmlns="http://www.w3.org/2000/svg">
        <!-- Bacaklar & Kaleci Şortu -->
        <path d="M74 134 H146 L152 178 H115 L110 156 L105 178 H68 Z" fill="${gkKit.shorts || '#0f172a'}" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
        <rect x="74" y="138" width="4" height="38" fill="${gkKit.shortsStripe || primary}" opacity="0.85"/>
        <rect x="142" y="138" width="4" height="38" fill="${gkKit.shortsStripe || primary}" opacity="0.85"/>
        <rect x="74" y="176" width="22" height="28" rx="7" fill="${gkKit.socks || primary}" stroke="rgba(0,0,0,0.28)" stroke-width="1.5"/>
        <rect x="124" y="176" width="22" height="28" rx="7" fill="${gkKit.socks || primary}" stroke="rgba(0,0,0,0.28)" stroke-width="1.5"/>
        <rect x="74" y="182" width="22" height="4.5" fill="${gkKit.socksStripe || accent}"/>
        <rect x="124" y="182" width="22" height="4.5" fill="${gkKit.socksStripe || accent}"/>

        <!-- Atletik Uzanmış Uzun Kaleci Kolları -->
        <path d="M68 78 L28 50" stroke="${primary}" stroke-width="22" stroke-linecap="round"/>
        <path d="M152 78 L192 50" stroke="${primary}" stroke-width="22" stroke-linecap="round"/>
        <path d="M68 78 L28 50" stroke="${secondary}" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
        <path d="M152 78 L192 50" stroke="${secondary}" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
        <path d="M40 58 L32 52" stroke="${cuff}" stroke-width="22" stroke-linecap="butt"/>
        <path d="M180 58 L188 52" stroke="${cuff}" stroke-width="22" stroke-linecap="butt"/>

        <!-- Kaleci Gövdesi / Forması (Soyunma Odasındaki Kaleci Formasıyla Birebir) -->
        <g transform="translate(110, 96) scale(${shoulderScale}, 1) translate(-110, -96)">
          <path d="M64 62 L88 54 H132 L156 62 L148 138 H72 Z" fill="${primary}" stroke="rgba(0,0,0,0.32)" stroke-width="2.2"/>
          <polygon points="72,66 110,94 82,126 70,104" fill="${secondary}" opacity="0.42"/>
          <polygon points="148,66 110,94 138,126 150,104" fill="${secondary}" opacity="0.42"/>
          <polygon points="72,102 110,82 148,102 148,120 110,100 72,120" fill="${secondary}" opacity="0.55"/>
          <path d="M90 54 Q110 66 130 54" fill="none" stroke="${gkKit.collar || accent}" stroke-width="5"/>
          <text x="110" y="83" text-anchor="middle" fill="${textCol}" font-family="'Oswald', sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">${escapeXml(cleanName)}</text>
          <text x="110" y="125" text-anchor="middle" fill="${textCol}" font-family="'Oswald', sans-serif" font-size="40" font-weight="700">${escapeXml(numStr)}</text>
        </g>
        ${captainArmband}

        <!-- Kafa (Sırttan / Kaleci Perspektifi) -->
        <rect x="100" y="42" width="20" height="15" rx="5" fill="${char.skinShadow}"/>
        <circle cx="110" cy="30" r="20" fill="${char.skin}"/>
        <path d="M90 29 C90 10, 130 10, 130 29 C130 40, 121 44, 110 44 C99 44, 90 40, 90 29 Z" fill="${char.hairColor}"/>
        ${gearVis.hasHeadband ? `<rect x="91" y="21" width="38" height="5" rx="2.5" fill="${gearVis.bandColor}" stroke="#111318" stroke-width="0.9"/>` : ''}
        ${extraHair}

        <!-- Büyük Profesyonel Kaleci Eldivenleri (Soyunma Odasında Seçilen 14 Renkten Biri) -->
        <g transform="translate(8, 22)">
          <rect x="4" y="16" width="28" height="28" rx="9" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2.6"/>
          <rect x="5" y="4" width="6" height="16" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <rect x="12" y="1" width="6" height="18" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <rect x="19" y="2" width="6" height="17" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <rect x="26" y="7" width="6" height="14" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <line x1="10" y1="24" x2="26" y2="24" stroke="${gearVis.glove.detail}" stroke-width="2" stroke-linecap="round"/>
          <line x1="11" y1="31" x2="25" y2="31" stroke="${gearVis.glove.detail}" stroke-width="2" stroke-linecap="round"/>
          <rect x="6" y="38" width="24" height="8" rx="3" fill="${gearVis.glove.cuff}" stroke="#0f172a" stroke-width="1.2"/>
        </g>
        <g transform="translate(174, 22)">
          <rect x="4" y="16" width="28" height="28" rx="9" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="2.6"/>
          <rect x="4" y="7" width="6" height="14" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <rect x="11" y="2" width="6" height="17" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <rect x="18" y="1" width="6" height="18" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <rect x="25" y="4" width="6" height="16" rx="3" fill="${gearVis.glove.fill}" stroke="${gearVis.glove.stroke}" stroke-width="1.8"/>
          <line x1="10" y1="24" x2="26" y2="24" stroke="${gearVis.glove.detail}" stroke-width="2" stroke-linecap="round"/>
          <line x1="11" y1="31" x2="25" y2="31" stroke="${gearVis.glove.detail}" stroke-width="2" stroke-linecap="round"/>
          <rect x="6" y="38" width="24" height="8" rx="3" fill="${gearVis.glove.cuff}" stroke="#0f172a" stroke-width="1.2"/>
        </g>
      </svg>
    `;
  }

  function renderKeeperSceneActors() {
    const team = getTeam();
    const char = getChar();
    const cleanName = formatPlayerName(state.name);
    el.keeperAiStriker.innerHTML = buildAiStrikerSVG(team);
    el.keeperUserAvatar.innerHTML = buildUserKeeperPOVSVG(team, char, state.number, cleanName);
    el.keeperHint.innerHTML = `<strong>${escapeXml(team.stadiumName)} • Kaleci Modu:</strong> Ok tuşları (← ↑ → ↓), A/D/Q/E veya fare ile topun gittiği köşeye zamanında atla!`;
  }

  function updateKeeperScoreUI() {
    if (fk.mode === 'timed') {
      el.matchGoals.textContent = String(ta.score);
      el.matchShotNum.textContent = String(ta.saves);
      el.keeperScoreChip.innerHTML = `⏱️ Süreli • Kurtarış: <strong>${ta.saves}</strong> • Puan: <strong>${ta.score}</strong>`;
      return;
    }
    el.matchGoals.textContent = String(gk.saves);
    el.matchScoreMax.textContent = String(gk.totalShots);
    el.matchShotNum.textContent = String(Math.min(gk.shotIndex + 1, gk.totalShots));
    el.matchTotal.textContent = String(gk.totalShots);
    el.keeperScoreChip.innerHTML = `Kurtarılan: <strong>${gk.saves}</strong> / Toplam: <strong>${gk.totalShots}</strong>`;
  }

  function getKeeperGeometry() {
    const arenaRect = el.pitchArena.getBoundingClientRect();
    const goalRect = el.keeperPovGoal.getBoundingClientRect();
    const W = arenaRect.width || 960;
    const H = arenaRect.height || 500;
    const gx0 = goalRect.left - arenaRect.left;
    const gy0 = goalRect.top - arenaRect.top;
    const gw = goalRect.width || W * 0.84;
    const gh = goalRect.height || H * 0.55;
    const spot = KEEPER_SPOTS[gk.shotIndex % KEEPER_SPOTS.length];
    const ballStartX = W * spot.startX;
    const ballStartY = H * spot.startY;
    return { W, H, gx0, gy0, gw, gh, ballStartX, ballStartY, spot };
  }

  function getKeeperZoneTargetPoint(zoneId, geom) {
    const z = KEEPER_ZONES[zoneId] || KEEPER_ZONES.orta;
    return {
      x: geom.gx0 + geom.gw * z.gx,
      y: geom.gy0 + geom.gh * z.gy
    };
  }

  function clearKeeperZoneClasses() {
    el.keeperZonesGrid.querySelectorAll('.keeper-zone-btn').forEach((btn) => {
      btn.classList.remove('hovered', 'chosen', 'conceded');
    });
    el.keeperDiveBtns.querySelectorAll('.keeper-dive-btn').forEach((btn) => {
      btn.classList.remove('active');
    });
  }

  function setKeeperHoverZone(zoneId, fromMouse = false) {
    if (!KEEPER_ZONES[zoneId]) return;
    const changed = gk.hoverZone !== zoneId;
    gk.hoverZone = zoneId;
    if (fromMouse && gk.phase === 'flight') {
      gk.mouseMovedInFlight = true;
      if (changed) gk.hoverZoneEnteredT = gk.flightT;
    }

    if (!gk.doveZone) {
      el.keeperZonesGrid.querySelectorAll('.keeper-zone-btn').forEach((btn) => {
        btn.classList.toggle('hovered', btn.dataset.zone === zoneId);
      });
      el.keeperUserAvatar.classList.remove('hover-left', 'hover-right');
      if (zoneId === 'sol-ust' || zoneId === 'sol-alt') {
        el.keeperUserAvatar.classList.add('hover-left');
      } else if (zoneId === 'sag-ust' || zoneId === 'sag-alt') {
        el.keeperUserAvatar.classList.add('hover-right');
      }
    }
  }

  function applyKeeperDivePose(zoneId) {
    el.keeperUserAvatar.classList.remove(
      'career-free-move',
      'hover-left',
      'hover-right',
      'dive-sol-ust',
      'dive-sol-alt',
      'dive-orta',
      'dive-sag-ust',
      'dive-sag-alt'
    );
    if (zoneId) {
      el.keeperUserAvatar.style.left = '';
      el.keeperUserAvatar.style.bottom = '';
      el.keeperUserAvatar.style.transform = '';
      el.keeperUserAvatar.classList.add(`dive-${zoneId}`);
    }
  }

  function drawKeeperFxFrame(currentBall = null, showTargetCue = false) {
    if (!fk.active || !isKeeperPlayMode()) return;
    const { ctx, W, H } = syncFkCanvasSize();
    ctx.clearRect(0, 0, W, H);

    const geom = getKeeperGeometry();

    // Şut uçuşu sırasında hedefin köşe ipucu halkası (Zor modda daha kısa ve geç görünür)
    const isHardCue = state.difficulty === 'hard';
    const cueMinT = isHardCue ? 0.24 : 0.14;
    const cueMaxT = isHardCue ? 0.84 : 0.94;
    if (showTargetCue && gk.phase === 'flight' && gk.flightT >= cueMinT && gk.flightT <= cueMaxT) {
      const targetPt = getKeeperZoneTargetPoint(gk.targetZone, geom);
      const pulse = Math.sin(gk.flightT * Math.PI);
      const radius = 34 - gk.flightT * 16;
      ctx.save();
      ctx.beginPath();
      ctx.arc(targetPt.x, targetPt.y, Math.max(12, radius), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(250, 204, 21, ${(0.35 + 0.5 * pulse).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.restore();
    }

    // Şut öncesi top gölgesi (forvetin önünde)
    if (gk.phase === 'prepare') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(geom.ballStartX, geom.ballStartY + 11, 11, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fill();
      ctx.restore();
    }

    // Gelen topun hareket izi
    if (gk.trail.length > 1) {
      for (let i = 1; i < gk.trail.length; i++) {
        const prev = gk.trail[i - 1];
        const curr = gk.trail[i];
        const ratio = i / gk.trail.length;
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.strokeStyle = '#f97316';
        ctx.globalAlpha = ratio * 0.72;
        ctx.lineWidth = Math.max(2, 12 * curr.scale * ratio);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Topun yer gölgesi
    if (currentBall) {
      const hAbove = Math.max(0, currentBall.groundY - currentBall.y);
      const sScale = Math.max(0.28, currentBall.scale * (1 - hAbove / 320));
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(currentBall.x, currentBall.groundY + 8, 15 * sScale, 5 * sScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.max(0.14, 0.45 - hAbove / 340)})`;
      ctx.fill();
      ctx.restore();
    }

    // Kurtarış konfetisi
    if (fk.confetti.length > 0) {
      fk.confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.18;
        c.rot += c.vrot;
        c.life -= 0.015;
        if (c.life > 0) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = Math.max(0, c.life);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
          ctx.restore();
        }
      });
      fk.confetti = fk.confetti.filter((c) => c.life > 0);
    }
  }

  function pickKeeperTargetZone() {
    const isHard = state.difficulty === 'hard';
    let chosen;
    if (isHard) {
      // Zor modda şutlar ağırlıklı olarak 4 zorlu köşeye (özellikle üst 90'lara) dağılır; orta şut çok nadirdir
      const hardPool = ['sol-ust', 'sag-ust', 'sol-ust', 'sag-ust', 'sol-alt', 'sag-alt', 'sol-alt', 'sag-alt', 'orta'];
      chosen = hardPool[Math.floor(Math.random() * hardPool.length)];
      if (chosen === gk.lastZone) {
        const corners = ['sol-ust', 'sag-ust', 'sol-alt', 'sag-alt'].filter((z) => z !== gk.lastZone);
        chosen = corners[Math.floor(Math.random() * corners.length)];
      }
    } else {
      chosen = KEEPER_ZONE_KEYS[Math.floor(Math.random() * KEEPER_ZONE_KEYS.length)];
      if (chosen === gk.lastZone && gk.sameZoneStreak >= 1) {
        const others = KEEPER_ZONE_KEYS.filter((z) => z !== gk.lastZone);
        chosen = others[Math.floor(Math.random() * others.length)];
      }
    }
    if (chosen === gk.lastZone) gk.sameZoneStreak += 1;
    else gk.sameZoneStreak = 0;
    gk.lastZone = chosen;
    return chosen;
  }

  function triggerKeeperDive(zoneId, allowDiagonalUpgrade = false) {
    if (!fk.active || !isKeeperPlayMode()) return;
    if (fk.mode === 'timed' && !ta.running) return;
    if (!KEEPER_ZONES[zoneId]) return;
    if (gk.phase !== 'prepare' && gk.phase !== 'flight') return;

    const now = performance.now();

    // Eğer oyuncu az önce (<=160ms) 'orta' (↑/W) bastıysa ve hemen sol/sağ eklediyse çapraza yükselt
    if (gk.doveZone) {
      if (allowDiagonalUpgrade && gk.doveZone === 'orta' && zoneId !== 'orta' && now - gk.lastOrtaDiveTime <= 170) {
        gk.doveZone = zoneId;
        applyKeeperDivePose(zoneId);
        el.keeperZonesGrid.querySelectorAll('.keeper-zone-btn').forEach((btn) => {
          btn.classList.toggle('chosen', btn.dataset.zone === zoneId);
        });
        el.keeperDiveBtns.querySelectorAll('.keeper-dive-btn').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.zone === zoneId);
        });
      }
      return;
    }

    gk.doveZone = zoneId;
    gk.diveTimeMs = now;
    if (zoneId === 'orta') gk.lastOrtaDiveTime = now;

    playClick();
    applyKeeperDivePose(zoneId);

    el.keeperZonesGrid.querySelectorAll('.keeper-zone-btn').forEach((btn) => {
      btn.classList.remove('hovered');
      btn.classList.toggle('chosen', btn.dataset.zone === zoneId);
    });
    el.keeperDiveBtns.querySelectorAll('.keeper-dive-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.zone === zoneId);
    });

    const reflexUpg = state.upgrades.reflex;
    const isHard = state.difficulty === 'hard';
    if (gk.phase === 'prepare') {
      const timeUntilKick = gk.prepareStartMs + gk.prepareDurationMs - now;
      const earlyCutoff = isHard ? 150 + reflexUpg * 16 : 220 + reflexUpg * 24;
      if (timeUntilKick > earlyCutoff) {
        gk.diveTiming = 'early';
        el.keeperTimingPill.textContent = '⏱️ ÇOK ERKEN ATLADIN!';
        el.keeperTimingPill.className = 'keeper-timing-pill warn';
      } else {
        gk.diveTiming = 'perfect';
        el.keeperTimingPill.textContent = `⚡ ${KEEPER_ZONES[zoneId].label.toUpperCase()}!`;
        el.keeperTimingPill.className = 'keeper-timing-pill live';
      }
    } else if (gk.phase === 'flight') {
      const perfectCutoff = isHard ? Math.min(0.72, 0.62 + reflexUpg * 0.02) : Math.min(0.92, 0.8 + reflexUpg * 0.025);
      const lateFailCutoff = Math.min(0.84, perfectCutoff + 0.1);
      if (gk.flightT <= perfectCutoff) {
        gk.diveTiming = 'perfect';
        el.keeperTimingPill.textContent = `⚡ ${KEEPER_ZONES[zoneId].label.toUpperCase()}!`;
        el.keeperTimingPill.className = 'keeper-timing-pill live';
      } else if (isHard && gk.flightT > lateFailCutoff) {
        gk.diveTiming = 'too-late';
        el.keeperTimingPill.textContent = '⏱️ GEÇ TEPKİ!';
        el.keeperTimingPill.className = 'keeper-timing-pill warn';
      } else {
        gk.diveTiming = 'late-ok';
        el.keeperTimingPill.textContent = `🧤 SON ANDA ${KEEPER_ZONES[zoneId].label.toUpperCase()}!`;
        el.keeperTimingPill.className = 'keeper-timing-pill ready';
      }
    }
  }

  function setupKeeperShot() {
    if (fk.mode === 'timed' && !ta.running) return;
    rollWind(state.weather);
    clearTimeout(gk.runupTimeoutId);
    clearTimeout(gk.kickTimeoutId);
    clearTimeout(gk.nextTimeoutId);
    cancelAnimationFrame(gk.rafId);
    clearMissReactions();

    const isTimed = fk.mode === 'timed';
    const isHardPrep = state.difficulty === 'hard';
    gk.phase = 'prepare';
    gk.trail = [];
    fk.confetti = [];
    gk.doveZone = null;
    gk.diveTiming = null;
    gk.flightT = 0;
    gk.mouseMovedInFlight = false;
    gk.hoverZoneEnteredT = 0;
    gk.targetZone = pickKeeperTargetZone();
    gk.prepareStartMs = performance.now();
    gk.prepareDurationMs = isTimed ? (isHardPrep ? 600 : 740) : isHardPrep ? 720 : 960;

    const geom = getKeeperGeometry();
    const spot = geom.spot;

    if (isTimed) {
      const comboBadge = ta.combo >= 2 ? ` • 🔥 x${Math.min(4, ta.combo)} KOMBO` : '';
      el.fkDistanceBadge.textContent = `⏱️ SÜRELİ KALECİ (${ta.duration}s) • KURTARIŞ: ${ta.saves}${comboBadge}`;
      updateKeeperScoreUI();
    } else if (fk.mode === 'career') {
      const stage = getCurrentCareerStage();
      resetCareerMoveForShot(0.5);
      el.fkDistanceBadge.textContent = `🏆 AŞAMA ${stage.id}/${CAREER_STAGES.length} • ${spot.label} • GÖREV: ${gk.saves}/${stage.targetCount}`;
      updateKeeperScoreUI();
      updateCareerEnvBar();
      syncClutchForCurrentShot(gk.shotIndex, gk.totalShots);
    } else {
      el.fkDistanceBadge.textContent = spot.label;
      updateKeeperScoreUI();
      syncClutchForCurrentShot(gk.shotIndex, gk.totalShots);
    }

    el.shotBanner.classList.add('hidden');
    el.keeperPovGoal.classList.remove('net-shake');
    clearKeeperZoneClasses();
    applyKeeperDivePose(null);
    setKeeperHoverZone(gk.hoverZone, false);

    // AI Forveti ilgili penaltı veya frikik noktasına yerleştir
    el.keeperAiStriker.classList.remove('running', 'kicking');
    el.keeperAiStriker.style.left = `${spot.startX * 100}%`;
    el.keeperAiStriker.style.top = `${(spot.startY - 0.11) * 100}%`;

    // Topu forvetin ayağına koy
    el.fkBall.classList.remove('behind-wall');
    el.fkBall.style.left = `${geom.ballStartX}px`;
    el.fkBall.style.top = `${geom.ballStartY}px`;
    el.fkBall.style.transform = 'translate(-50%, -50%) scale(0.42) rotate(0deg)';

    el.keeperTimingPill.textContent = '👀 FORVET HAZIRLANIYOR...';
    el.keeperTimingPill.className = 'keeper-timing-pill ready';

    drawKeeperFxFrame(null, false);

    gk.runupTimeoutId = setTimeout(() => {
      if (!fk.active || !isKeeperPlayMode() || gk.phase !== 'prepare') return;
      el.keeperAiStriker.classList.add('running');
      el.keeperTimingPill.textContent = '⚡ ŞUT GELİYOR!';
    }, isTimed ? 360 : 480);

    gk.kickTimeoutId = setTimeout(() => {
      if (!fk.active || !isKeeperPlayMode() || gk.phase !== 'prepare') return;
      launchKeeperBall();
    }, gk.prepareDurationMs);
  }

  function launchKeeperBall() {
    gk.phase = 'flight';
    gk.flightT = 0;
    gk.trail = [];

    el.keeperAiStriker.classList.remove('running');
    el.keeperAiStriker.classList.add('kicking');
    playKick();

    if (!gk.doveZone) {
      el.keeperTimingPill.textContent = '🧤 ŞİMDİ ATLA!';
      el.keeperTimingPill.className = 'keeper-timing-pill live';
    }

    const geom = getKeeperGeometry();
    const diff = getDifficultyConfig();
    const isHard = diff.id === 'hard';
    const targetPt = getKeeperZoneTargetPoint(gk.targetZone, geom);
    const startX = geom.ballStartX;
    const startY = geom.ballStartY;
    const minFlightMs = isHard ? 440 : 600;
    const reflexBonusMs = state.upgrades.reflex * (isHard ? 20 : 32);
    const duration = Math.max(minFlightMs, geom.spot.flightMs + diff.keeperFlightDelta + reflexBonusMs);
    const extraHardWhip = isHard
      ? (gk.targetZone.startsWith('sol') ? -1 : gk.targetZone.startsWith('sag') ? 1 : Math.random() > 0.5 ? 1 : -1) *
        (26 + Math.random() * 24)
      : 0;
    const windAirBowPx = getWindForce() * 18;
    const curvePx = geom.spot.curve * (diff.keeperCurveMult || 1) + extraHardWhip + windAirBowPx;
    const isHigh = gk.targetZone === 'sol-ust' || gk.targetZone === 'sag-ust';
    const arcLift = isHigh ? (isHard ? 52 : 64) : gk.targetZone === 'orta' ? 42 : 24;
    const startTime = performance.now();

    const tickFlight = (now) => {
      if (!fk.active || !isKeeperPlayMode() || gk.phase !== 'flight') return;
      const t = Math.min(1, (now - startTime) / duration);
      gk.flightT = t;

      // Zor modda pasif fare hover'ı yerine aktif tıklama veya yön tuşu gerekir
      if (!isHard && !gk.doveZone && gk.mouseMovedInFlight && t >= 0.72 && gk.hoverZoneEnteredT <= 0.78) {
        triggerKeeperDive(gk.hoverZone, false);
      }

      const easeT = t < 0.5 ? 2 * t * t * 0.35 + t * 0.65 : t;
      const x = startX + (targetPt.x - startX) * easeT + curvePx * Math.sin(Math.PI * t);
      const linearY = startY + (targetPt.y - startY) * easeT;
      const y = linearY - arcLift * Math.sin(Math.PI * t);
      const groundY = startY + (geom.gy0 + geom.gh - 8 - startY) * easeT;
      const scale = 0.42 + 0.96 * t;

      el.fkBall.style.left = `${x}px`;
      el.fkBall.style.top = `${y}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${(t * 540).toFixed(1)}deg)`;

      const pt = { x, y, groundY, scale };
      gk.trail.push(pt);
      if (gk.trail.length > 16) gk.trail.shift();
      drawKeeperFxFrame(pt, true);

      if (t < 1) {
        gk.rafId = requestAnimationFrame(tickFlight);
      } else {
        resolveKeeperShot(pt);
      }
    };

    gk.rafId = requestAnimationFrame(tickFlight);
  }

  function resolveKeeperShot(impactPt) {
    gk.phase = 'result';
    const target = gk.targetZone;
    const dove = gk.doveZone;

    const isHard = state.difficulty === 'hard';
    // Doğru köşe + doğru zamanlama kontrolü (Zor modda geç tepki ve pasif orta bekleme kurtarmaz)
    let isSaved = false;
    let bannerText = '';
    let bannerClass = 'save';

    if (dove === target && gk.diveTiming !== 'early' && gk.diveTiming !== 'too-late') {
      isSaved = true;
      bannerText = gk.diveTiming === 'late-ok' ? 'PARMAK UCUYLA KURTARDI! 🧤' : 'PANTER KURTARIŞ! 🧤';
      bannerClass = 'goal';
    } else if (!isHard && !dove && target === 'orta' && gk.hoverZone === 'orta') {
      isSaved = true;
      applyKeeperDivePose('orta');
      bannerText = 'GÖĞSÜYLE KURTARDI! 🧤';
      bannerClass = 'goal';
    } else {
      isSaved = false;
      if (gk.diveTiming === 'early') {
        bannerText = 'ERKEN ATLADIN! GOL! ⚽';
      } else if (gk.diveTiming === 'too-late') {
        bannerText = 'GEÇ TEPKİ! GOL! ⚽';
      } else if (!dove) {
        bannerText = 'GEÇ KALDIN! GOL! ⚽';
      } else {
        bannerText = 'TERS KÖŞE! GOL! ⚽';
      }
      bannerClass = 'save';
    }

    const isTimed = fk.mode === 'timed';
    const wasClutch = !isTimed && clutchState.active;
    const m = clutchState.minute;
    gk.shotIndex += 1;

    if (isTimed) {
      if (!ta.running) return;
      ta.shots += 1;
      if (isSaved) {
        ta.saves += 1;
        ta.combo += 1;
        if (ta.combo > ta.maxCombo) ta.maxCombo = ta.combo;
        const mult = Math.min(4, ta.combo);
        const earned = 150 * mult;
        ta.score += earned;
        bannerText = `${bannerText} +${earned}${ta.combo >= 2 ? ` (x${mult})` : ''}`;
        if (ta.remainingMs <= 10000) {
          ta.lastTenSecondGoal = true;
          playClutchVictoryBoost();
        }
      } else {
        ta.combo = 0;
      }
    } else {
      gk.results.push(isSaved);
      if (isSaved) {
        gk.saves += 1;
      }
    }

    updateKeeperScoreUI();
    if (fk.mode === 'career') updateCareerEnvBar();
    renderMatchDots();

    if (isSaved) {
      playSaveSound();
      if (wasClutch) {
        clutchState.result = 'success';
        clutchState.note = `⏱️ ${m}'te EFSANE SON DAKİKA KURTARIŞI! Kalede devleştin!`;
        bannerText = `${m}'TE KURTARDI! 🧤🔥`;
        playClutchVictoryBoost();
        spawnGoalConfetti(impactPt.x, impactPt.y);
      }
      setTimeout(() => {
        if (fk.active && isKeeperPlayMode()) playGoalFanfare({ speakGoal: false });
      }, 110);
      setCrowdMood('goal');
      spawnGoalConfetti(impactPt.x, impactPt.y);
      el.keeperTimingPill.textContent = '✅ MÜKEMMEL KURTARIŞ!';
      el.keeperTimingPill.className = 'keeper-timing-pill live';
      el.keeperZonesGrid.querySelectorAll('.keeper-zone-btn').forEach((btn) => {
        btn.classList.toggle('chosen', btn.dataset.zone === target);
      });

      // Topun eldivenlerden sekip dışarı açılması animasyonu
      const rebDir = target.startsWith('sol') ? -1 : target.startsWith('sag') ? 1 : (Math.random() > 0.5 ? 1 : -1);
      const rebStart = performance.now();
      const rebTick = (now) => {
        if (!fk.active || !isKeeperPlayMode()) return;
        const p = Math.min(1, (now - rebStart) / 420);
        const rx = impactPt.x + rebDir * 130 * p;
        const ry = impactPt.y - 75 * Math.sin(Math.PI * p) + 45 * p;
        const rScale = Math.max(0.55, impactPt.scale - 0.35 * p);
        el.fkBall.style.left = `${rx}px`;
        el.fkBall.style.top = `${ry}px`;
        el.fkBall.style.transform = `translate(-50%, -50%) scale(${rScale.toFixed(3)}) rotate(${(p * 360).toFixed(1)}deg)`;
        drawKeeperFxFrame({ x: rx, y: ry, groundY: impactPt.groundY, scale: rScale }, false);
        if (p < 1 || fk.confetti.length > 0) {
          gk.rafId = requestAnimationFrame(rebTick);
        }
      };
      gk.rafId = requestAnimationFrame(rebTick);
    } else {
      playCrowdGroan();
      setCrowdMood('miss');
      el.keeperPovGoal.classList.add('net-shake');
      if (wasClutch) {
        clutchState.result = 'fail';
        clutchState.note = `⏱️ ${m}'te son dakika şutunda gole engel olunamadı!`;
        bannerText = `${m}'TE GOL YEDİN! 😱`;
      }
      el.keeperTimingPill.textContent = `⚽ TOP ${KEEPER_ZONES[target].label.toUpperCase()} KÖŞEDE!`;
      el.keeperTimingPill.className = 'keeper-timing-pill warn';
      el.keeperZonesGrid.querySelectorAll('.keeper-zone-btn').forEach((btn) => {
        if (btn.dataset.zone === target) btn.classList.add('conceded');
      });
    }

    el.shotBanner.textContent = bannerText;
    el.shotBanner.className = `shot-banner ${bannerClass}`;

    gk.nextTimeoutId = setTimeout(() => {
      if (!fk.active || !isKeeperPlayMode()) return;
      cancelAnimationFrame(gk.rafId);
      if (isTimed) {
        if (ta.running) setupKeeperShot();
      } else if (gk.shotIndex >= gk.totalShots) {
        finishMatch();
      } else {
        setupKeeperShot();
      }
    }, isTimed ? (isSaved ? 780 : 840) : isSaved ? 1450 : 1550);
  }

  function handleKeeperKeyDown(e) {
    if (!fk.active || !isKeeperPlayMode()) return;
    if (!el.matchSummary.classList.contains('hidden')) return;

    const code = e.code;
    const keyLower = (e.key || '').toLowerCase();
    // Kariyer Kaleci aşamasında şut öncesi hazırlıkta WASD serbest 3D konumlandırma yapar
    if (
      fk.mode === 'career' &&
      gk.phase === 'prepare' &&
      (code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD')
    ) {
      e.preventDefault();
      careerMove.keys.add(code);
      return;
    }
    const isKeeperKey =
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'Space' ||
      keyLower === 'a' ||
      keyLower === 'd' ||
      keyLower === 'w' ||
      keyLower === 's' ||
      keyLower === 'q' ||
      keyLower === 'e';

    if (!isKeeperKey) return;
    e.preventDefault();
    gk.keysHeld.add(code);

    const now = performance.now();
    const upActive = gk.keysHeld.has('ArrowUp') || gk.keysHeld.has('KeyW') || now - gk.lastUpKeyTime <= 240;
    const downActive = gk.keysHeld.has('ArrowDown') || gk.keysHeld.has('KeyS') || now - gk.lastDownKeyTime <= 240;
    const leftActive = gk.keysHeld.has('ArrowLeft') || gk.keysHeld.has('KeyA');
    const rightActive = gk.keysHeld.has('ArrowRight') || gk.keysHeld.has('KeyD');

    if (keyLower === 'q') {
      triggerKeeperDive('sol-ust', true);
    } else if (keyLower === 'e') {
      triggerKeeperDive('sag-ust', true);
    } else if (code === 'ArrowUp' || keyLower === 'w') {
      gk.lastUpKeyTime = now;
      if (leftActive) triggerKeeperDive('sol-ust', true);
      else if (rightActive) triggerKeeperDive('sag-ust', true);
      else triggerKeeperDive('orta', false);
    } else if (code === 'ArrowDown' || keyLower === 's' || code === 'Space') {
      gk.lastDownKeyTime = now;
      if (leftActive) triggerKeeperDive('sol-alt', true);
      else if (rightActive) triggerKeeperDive('sag-alt', true);
      else triggerKeeperDive('orta', false);
    } else if (code === 'ArrowLeft' || keyLower === 'a') {
      const zone = upActive && !downActive ? 'sol-ust' : 'sol-alt';
      triggerKeeperDive(zone, true);
    } else if (code === 'ArrowRight' || keyLower === 'd') {
      const zone = upActive && !downActive ? 'sag-ust' : 'sag-alt';
      triggerKeeperDive(zone, true);
    }
  }

  function handleKeeperKeyUp(e) {
    gk.keysHeld.delete(e.code);
  }

  /* ----- MOD GEÇİŞİ (FRİKİK <-> PENALTI <-> KALECİ <-> HEDEF <-> SÜRELİ <-> 2 KİŞİLİK <-> 1v1 <-> KARİYER) ----- */
  function setArenaMode(mode, silent = false) {
    const nextMode =
      mode === 'career'
        ? 'career'
        : mode === 'onevone'
          ? 'onevone'
          : mode === 'versus'
            ? 'versus'
            : mode === 'timed'
              ? 'timed'
              : mode === 'target'
                ? 'target'
                : mode === 'keeper'
                  ? 'keeper'
                  : mode === 'penalty'
                    ? 'penalty'
                    : 'freekick';
    if (!silent) playClick();

    stopAllArenaLoops();
    clearCareer3DVisuals();
    resetClutchSeries();
    fk.mode = nextMode;
    fk.shooting = false;
    pen.shooting = false;
    fk.isDraggingGoal = false;

    const isCareer = nextMode === 'career';
    const isStandaloneOneVOne = nextMode === 'onevone';
    const isTimed = nextMode === 'timed';
    const isVersus = nextMode === 'versus';
    const careerStage = isCareer ? getCurrentCareerStage() : null;
    const playMode = isCareer ? careerStage.subMode : isVersus ? vs.subMode : isTimed ? ta.subMode : nextMode;
    const isPen = playMode === 'penalty';
    const isKeeper = playMode === 'keeper';
    const isTarget = playMode === 'target';
    const isOneVOne = playMode === 'onevone';

    // Varsayılan atış sayılarını normal modlar için koru; kariyerde aşama sayısını uygula
    fk.totalShots = isCareer && (playMode === 'freekick' || playMode === 'onevone') ? careerStage.totalShots : 5;
    pen.totalShots = isCareer && playMode === 'penalty' ? careerStage.totalShots : 5;
    gk.totalShots = isCareer && playMode === 'keeper' ? careerStage.totalShots : 5;
    tgt.totalShots = isCareer && playMode === 'target' ? careerStage.totalShots : 7;

    // Üst mod butonları aktiflik
    el.arenaModeSwitcher.querySelectorAll('.mode-switch-btn').forEach((btn) => {
      const act = btn.dataset.mode === nextMode;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    // Saha düzenini ve alt kontrol panelini moda (veya alt moda) göre değiştir
    el.pitchArena.classList.toggle('mode-penalty', isPen);
    el.pitchArena.classList.toggle('mode-keeper', isKeeper);
    el.pitchArena.classList.toggle('mode-target', isTarget);
    el.pitchArena.classList.toggle('mode-timed', isTimed);
    el.pitchArena.classList.toggle('mode-career', isCareer);
    el.pitchArena.classList.toggle('mode-onevone', isOneVOne);
    el.fkControls.classList.toggle('hidden', isPen || isKeeper);
    el.penControls.classList.toggle('hidden', !isPen);
    el.keeperControls.classList.toggle('hidden', !isKeeper);
    if (el.timedDurationGroup) el.timedDurationGroup.classList.toggle('hidden', !isTimed);
    if (el.timedSubmodeGroup) el.timedSubmodeGroup.classList.toggle('hidden', !isTimed);
    if (el.versusSubmodeGroup) el.versusSubmodeGroup.classList.toggle('hidden', !isVersus);
    if (el.versusP2TeamGroup) el.versusP2TeamGroup.classList.toggle('hidden', !isVersus);
    if (el.versusP2NameGroup) el.versusP2NameGroup.classList.toggle('hidden', !isVersus);
    if (el.versusHud) el.versusHud.classList.toggle('hidden', !isVersus);
    if (el.careerEnvGroup) el.careerEnvGroup.classList.toggle('hidden', !isCareer);
    if (el.careerWasdHint) el.careerWasdHint.classList.toggle('hidden', !(isCareer || isStandaloneOneVOne));
    if (el.onevoneTimingPill) el.onevoneTimingPill.classList.toggle('hidden', !isOneVOne);
    if (el.matchTotalWrap) el.matchTotalWrap.classList.toggle('hidden', isTimed || isVersus);
    if (el.timedClockBadge) el.timedClockBadge.classList.toggle('hidden', !isTimed);
    el.matchSummary.classList.add('hidden');
    el.summaryNewRecord.classList.add('hidden');
    el.summaryStatsRow.classList.add('hidden');
    el.shotBanner.classList.add('hidden');

    if (isStandaloneOneVOne) {
      fk.shotIndex = 0;
      fk.goals = 0;
      fk.results = [];
      el.matchScoreLabel.textContent = 'GOL';
      el.matchScoreTotal.classList.add('hidden');
      el.matchShotLabel.textContent = '1v1';
      el.matchGoals.textContent = '0';
      el.matchShotNum.textContent = '1';
      el.matchTotal.textContent = String(fk.totalShots);
      el.matchBest.textContent = String(onevone.best);
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';
      if (el.careerWasdHint) {
        el.careerWasdHint.innerHTML = '🎮 <strong>W A S D</strong>: Kaleye Koş &amp; Çalım • <strong>Space / Tıkla</strong>: Vuruş';
      }
      renderMatchDots();
      startCareerMoveLoop();
      requestAnimationFrame(() => {
        if (!fk.active || fk.mode !== 'onevone') return;
        setupFreeKickSpot();
      });
      return;
    }

    if (isCareer) {
      career.started = true;
      saveCareer();
      if (careerStage.weather) setWeather(careerStage.weather, true);
      if (careerStage.difficulty) setDifficulty(careerStage.difficulty, true);
      updateCareerEnvBar();
      el.matchBest.textContent = `${career.careerPoints}P`;
      el.btnRetryMatch.textContent = '🔄 Aşamayı Tekrar Dene';
      startCareerMoveLoop();

      if (isKeeper) {
        gk.shotIndex = 0;
        gk.saves = 0;
        gk.results = [];
        gk.lastZone = null;
        gk.sameZoneStreak = 0;
        gk.hoverZone = 'orta';
        gk.keysHeld.clear();
        el.matchScoreLabel.textContent = 'KURTARIŞ';
        el.matchScoreTotal.classList.remove('hidden');
        el.matchShotLabel.textContent = 'ŞUT';
        renderKeeperSceneActors();
        updateKeeperScoreUI();
        renderMatchDots();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'career' || !isKeeperPlayMode()) return;
          setupKeeperShot();
        });
      } else if (isPen) {
        pen.shotIndex = 0;
        pen.goals = 0;
        pen.results = [];
        pen.power = 50;
        pen.powerDir = 1;
        el.matchScoreLabel.textContent = 'GOL';
        el.matchScoreTotal.classList.add('hidden');
        el.matchShotLabel.textContent = 'PENALTI';
        el.matchGoals.textContent = '0';
        el.matchShotNum.textContent = '1';
        el.matchTotal.textContent = String(pen.totalShots);
        renderMatchDots();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'career' || !isPenaltyPlayMode()) return;
          setupPenaltySpot();
          startPenaltyPowerLoop();
        });
      } else if (isTarget) {
        tgt.shotIndex = 0;
        tgt.hits = 0;
        tgt.score = 0;
        tgt.combo = 0;
        tgt.maxCombo = 0;
        tgt.results = [];
        el.matchScoreLabel.textContent = 'İSABET';
        el.matchScoreTotal.classList.add('hidden');
        el.matchShotLabel.textContent = 'HEDEF';
        el.matchGoals.textContent = '0';
        el.matchShotNum.textContent = '1';
        el.matchTotal.textContent = String(tgt.totalShots);
        renderMatchDots();
        renderDefensiveWall();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'career' || !isTargetPlayMode()) return;
          setupFreeKickSpot();
        });
      } else {
        fk.shotIndex = 0;
        fk.goals = 0;
        fk.results = [];
        el.matchScoreLabel.textContent = 'GOL';
        el.matchScoreTotal.classList.add('hidden');
        el.matchShotLabel.textContent = isOneVOne ? '1v1 POZİSYON' : 'FRİKİK';
        el.matchGoals.textContent = '0';
        el.matchShotNum.textContent = '1';
        el.matchTotal.textContent = String(fk.totalShots);
        renderMatchDots();
        if (!isOneVOne) renderDefensiveWall();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'career' || !isFreeKickLikeMode()) return;
          setupFreeKickSpot();
        });
      }
      return;
    }

    if (isVersus) {
      if (vs.p2TeamId === state.teamId) {
        vs.p2TeamId = getDefaultRivalTeamId(state.teamId);
      }
      vs.turn = 0;
      vs.p1 = { shots: 0, goals: 0, results: [] };
      vs.p2 = { shots: 0, goals: 0, results: [] };

      const wins = getVersusWinRecord();
      el.matchScoreLabel.textContent = 'DERBİ';
      el.matchScoreTotal.classList.add('hidden');
      el.matchShotLabel.textContent = 'SIRA';
      el.matchBest.textContent = `${wins.p1}-${wins.p2}`;
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';
      syncVersusPills();
      renderMatchDots();
      renderVersusHud();

      if (isPen) {
        pen.shotIndex = 0;
        pen.goals = 0;
        pen.results = [];
        pen.power = 50;
        pen.powerDir = 1;
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'versus' || !isPenaltyPlayMode()) return;
          setupPenaltySpot();
          startPenaltyPowerLoop();
          setTimeout(() => {
            if (fk.active && fk.mode === 'versus' && isPenaltyPlayMode() && !pen.shooting && !missFx.active) {
              setupPenaltySpot();
            }
          }, 340);
        });
      } else {
        renderDefensiveWall();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'versus' || !isFreeKickLikeMode()) return;
          setupFreeKickSpot();
          setTimeout(() => {
            if (fk.active && fk.mode === 'versus' && isFreeKickLikeMode() && !fk.shooting && !missFx.active) {
              drawFkFxFrame(null);
            }
          }, 340);
        });
      }
    } else if (isTimed) {
      ta.shots = 0;
      ta.goals = 0;
      ta.targetHits = 0;
      ta.saves = 0;
      ta.score = 0;
      ta.combo = 0;
      ta.maxCombo = 0;
      ta.lastTenSecondGoal = false;
      ta.lastTickSec = -1;

      el.matchScoreLabel.textContent = 'PUAN';
      el.matchScoreTotal.classList.add('hidden');
      el.matchShotLabel.textContent = isKeeper ? 'KURTARIŞ' : 'GOL';
      el.matchGoals.textContent = '0';
      el.matchShotNum.textContent = '0';
      el.matchBest.textContent = String(getTimedBest(ta.duration, ta.subMode));
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';
      syncTimedDurationPills();
      renderMatchDots();
      startTimedClock();

      if (isKeeper) {
        gk.shotIndex = 0;
        gk.saves = 0;
        gk.results = [];
        gk.lastZone = null;
        gk.sameZoneStreak = 0;
        gk.hoverZone = 'orta';
        gk.keysHeld.clear();
        renderKeeperSceneActors();
        updateKeeperScoreUI();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'timed' || !isKeeperPlayMode()) return;
          setupKeeperShot();
        });
      } else if (isPen) {
        pen.shotIndex = 0;
        pen.goals = 0;
        pen.results = [];
        pen.power = 50;
        pen.powerDir = 1;
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'timed' || !isPenaltyPlayMode()) return;
          setupPenaltySpot();
          startPenaltyPowerLoop();
          setTimeout(() => {
            if (fk.active && fk.mode === 'timed' && isPenaltyPlayMode() && !pen.shooting && !missFx.active) {
              setupPenaltySpot();
            }
          }, 340);
        });
      } else {
        renderDefensiveWall();
        requestAnimationFrame(() => {
          if (!fk.active || fk.mode !== 'timed' || !isFreeKickLikeMode()) return;
          setupFreeKickSpot();
          setTimeout(() => {
            if (fk.active && fk.mode === 'timed' && isFreeKickLikeMode() && !fk.shooting && !missFx.active) {
              drawFkFxFrame(null);
            }
          }, 340);
        });
      }
    } else if (isKeeper) {
      gk.shotIndex = 0;
      gk.saves = 0;
      gk.results = [];
      gk.lastZone = null;
      gk.sameZoneStreak = 0;
      gk.hoverZone = 'orta';
      gk.keysHeld.clear();

      el.matchScoreLabel.textContent = 'KURTARILAN';
      el.matchScoreTotal.classList.remove('hidden');
      el.matchShotLabel.textContent = 'ŞUT';
      el.matchBest.textContent = String(gk.best);
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';

      renderKeeperSceneActors();
      updateKeeperScoreUI();
      renderMatchDots();

      requestAnimationFrame(() => {
        if (!fk.active || fk.mode !== 'keeper') return;
        setupKeeperShot();
      });
    } else if (isPen) {
      pen.shotIndex = 0;
      pen.goals = 0;
      pen.results = [];
      pen.power = 50;
      pen.powerDir = 1;

      el.matchScoreLabel.textContent = 'SKOR';
      el.matchScoreTotal.classList.add('hidden');
      el.matchShotLabel.textContent = 'PENALTI';
      el.matchGoals.textContent = '0';
      el.matchShotNum.textContent = '1';
      el.matchTotal.textContent = String(pen.totalShots);
      el.matchBest.textContent = String(pen.best);
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';

      renderMatchDots();
      requestAnimationFrame(() => {
        if (!fk.active || fk.mode !== 'penalty') return;
        setupPenaltySpot();
        startPenaltyPowerLoop();
        setTimeout(() => {
          if (fk.active && fk.mode === 'penalty' && !pen.shooting && !missFx.active) setupPenaltySpot();
        }, 340);
      });
    } else if (isTarget) {
      tgt.shotIndex = 0;
      tgt.hits = 0;
      tgt.score = 0;
      tgt.combo = 0;
      tgt.maxCombo = 0;
      tgt.results = [];

      el.matchScoreLabel.textContent = 'PUAN';
      el.matchScoreTotal.classList.add('hidden');
      el.matchShotLabel.textContent = 'HEDEF';
      el.matchGoals.textContent = '0';
      el.matchShotNum.textContent = '1';
      el.matchTotal.textContent = String(tgt.totalShots);
      el.matchBest.textContent = String(tgt.best);
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';

      renderDefensiveWall();
      renderMatchDots();
      requestAnimationFrame(() => {
        if (!fk.active || fk.mode !== 'target') return;
        setupFreeKickSpot();
        setTimeout(() => {
          if (fk.active && fk.mode === 'target' && !fk.shooting && !missFx.active) drawFkFxFrame(null);
        }, 340);
      });
    } else {
      fk.shotIndex = 0;
      fk.goals = 0;
      fk.results = [];

      el.matchScoreLabel.textContent = 'SKOR';
      el.matchScoreTotal.classList.add('hidden');
      el.matchShotLabel.textContent = 'FRİKİK';
      el.matchGoals.textContent = '0';
      el.matchShotNum.textContent = '1';
      el.matchTotal.textContent = String(fk.totalShots);
      el.matchBest.textContent = String(fk.best);
      el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';

      renderDefensiveWall();
      renderMatchDots();
      requestAnimationFrame(() => {
        if (!fk.active || fk.mode !== 'freekick') return;
        setupFreeKickSpot();
        setTimeout(() => {
          if (fk.active && fk.mode === 'freekick' && !fk.shooting && !missFx.active) drawFkFxFrame(null);
        }, 340);
      });
    }
  }

  function setupFreeKickSpot() {
    cancelPowerCharge();
    clearMissReactions();
    rollWind(state.weather);
    renderShooterPose('normal');
    const spot = getFkSpot();
    const lvl = getFkLevelConfig();
    const isTarget = fk.mode === 'target';
    const isTimed = fk.mode === 'timed';
    const isVersus = fk.mode === 'versus';
    const isCareer = fk.mode === 'career';
    const isStandaloneOneVOne = fk.mode === 'onevone';
    if (isCareer || isStandaloneOneVOne) {
      resetCareerMoveForShot(spot.ballX);
    }
    fk.dir = spot.defaultDir;
    fk.height = spot.defaultHeight;
    fk.curve = spot.defaultCurve;
    fk.power = spot.defaultPower;
    fk.trail = [];
    fk.confetti = [];

    el.fkDir.value = String(fk.dir);
    el.fkHeight.value = String(fk.height);
    el.fkCurve.value = String(fk.curve);
    el.fkPower.value = String(fk.power);

    if (isVersus) {
      const curP = getVersusActivePlayer();
      const pTeam = vs.turn === 0 ? getTeam() : getP2Team();
      const who = vs.turn === 0 ? '1. OYUNCU' : getP2UpperName();
      el.fkDistanceBadge.textContent = `⚔️ ${who} (${pTeam.short}) • ${lvl.distance}m • ŞUT ${curP.shots + 1}/${vs.totalShotsPerPlayer}`;
      el.goalTargetsLayer.innerHTML = '';
      tgt.activeTargets = [];
      renderVersusHud();
      syncClutchForCurrentShot(curP.shots, vs.totalShotsPerPlayer);
    } else if (isTimed) {
      const comboBadge = ta.combo >= 2 ? ` • 🔥 x${Math.min(4, ta.combo)} KOMBO` : '';
      el.matchShotNum.textContent = String(ta.goals);
      if (ta.subMode === 'target') {
        el.fkDistanceBadge.textContent = `⏱️ SÜRELİ HEDEF (${ta.duration}s) • GOL: ${ta.goals} • HEDEF: ${ta.targetHits}${comboBadge}`;
        renderTargetRings();
      } else {
        el.fkDistanceBadge.textContent = `⏱️ SÜRELİ FRİKİK (${ta.duration}s) • ${lvl.distance}m • GOL: ${ta.goals}${comboBadge}`;
        el.goalTargetsLayer.innerHTML = '';
        tgt.activeTargets = [];
      }
    } else if (isStandaloneOneVOne) {
      fk.dir = fk.shotIndex % 2 === 0 ? 38 : -38;
      fk.height = 56;
      fk.curve = fk.shotIndex % 2 === 0 ? -30 : 30;
      fk.power = 66;
      el.fkDir.value = String(fk.dir);
      el.fkHeight.value = String(fk.height);
      el.fkCurve.value = String(fk.curve);
      el.fkPower.value = String(fk.power);
      el.fkDistanceBadge.textContent = `⚡ 1v1 KARŞI KARŞIYA • ${getCareerDistanceMeters()}m • GOL: ${fk.goals}/${fk.totalShots}`;
      el.matchShotNum.textContent = String(Math.min(fk.shotIndex + 1, fk.totalShots));
      el.goalTargetsLayer.innerHTML = '';
      tgt.activeTargets = [];
      updateOneVOneTimingPill();
      syncClutchForCurrentShot(fk.shotIndex, fk.totalShots);
    } else if (isCareer) {
      const stage = getCurrentCareerStage();
      if (isTargetPlayMode()) {
        el.fkDistanceBadge.textContent = `🏆 AŞAMA ${stage.id}/${CAREER_STAGES.length} • ${getCareerDistanceMeters()}m • HEDEF: ${tgt.hits}/${stage.targetCount}`;
        el.matchShotNum.textContent = String(Math.min(tgt.shotIndex + 1, tgt.totalShots));
        renderTargetRings();
        syncClutchForCurrentShot(tgt.shotIndex, tgt.totalShots);
      } else if (isOneVOnePlayMode()) {
        fk.dir = fk.shotIndex % 2 === 0 ? 38 : -38;
        fk.height = 56;
        fk.curve = fk.shotIndex % 2 === 0 ? -30 : 30;
        fk.power = 66;
        el.fkDir.value = String(fk.dir);
        el.fkHeight.value = String(fk.height);
        el.fkCurve.value = String(fk.curve);
        el.fkPower.value = String(fk.power);
        el.fkDistanceBadge.textContent = `⚡ 1v1 KARŞI KARŞIYA • ${getCareerDistanceMeters()}m • GOL: ${fk.goals}/${stage.targetCount}`;
        el.matchShotNum.textContent = String(Math.min(fk.shotIndex + 1, fk.totalShots));
        el.goalTargetsLayer.innerHTML = '';
        tgt.activeTargets = [];
        updateOneVOneTimingPill();
        syncClutchForCurrentShot(fk.shotIndex, fk.totalShots);
      } else {
        el.fkDistanceBadge.textContent = `🏆 AŞAMA ${stage.id}/${CAREER_STAGES.length} • ${getCareerDistanceMeters()}m • GOL: ${fk.goals}/${stage.targetCount}`;
        el.matchShotNum.textContent = String(Math.min(fk.shotIndex + 1, fk.totalShots));
        el.goalTargetsLayer.innerHTML = '';
        tgt.activeTargets = [];
        syncClutchForCurrentShot(fk.shotIndex, fk.totalShots);
      }
      updateCareerEnvBar();
    } else if (isTarget) {
      const comboBadge = tgt.combo >= 2 ? ` • 🔥 x${tgt.combo} KOMBO` : '';
      el.fkDistanceBadge.textContent = `🏹 HEDEF AVI • İSABET: ${tgt.hits}/${tgt.totalShots}${comboBadge}`;
      el.matchShotNum.textContent = String(Math.min(tgt.shotIndex + 1, tgt.totalShots));
      renderTargetRings();
      syncClutchForCurrentShot(tgt.shotIndex, tgt.totalShots);
    } else {
      // Kademeli mesafe ve seviye rozeti ("Mesafe: 20m / 25m / 30m")
      el.fkDistanceBadge.textContent = `Mesafe: ${lvl.distance}m • Seviye ${lvl.level} • ${spot.label}`;
      el.matchShotNum.textContent = String(Math.min(fk.shotIndex + 1, fk.totalShots));
      syncClutchForCurrentShot(fk.shotIndex, fk.totalShots);
    }

    // Seviyeye göre baraj oyuncu sayısı (3 -> 4 -> 5) & hareketini güncelle
    renderDefensiveWall();
    el.defensiveWall.classList.remove('jumping', 'wall-stepping');
    if (isCareer && !isOneVOnePlayMode()) {
      updateCareerDynamicWall(0, true);
    } else {
      el.defensiveWall.classList.remove('career-wall-active');
      el.defensiveWall.style.top = '';
      el.defensiveWall.style.removeProperty('--wall-depth-scale');
      el.defensiveWall.style.left = `${spot.wallX * 100}%`;
    }

    // Kaleci hızını/tepkisini mevcut mesafe seviyesi ve zorluğa göre ayarla
    const diff = getDifficultyConfig();
    const keeperSec = Math.max(0.18, parseFloat(lvl.keeperTransition) + diff.keeperTransDelta).toFixed(2);
    el.goalkeeper.classList.remove('onevone-rushing');
    el.goalkeeper.style.transition = `transform ${keeperSec}s cubic-bezier(0.22, 1, 0.36, 1), left ${keeperSec}s cubic-bezier(0.22, 1, 0.36, 1), bottom 0.32s ease`;
    el.goalkeeper.style.left = isOneVOnePlayMode() ? '50%' : `${spot.keeperX * 100}%`;
    el.goalkeeper.style.bottom = '-4px';
    el.goalkeeper.style.transform = 'translateX(-50%) rotate(0deg)';

    el.shooterAvatar.classList.remove('kicking');
    el.shooterAvatar.style.left = `calc(${spot.ballX * 100}% - 128px)`;

    el.goalFrame.classList.remove('net-shake', 'net-shake-left', 'net-shake-right', 'net-shake-top', 'post-hit');
    el.postCallout.classList.add('hidden');
    hideGoalCelebrationBanner(fk.mode !== 'timed');
    el.shotBanner.classList.add('hidden');
    el.aimCrosshair.classList.remove('hidden');
    el.fkBall.classList.remove('behind-wall');
    el.btnFkShoot.disabled = false;

    const geom = getFkGeometry();
    el.fkBall.style.left = `${geom.ballStartX}px`;
    el.fkBall.style.top = `${geom.ballStartY}px`;
    el.fkBall.style.transform = `translate(-50%, -50%) scale(${lvl.ballStartScale}) rotate(0deg)`;

    if (isCareer || isStandaloneOneVOne) {
      applyCareer3DVisuals(false);
    }
    updateFkLabelsAndCrosshair();
    drawFkFxFrame(null);
  }

  function syncPitchPlayerAndClub() {
    const team = getTeam();
    const char = getChar();
    const kit = getKit();
    const cleanName = formatPlayerName(state.name);
    const stadium = getCurrentStadium();

    el.sbClub.textContent = team.short;
    applyArenaAndStageBg(stadium);
    el.matchPlayerLabel.textContent = `#${state.number} ${cleanName}`;
    el.penHint.innerHTML = `<strong>${escapeXml(team.stadiumName)} • 11m Penaltı:</strong> Kalede köşeye basılı tutarak gücü doldur, yeşil alanda bırak! Sürükleyerek falso ver!`;

    renderShooterPose('normal');
    if (fk.mode === 'versus') renderVersusHud();
    renderDefensiveWall();
    renderKeeperSceneActors();
    renderStadiumCrowd();
    if (isFreeKickLikeMode() && !fk.shooting) {
      drawFkFxFrame(null);
    } else if (isPenaltyPlayMode() && !pen.shooting) {
      drawPenaltyFxFrame(null);
    } else if (isKeeperPlayMode() && gk.phase !== 'flight') {
      drawKeeperFxFrame(null, false);
    }
  }

  function openMatchModal(initialMode = 'freekick') {
    playClick();
    fk.active = true;
    stopAllArenaLoops();

    syncPitchPlayerAndClub();

    document.body.classList.remove('in-locker');
    el.studioScreen.classList.add('hidden');
    el.matchSetupScreen.classList.add('hidden');
    el.matchModal.classList.remove('hidden');
    if (el.btnPlayMatchText) el.btnPlayMatchText.textContent = 'Soyunma Odası';

    const targetMode =
      initialMode === 'career'
        ? 'career'
        : initialMode === 'onevone'
          ? 'onevone'
          : initialMode === 'versus'
          ? 'versus'
          : initialMode === 'timed'
            ? 'timed'
            : initialMode === 'target'
              ? 'target'
              : initialMode === 'keeper'
                ? 'keeper'
                : initialMode === 'penalty'
                  ? 'penalty'
                  : 'freekick';
    state.selectedSetupMode = targetMode;
    setArenaMode(targetMode, true);
    setWeather(state.weather, true);
    setDifficulty(state.difficulty, true);
  }

  function closeMatchModal() {
    returnToLockerRoom();
  }

  function updateAimFromGoalPointer(ev) {
    if (!fk.active || fk.shooting) return;
    const goalRect = el.goalFrame.getBoundingClientRect();
    const relX = (ev.clientX - goalRect.left) / goalRect.width;
    const relY = (ev.clientY - goalRect.top) / goalRect.height;

    const dirVal = Math.round(Math.max(-115, Math.min(115, (relX - 0.5) * 200)));
    const heightVal = Math.round(Math.max(10, Math.min(105, (1 - relY) * 100)));

    fk.dir = dirVal;
    fk.height = heightVal;
    el.fkDir.value = String(dirVal);
    el.fkHeight.value = String(heightVal);

    updateFkLabelsAndCrosshair();
    drawFkFxFrame(null);
  }

  function shootFreeKick() {
    if (!fk.active || fk.shooting) return;
    if (fk.mode === 'timed' && !ta.running) return;
    fk.shooting = true;
    el.btnFkShoot.disabled = true;
    el.aimCrosshair.classList.add('hidden');
    el.shooterAvatar.classList.add('kicking');
    playKick();

    const geom = getFkGeometry();
    const lvl = geom.lvl;
    const diff = getDifficultyConfig();
    const shotParams = {
      dir: Number(fk.dir),
      height: Number(fk.height),
      curve: Number(fk.curve),
      power: Number(fk.power)
    };

    const powerUpg = state.upgrades.power;
    const curveUpg = state.upgrades.curve;
    const isWeak = shotParams.power < 32;
    const isSweetSpot = shotParams.power >= 50 - powerUpg * 1.4 && shotParams.power <= 78 + powerUpg * 1.4;
    const isOverpower = shotParams.power > 88 + powerUpg * 0.8;

    const endPt = evaluateShotPoint(1, geom, shotParams);
    const arrivalRelX = (endPt.finalX - geom.gx0) / geom.gw;
    const arrivalRelY = (endPt.targetY - geom.gy0) / geom.gh;

    // Baraj sıçraması & blok ihtimali zorluğa göre artar (1v1 Karşı Karşıya'da baraj yok)
    const isOneVOne = isOneVOnePlayMode();
    el.defensiveWall.classList.remove('wall-stepping');
    if (isOneVOne) {
      el.goalkeeper.classList.remove('onevone-rushing');
    }
    const wallWillJump = !isOneVOne && Math.random() < diff.wallJumpChance;
    const effectiveJumpPx = wallWillJump ? Math.max(12, lvl.wallJumpPx + diff.wallJumpBonus) : 4;
    const wallPt = evaluateShotPoint(0.45, geom, shotParams);
    const jumpTop = geom.wy0 - effectiveJumpPx;
    const wallBottom = geom.wy0 + geom.wh;
    const hitsWall =
      !isOneVOne &&
      wallPt.x >= geom.wx0 + 6 &&
      wallPt.x <= geom.wx0 + geom.ww - 6 &&
      wallPt.y >= jumpTop &&
      wallPt.y <= wallBottom;

    // Direk çarpışma fiziği (iç köşe -> gol, dış köşe -> sekip dışarı!)
    const postInfo = !hitsWall ? evaluatePostCollision(endPt.finalX, endPt.targetY, geom) : { hit: false };

    const isOut =
      !hitsWall &&
      !postInfo.hit &&
      (isOverpower || endPt.finalX < geom.gx0 + 4 || endPt.finalX > geom.gx1 - 4 || endPt.targetY < geom.gy0 + 3);

    // Kademeli mesafe + zorluk seviyesine göre kaleci reaksiyonu & kurtarış yarıçapı (1v1 zamanlama uyumlu)
    const spot = getFkSpot();
    const isHard = diff.id === 'hard';
    const clampedTargetRel = isHard
      ? Math.max(0.08, Math.min(0.92, arrivalRelX))
      : Math.max(0.12, Math.min(0.88, arrivalRelX));
    const keeperStartRel = isOneVOne ? onevone.keeperX : spot.keeperX;
    const oneVOneTiming = isOneVOne ? onevone.timingZone : null;
    const oneVOneReadDelta = oneVOneTiming === 'sweet' ? -0.1 : oneVOneTiming === 'danger' ? 0.08 : 0.02;
    const oneVOneReachMult = oneVOneTiming === 'sweet' ? 0.74 : oneVOneTiming === 'danger' ? 1.32 : 1.04;
    const rawCurveDeception = (Math.abs(shotParams.curve) / 100) * (0.18 - (lvl.level - 1) * 0.03) + curveUpg * 0.015;
    const curveDeception = rawCurveDeception * (diff.curveResist ?? 1);
    const effReadAcc = Math.max(
      0.38,
      Math.min(0.99, lvl.keeperReadAcc + diff.keeperReadDelta + (isOneVOne ? oneVOneReadDelta : 0))
    );
    const readJitter = isHard ? Math.random() * 0.07 : Math.random() * 0.18;
    const keeperTargetRel = isWeak
      ? clampedTargetRel
      : keeperStartRel + (clampedTargetRel - keeperStartRel) * Math.min(0.99, effReadAcc - curveDeception + readJitter);
    const diveAngle = keeperTargetRel < keeperStartRel - 0.06 ? -54 : keeperTargetRel > keeperStartRel + 0.06 ? 54 : 0;
    const diveBottom = isOneVOne
      ? `${Math.round(-4 - onevone.keeperRush * 26 + (arrivalRelY < 0.45 ? 24 : 6))}px`
      : arrivalRelY < (isHard ? 0.45 : 0.4)
        ? isHard
          ? '36px'
          : '30px'
        : '8px';
    const diveScale = isOneVOne ? 1 + onevone.keeperRush * 0.34 + careerMove.depth * 0.14 : 1;

    const distToKeeper = Math.abs(arrivalRelX - keeperTargetRel);
    const isTopCorner = arrivalRelY < 0.35 && (arrivalRelX < 0.26 || arrivalRelX > 0.74);
    const powerBonus =
      ((isSweetSpot ? 0.048 : Math.max(0, (shotParams.power - 40) / 60) * 0.03) + powerUpg * 0.007) *
      (isHard ? 0.65 : 1);
    const scaledLvlReach = lvl.keeperReach * diff.keeperReachMult * (isOneVOne ? oneVOneReachMult : 1);
    const baseReach = isWeak ? 0.36 : isTopCorner ? scaledLvlReach * (diff.topCornerReachMult ?? 0.68) : scaledLvlReach;
    const curveReachPenalty = ((Math.abs(shotParams.curve) / 100) * 0.028 + curveUpg * 0.005) * (diff.curveResist ?? 1);
    const saveReach = Math.max(isHard ? 0.095 : 0.056, baseReach - powerBonus - curveReachPenalty);
    const minSaveY = diff.minSaveY ?? 0.11;
    const isSaved = !hitsWall && !postInfo.hit && !isOut && distToKeeper < saveReach && (isWeak || arrivalRelY > minSaveY);

    // Uçuş süresi güç, mesafe (20m/25m/30m veya 1v1 yakın mesafe) ve Şut Gücü geliştirmesine göre değişir
    const baseDur = isWeak ? 1280 : isSweetSpot ? 780 : 1020 - (shotParams.power - 30) * 4.2;
    const rawDurationMs = Math.max(520, baseDur + lvl.flightAddMs - powerUpg * 22);
    const durationMs = isOneVOne
      ? Math.max(360, rawDurationMs - Math.round(careerMove.depth * 240))
      : fk.mode === 'timed'
        ? Math.max(430, Math.round(rawDurationMs * 0.85))
        : rawDurationMs;
    const keeperDiveDelay = Math.max(isHard ? 0.04 : 0.08, lvl.keeperDelayT + diff.keeperDelayDelta);
    let startTime = null;
    let wallJumped = false;
    let keeperDived = false;
    let wallDeflected = false;
    fk.trail = [];

    const spinRate = (shotParams.curve >= 0 ? 1 : -1) * (360 + Math.abs(shotParams.curve) * 6.5);

    function animateFlight(now) {
      if (!fk.active) return;
      if (startTime === null) startTime = now;
      const elapsed = Math.max(0, now - startTime);
      const t = Math.min(1, elapsed / durationMs);

      if (!wallJumped && t >= 0.14) {
        wallJumped = true;
        el.defensiveWall.classList.remove('wall-shuffle', 'wall-shuffle-fast');
        if (wallWillJump) {
          el.defensiveWall.classList.add('jumping');
        }
      }

      if (!keeperDived && !hitsWall && t >= keeperDiveDelay) {
        keeperDived = true;
        el.goalkeeper.style.left = `${Math.max(isHard ? 8 : 12, Math.min(isHard ? 92 : 88, keeperTargetRel * 100))}%`;
        el.goalkeeper.style.bottom = diveBottom;
        el.goalkeeper.style.transform = `translateX(-50%) rotate(${diveAngle}deg) scale(${diveScale.toFixed(3)})`;
      }

      // Baraja çarpma anı
      if (hitsWall && t >= 0.45) {
        if (!wallDeflected) {
          wallDeflected = true;
          playWallThud();
          animateDeflection(wallPt, (Math.random() - 0.5) * 160, 120, 'wall');
        }
        return;
      }

      const pt = evaluateShotPoint(t, geom, shotParams);
      if (t > 0.47 && pt.y > geom.wy0 - 10) {
        el.fkBall.classList.add('behind-wall');
      } else {
        el.fkBall.classList.remove('behind-wall');
      }

      el.fkBall.style.left = `${pt.x}px`;
      el.fkBall.style.top = `${pt.y}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${pt.scale.toFixed(3)}) rotate(${(t * spinRate).toFixed(1)}deg)`;

      fk.trail.push({ x: pt.x, y: pt.y, scale: pt.scale });
      if (fk.trail.length > 22) fk.trail.shift();
      drawFkFxFrame(pt);

      if (t < 1) {
        fk.rafId = requestAnimationFrame(animateFlight);
      } else {
        const curMode = fk.mode;
        const playMode = getActivePlayMode();
        if (postInfo.hit && postInfo.inner) {
          // Direğin iç köşesine çarpıp kaleye girer!
          animatePostInGoal(postInfo, geom, playMode, pt, (goalPt) => {
            const gRelX = (goalPt.x - geom.gx0) / geom.gw;
            const gRelY = (goalPt.y - geom.gy0) / geom.gh;
            animateNetSettle(goalPt, geom, playMode, gRelX, gRelY);
            if (curMode === 'target' || (curMode === 'career' && playMode === 'target')) {
              const hitObj = findHitTarget(gRelX, gRelY, geom);
              resolveTargetGoalOutcome(hitObj, goalPt);
            } else if (curMode === 'timed') {
              const hitObj = ta.subMode === 'target' ? findHitTarget(gRelX, gRelY, geom) : null;
              resolveTimedGoalOutcome(hitObj, goalPt, 'DİREKTEN GOL! 💥⚽');
            } else {
              spawnGoalConfetti(goalPt.x, goalPt.y);
              playGoalFanfare();
              completeFreeKick(true, 'DİREKTEN GOL! 💥⚽', 'goal', goalPt, true);
            }
          });
        } else if (postInfo.hit && !postInfo.inner) {
          // Direğin dışına çarpıp sahaya veya auta seker!
          playPostClang();
          el.goalFrame.classList.add('post-hit');
          showPostCallout(postInfo.impactX, postInfo.impactY, '💥 DİREK!');
          const bounceDx = postInfo.side === 'left' ? -135 : postInfo.side === 'right' ? 135 : (arrivalRelX - 0.5) * 90;
          const bounceDy = postInfo.side === 'top' ? -95 : 90;
          animateDeflection(pt, bounceDx, bounceDy, 'post');
        } else if (isSaved) {
          playSaveSound();
          animateDeflection(pt, (arrivalRelX < 0.5 ? -95 : 95), 70, isWeak ? 'weak-save' : 'save');
        } else if (isOut) {
          animateDeflection(pt, (arrivalRelX - 0.5) * 115, -75, isOverpower ? 'over-out' : 'out');
        } else {
          // Kale içine giren top: Hedef Modunda hedef kontrolü, Frikikte Gol!
          animateNetSettle(pt, geom, playMode, arrivalRelX, arrivalRelY);
          if (curMode === 'target' || (curMode === 'career' && playMode === 'target')) {
            const hitObj = findHitTarget(arrivalRelX, arrivalRelY, geom);
            resolveTargetGoalOutcome(hitObj, pt);
          } else if (curMode === 'timed') {
            const hitObj = ta.subMode === 'target' ? findHitTarget(arrivalRelX, arrivalRelY, geom) : null;
            const customLbl =
              isTopCorner && Math.abs(shotParams.curve) >= 35
                ? 'DOKSANA FALSOLU GOL! 🔥'
                : isSweetSpot && Math.abs(shotParams.curve) >= 40
                  ? 'FALSOLU FÜZE GOL! 🎯'
                  : null;
            resolveTimedGoalOutcome(hitObj, pt, customLbl);
          } else {
            spawnGoalConfetti(pt.x, pt.y);
            playGoalFanfare();
            const label =
              isOneVOne && oneVOneTiming === 'sweet'
                ? 'KARŞI KARŞIYA MÜTHİŞ GOL! 🔥⚽'
                : isTopCorner && Math.abs(shotParams.curve) >= 35
                  ? 'DOKSANA FALSOLU GOL! 🔥'
                  : isSweetSpot && Math.abs(shotParams.curve) >= 40
                    ? 'FALSOLU FÜZE GOL! 🎯'
                    : 'GOOOOL! ⚽';
            completeFreeKick(true, label, 'goal', pt, true);
          }
        }
      }
    }

    fk.rafId = requestAnimationFrame(animateFlight);
  }

  function resolveTargetGoalOutcome(hitObj, impactPt) {
    if (hitObj) {
      const targetEl = el.goalTargetsLayer.querySelector(`[data-target-id="${hitObj.id}"]`);
      if (targetEl) targetEl.classList.add('hit');
      tgt.hits += 1;
      tgt.combo += 1;
      if (tgt.combo > tgt.maxCombo) tgt.maxCombo = tgt.combo;
      const earned = hitObj.pts * tgt.combo;
      tgt.score += earned;

      playTargetHitChime();
      playGoalFanfare({ speakGoal: false });
      spawnGoalConfetti(impactPt.x, impactPt.y);

      const comboText = tgt.combo >= 2 ? ` • x${tgt.combo} KOMBO!` : '';
      completeTargetShot(true, `HEDEF İSABET! 🎯 +${earned}${comboText}`, 'goal', impactPt);
    } else {
      tgt.combo = 0;
      completeTargetShot(false, 'HEDEF KAÇTI! ❌', 'save');
    }
  }

  function completeTargetShot(isHit, bannerText, bannerClass, finalPt = null) {
    const wasClutch = clutchState.active;
    const m = clutchState.minute;
    tgt.shotIndex += 1;
    tgt.results.push(isHit);
    if (!isHit) tgt.combo = 0;

    el.matchGoals.textContent = fk.mode === 'career' ? String(tgt.hits) : String(tgt.score);
    hideGoalCelebrationBanner();
    if (wasClutch) {
      if (isHit) {
        clutchState.result = 'success';
        clutchState.note = `⏱️ ${m}'te KRİTİK HEDEF İSABETİ! Son atışta tam isabet!`;
        playClutchVictoryBoost();
        if (finalPt) spawnGoalConfetti(finalPt.x, finalPt.y);
        el.shotBanner.textContent = `${m}'TE HEDEF İSABET! 🎯🔥`;
      } else {
        clutchState.result = 'fail';
        clutchState.note = `⏱️ ${m}'te son dakika hedef şutu boşa gitti!`;
        el.shotBanner.textContent = `${m}'TE HEDEF KAÇTI! 😱`;
      }
    } else {
      el.shotBanner.textContent = bannerText;
    }
    el.shotBanner.className = `shot-banner ${bannerClass}`;
    renderMatchDots();
    if (fk.mode === 'career') updateCareerEnvBar();

    if (isHit && finalPt) {
      setCrowdMood('goal');
      spawnGoalCrowdBubbles({ isClutch: wasClutch });
    } else {
      triggerMissReactions();
    }

    const resetDelay = isHit ? 1650 : 2150;
    fk.pendingTimeoutId = setTimeout(() => {
      if (!fk.active || (fk.mode !== 'target' && !(fk.mode === 'career' && isTargetPlayMode()))) return;
      cancelAnimationFrame(fk.rafId);
      clearMissReactions();
      if (tgt.shotIndex >= tgt.totalShots) {
        finishMatch();
      } else {
        fk.shooting = false;
        setupFreeKickSpot();
      }
    }, resetDelay);
  }

  function resolveTimedGoalOutcome(hitObj, impactPt, customLabel = null) {
    if (!ta.running) return;
    ta.goals += 1;
    ta.combo += 1;
    if (ta.combo > ta.maxCombo) ta.maxCombo = ta.combo;
    const mult = Math.min(4, ta.combo);
    const styleBonus = ta.subMode === 'freekick' && customLabel ? 50 : 0;
    let earned = (100 + styleBonus) * mult;
    let label = `${customLabel || 'GOL! ⚽'} +${earned}`;

    if (ta.subMode === 'target' && hitObj) {
      const targetEl = el.goalTargetsLayer.querySelector(`[data-target-id="${hitObj.id}"]`);
      if (targetEl) targetEl.classList.add('hit');
      ta.targetHits += 1;
      earned = (100 + hitObj.pts) * mult;
      label = `HEDEF + GOL! 🎯 +${earned}`;
      playTargetHitChime();
    }

    ta.score += earned;
    if (ta.combo >= 2) label += ` (x${mult})`;

    if (ta.remainingMs <= 10000) {
      ta.lastTenSecondGoal = true;
      playClutchVictoryBoost();
    }

    playGoalFanfare({ speakGoal: false });
    spawnGoalConfetti(impactPt.x, impactPt.y);
    completeTimedShot(true, label, 'goal', impactPt);
  }

  function completeTimedShot(isGoal, bannerText, bannerClass, finalPt = null) {
    if (!ta.running) return;
    ta.shots += 1;
    if (!isGoal) ta.combo = 0;

    el.matchGoals.textContent = String(ta.score);
    el.matchShotNum.textContent = String(ta.goals);
    hideGoalCelebrationBanner();
    el.shotBanner.textContent = bannerText;
    el.shotBanner.className = `shot-banner ${bannerClass}`;

    if (isGoal && finalPt) {
      setCrowdMood('goal');
      spawnGoalCrowdBubbles({ isClutch: ta.remainingMs <= 10000, clutchLabel: 'SON 10s' });
    } else {
      setCrowdMood('miss');
    }

    // Süreli Modda hızlı atış ritmi: kısa gecikmeyle anında sıradaki şuta geç
    const resetDelay = isGoal ? 680 : 740;
    fk.pendingTimeoutId = setTimeout(() => {
      if (!fk.active || fk.mode !== 'timed' || !ta.running) return;
      cancelAnimationFrame(fk.rafId);
      clearMissReactions();
      fk.shooting = false;
      setupFreeKickSpot();
    }, resetDelay);
  }

  function animateDeflection(originPt, dx, dy, outcome) {
    let start = null;
    const dur = 420;
    const bounceTick = (now) => {
      if (!fk.active) return;
      if (start === null) start = now;
      const p = Math.max(0, Math.min(1, (now - start) / dur));
      const ease = 1 - Math.pow(1 - p, 2);
      const bx = originPt.x + dx * ease;
      const by = originPt.y + dy * ease + 26 * p * p;
      const bScale = Math.max(0.35, originPt.scale * (1 - 0.12 * p));

      el.fkBall.style.left = `${bx}px`;
      el.fkBall.style.top = `${by}px`;
      el.fkBall.style.transform = `translate(-50%, -50%) scale(${bScale.toFixed(3)}) rotate(${(p * 320).toFixed(1)}deg)`;
      drawFkFxFrame({ x: bx, y: by, groundY: originPt.groundY + dy * ease * 0.4, scale: bScale });

      if (p < 1) {
        fk.rafId = requestAnimationFrame(bounceTick);
      } else {
        const doneFn =
          fk.mode === 'target' || (fk.mode === 'career' && isTargetPlayMode())
            ? completeTargetShot
            : fk.mode === 'timed'
              ? completeTimedShot
              : completeFreeKick;
        if (outcome === 'wall') doneFn(false, 'BARAJDAN SEKTİ! 🧱', 'save');
        else if (outcome === 'post') doneFn(false, 'DİREK! 💥', 'post');
        else if (outcome === 'over-out') doneFn(false, 'AŞIRI GÜÇ • AUT! ↗️', 'save');
        else if (outcome === 'out') doneFn(false, 'DIŞARI GİTTİ! ↗️', 'save');
        else if (outcome === 'weak-save') doneFn(false, 'CILIZ ŞUT • KALECİ TUTTU! 🧤', 'save');
        else doneFn(false, 'KALECİ KURTARDI! 🧤', 'save');
      }
    };
    fk.rafId = requestAnimationFrame(bounceTick);
  }

  function completeFreeKick(isGoal, bannerText, bannerClass, finalPt = null, settledByNet = false) {
    if (fk.mode === 'versus') {
      const curP = getVersusActivePlayer();
      const who = vs.turn === 0 ? '1. OYUNCU' : getP2UpperName();
      const wasClutch = clutchState.active;
      const m = clutchState.minute;
      curP.shots += 1;
      curP.results.push(isGoal);
      if (isGoal) {
        curP.goals += 1;
        if (wasClutch) {
          playClutchVictoryBoost();
          if (finalPt) spawnGoalConfetti(finalPt.x, finalPt.y);
          showGoalCelebrationBanner(bannerText, `${who} • ${m}'TE GOOOOL! 🔥⚽`);
        } else {
          showGoalCelebrationBanner(bannerText, `${who} • GOOOOL! ⚽`);
        }
        setCrowdMood('goal');
      } else {
        hideGoalCelebrationBanner();
        el.shotBanner.textContent = wasClutch ? `${who} • ${m}'TE KAÇTI! 😱` : `${who} • ${bannerText}`;
        el.shotBanner.className = `shot-banner ${bannerClass}`;
        triggerMissReactions();
      }
      renderVersusHud();

      const resetDelay = isGoal ? 2100 : 2150;
      fk.pendingTimeoutId = setTimeout(() => {
        if (!fk.active || fk.mode !== 'versus' || !isFreeKickLikeMode()) return;
        cancelAnimationFrame(fk.rafId);
        hideGoalCelebrationBanner();
        clearMissReactions();
        if (vs.p1.shots >= vs.totalShotsPerPlayer && vs.p2.shots >= vs.totalShotsPerPlayer) {
          finishMatch();
        } else {
          vs.turn = vs.turn === 0 ? 1 : 0;
          fk.shooting = false;
          setupFreeKickSpot();
        }
      }, resetDelay);
      return;
    }

    const wasClutch = clutchState.active;
    const m = clutchState.minute;
    fk.shotIndex += 1;
    fk.results.push(isGoal);
    if (isGoal) {
      fk.goals += 1;
      el.matchGoals.textContent = String(fk.goals);
      if (wasClutch) {
        clutchState.result = 'success';
        clutchState.note = `⏱️ ${m}'te SON DAKİKA FRİKİK GOLÜ! Unutulmaz kritik vuruş!`;
        playClutchVictoryBoost();
        if (finalPt) spawnGoalConfetti(finalPt.x, finalPt.y);
        showGoalCelebrationBanner(bannerText, `${m}'TE GOOOOL! 🔥⚽`);
      } else {
        showGoalCelebrationBanner(bannerText);
      }
    } else {
      hideGoalCelebrationBanner();
      if (wasClutch) {
        clutchState.result = 'fail';
        clutchState.note = `⏱️ ${m}'te son dakika frikik şansı kaçtı!`;
        el.shotBanner.textContent = `${m}'TE KAÇTI! 😱`;
      } else {
        el.shotBanner.textContent = bannerText;
      }
      el.shotBanner.className = `shot-banner ${bannerClass}`;
    }
    renderMatchDots();
    if (fk.mode === 'career') updateCareerEnvBar();

    // Konfeti varsa oynatmaya devam et; kaçtıysa tribün tepkisi + fırlatılan eşyalar başlat
    if (isGoal && finalPt) {
      setCrowdMood('goal');
      if (!settledByNet) {
        const confettiLoop = () => {
          if (!fk.active || fk.confetti.length === 0) return;
          drawFkFxFrame(finalPt);
          fk.rafId = requestAnimationFrame(confettiLoop);
        };
        fk.rafId = requestAnimationFrame(confettiLoop);
      }
    } else if (!isGoal) {
      triggerMissReactions();
    }

    const resetDelay = isGoal ? 2300 : 2450;
    fk.pendingTimeoutId = setTimeout(() => {
      if (
        !fk.active ||
        (fk.mode !== 'freekick' &&
          fk.mode !== 'onevone' &&
          !(fk.mode === 'career' && (getActivePlayMode() === 'freekick' || isOneVOnePlayMode())))
      ) {
        return;
      }
      cancelAnimationFrame(fk.rafId);
      hideGoalCelebrationBanner();
      clearMissReactions();
      if (fk.shotIndex >= fk.totalShots) {
        finishMatch();
      } else {
        fk.shooting = false;
        setupFreeKickSpot();
      }
    }, resetDelay);
  }

  function finishMatch() {
    stopTimedClock();
    deactivateClutchVisuals();
    const team = getTeam();
    const char = getChar();
    const kit = getKit();
    const diff = getDifficultyConfig();
    const gearVis = getGearVisuals(team);
    const cleanName = formatPlayerName(state.name);

    // Seçilen oyuncu özet kartını doldur (karakter, forma, numara, takım & stadyum)
    el.summaryPlayerPortrait.innerHTML = renderCharBustSVG(char, kit, 'summary-bust', team.id);
    el.summaryPlayerNumname.textContent = `#${state.number} ${cleanName}`;
    el.summaryPlayerKit.textContent = `${char.name} • ${kit.name}`;
    el.summaryPlayerClub.textContent = `${team.name} • ${team.stadiumName}`;
    el.btnRetryMatch.textContent = '🔄 Tekrar Oyna';

    let modeLabel = 'Frikik Modu';
    let resultLabel = '';
    let resultTitle = 'Toplam Gol';
    let recordText = '';
    let isNewRecord = false;
    let extraNote = '';

    if (fk.mode === 'career') {
      stopCareerMoveLoop();
      const stage = getCurrentCareerStage();
      const pm = stage.subMode;
      const achieved =
        pm === 'target' ? tgt.hits : pm === 'keeper' ? gk.saves : pm === 'penalty' ? pen.goals : fk.goals;
      const evalRes = evaluateCareerStageScore(stage, achieved);
      const { safeHits, cleared, earnedPoints, tierUpgradePts, tierLabel } = evalRes;

      if (!career.stageBestScores) career.stageBestScores = {};
      if (!career.stageBestUpgradePts) career.stageBestUpgradePts = {};

      const prevBestHits = Number(career.stageBestScores[stage.id] || 0);
      if (safeHits > prevBestHits) {
        career.stageBestScores[stage.id] = safeHits;
      }

      const prevStageUpgradePts = Number(career.stageBestUpgradePts[stage.id] || 0);
      let earnedUpgradePts = 0;

      career.started = true;
      career.stats.matchesPlayed += 1;
      if (pm === 'target') career.stats.targetHits += tgt.hits;
      else if (pm === 'keeper') career.stats.saves += gk.saves;
      else if (pm === 'penalty') career.stats.goals += pen.goals;
      else career.stats.goals += fk.goals;
      career.careerPoints += earnedPoints;

      if (cleared) {
        if (!career.completedStages.includes(stage.id)) {
          career.completedStages.push(stage.id);
          career.stats.stagesCleared = career.completedStages.length;
          isNewRecord = true;
        }
        if (tierUpgradePts > prevStageUpgradePts) {
          const maxBonusCap = MAX_STAT_LEVEL * 3 - MAX_UPGRADE_POINTS;
          const room = Math.max(0, maxBonusCap - career.bonusUpgradePoints);
          earnedUpgradePts = Math.min(room, tierUpgradePts - prevStageUpgradePts);
          career.stageBestUpgradePts[stage.id] = tierUpgradePts;
          career.bonusUpgradePoints = Math.min(maxBonusCap, career.bonusUpgradePoints + earnedUpgradePts);
          if (earnedUpgradePts > 0) isNewRecord = true;
        }
      }

      const hasNextStage = cleared && career.stageIndex < CAREER_STAGES.length - 1;
      if (hasNextStage) {
        career.stageIndex += 1;
      }
      saveCareer();
      renderUpgradesUI();
      renderCareerSetupUI();
      updateLivePreview(false);
      el.matchBest.textContent = `${career.careerPoints}P`;

      const unitLabel = pm === 'target' ? 'HEDEF' : pm === 'keeper' ? 'KURTARIŞ' : 'GOL';
      modeLabel = `Kariyer • Aşama ${stage.id}/${CAREER_STAGES.length}`;
      resultTitle = '6 Atış Skoru';
      resultLabel = `${safeHits}/${stage.totalShots} ${unitLabel} (${tierLabel})`;
      recordText = `${career.careerPoints} P • ${career.completedStages.length}/${CAREER_STAGES.length}`;

      if (cleared && career.completedStages.length >= CAREER_STAGES.length && !hasNextStage) {
        el.summaryBadge.textContent = '👑';
        el.summaryTitle.textContent = 'KARİYER ŞAMPİYONU! 🏆';
        el.summaryDesc.textContent = `${cleanName}, ${safeHits}/${stage.totalShots} skorla tüm ${CAREER_STAGES.length} kariyer aşamasını tamamlayarak ${team.stadiumName} efsaneleri arasına girdi!`;
        el.btnRetryMatch.textContent = '🔄 Finali Tekrar Oyna';
      } else if (cleared) {
        const nextSt = getCurrentCareerStage();
        el.summaryBadge.textContent = safeHits >= stage.totalShots ? '🥇' : safeHits >= 4 ? '🥈' : '🏆';
        el.summaryTitle.textContent = `AŞAMA ${stage.id} GEÇİLDİ! (${safeHits}/${stage.totalShots})`;
        el.summaryDesc.textContent = `${stage.title} barajını (${stage.targetCount}/${stage.totalShots}) aştın! Sıradaki durak: Aşama ${nextSt.id} (${nextSt.title}).`;
        el.btnRetryMatch.textContent = `➡️ Sonraki Aşama (${nextSt.id}/${CAREER_STAGES.length})`;
      } else {
        el.summaryBadge.textContent = '⚡';
        el.summaryTitle.textContent = `AŞAMA ${stage.id} GEÇİLEMEDİ (${safeHits}/${stage.totalShots})`;
        el.summaryDesc.textContent = `Geçiş barajı ${stage.targetCount}/${stage.totalShots} ${unitLabel.toLowerCase()} idi (${safeHits} yapıldı). W-A-S-D ile en iyi açıyı bulup tekrar dene!`;
        el.btnRetryMatch.textContent = '🔄 Aşamayı Tekrar Dene';
      }

      el.summaryScore.textContent = `${safeHits} / ${stage.totalShots} ${unitLabel} (Baraj: ${stage.targetCount}) • +${earnedPoints} KARİYER PUANI`;
      extraNote =
        earnedUpgradePts > 0
          ? `⚡ ${safeHits}/${stage.totalShots} (${tierLabel}) ile +${earnedUpgradePts} Gelişim Puanı kazandın! Soyunma Odası'nda özelliklerini güçlendirebilirsin.`
          : cleared
            ? `🏆 Aşama ${stage.id} geçildi (${safeHits}/${stage.totalShots}) • Toplam +${career.bonusUpgradePoints} Gelişim Puanı`
            : `🎯 Geçiş için en az ${stage.targetCount}/${stage.totalShots} ${unitLabel.toLowerCase()} gerekiyor • Bu denemeden +${earnedPoints} Kariyer Puanı eklendi.`;
    } else if (fk.mode === 'onevone') {
      stopCareerMoveLoop();
      modeLabel = '1v1 Karşı Karşıya';
      resultTitle = 'Gol / İsabet';
      if (fk.goals > onevone.best) {
        onevone.best = fk.goals;
        isNewRecord = true;
        try {
          localStorage.setItem('superArenaOneVOneBest', String(onevone.best));
        } catch (_) {}
        el.matchBest.textContent = String(onevone.best);
      }
      const hitRate = Math.round((fk.goals / fk.totalShots) * 100);
      resultLabel = `${fk.goals} / ${fk.totalShots} GOL (%${hitRate})`;
      recordText = `${onevone.best} / ${fk.totalShots} GOL`;

      if (fk.goals === fk.totalShots) {
        el.summaryBadge.textContent = '⚡';
        el.summaryTitle.textContent = `1v1 KRALI! ${fk.goals}/${fk.totalShots}`;
        el.summaryDesc.textContent = `${cleanName}, ${team.stadiumName} kalesinde kaleciyi tüm karşı karşıya pozisyonlarda çaresiz bıraktı!`;
      } else if (fk.goals >= 3) {
        el.summaryBadge.textContent = '🔥';
        el.summaryTitle.textContent = 'MÜTHİŞ BİTİRİCİLİK!';
        el.summaryDesc.textContent = `#${state.number} ${cleanName}, soğukkanlı koşuları ve zamanlamasıyla tribünleri ayağa kaldırdı!`;
      } else {
        el.summaryBadge.textContent = '🏃';
        el.summaryTitle.textContent = 'TEKRAR DENE!';
        el.summaryDesc.textContent = 'W-A-S-D ile kaleye yaklaşıp yeşil ideal vuruş bölgesinde köşeye plase bırak!';
      }

      el.summaryScore.textContent = `${fk.goals} / ${fk.totalShots} GOL (%${hitRate})`;
    } else if (fk.mode === 'versus') {
      const p1Team = getTeam();
      const p2Team = getP2Team();
      const p2Name = getP2DisplayName();
      const p2Upper = getP2UpperName();
      const subLabel = vs.subMode === 'penalty' ? 'Penaltı' : 'Frikik';
      modeLabel = `2 Kişilik • ${subLabel}`;
      resultTitle = 'Derbi Skoru';
      resultLabel = `${p1Team.short} ${vs.p1.goals} - ${vs.p2.goals} ${p2Team.short}`;

      const wins = getVersusWinRecord();
      if (vs.p1.goals > vs.p2.goals) {
        wins.p1 += 1;
        el.summaryBadge.textContent = '🏆';
        el.summaryTitle.textContent = '1. OYUNCU KAZANDI! 🔥';
        el.summaryDesc.textContent = `1. Oyuncu (${p1Team.name} • #${state.number} ${cleanName}), ${p2Name} (${p2Team.name}) karşısında ${vs.p1.goals}-${vs.p2.goals} kazandı!`;
      } else if (vs.p2.goals > vs.p1.goals) {
        wins.p2 += 1;
        el.summaryBadge.textContent = '🏆';
        el.summaryTitle.textContent = `${p2Upper} KAZANDI! 🔥`;
        el.summaryDesc.textContent = `${p2Name} (${p2Team.name}), ${team.stadiumName} derbisinde 1. Oyuncu'yu (${p1Team.name}) ${vs.p2.goals}-${vs.p1.goals} yendi!`;
      } else {
        wins.draw += 1;
        el.summaryBadge.textContent = '🤝';
        el.summaryTitle.textContent = 'DERBİ BERABERE BİTTİ!';
        el.summaryDesc.textContent = `1. Oyuncu (${p1Team.short}) ve ${p2Name} (${p2Team.short}) ${vs.p1.goals}-${vs.p2.goals} berabere kaldı — rövanş zamanı!`;
      }
      saveVersusWinRecord(wins);
      el.matchBest.textContent = `${wins.p1}-${wins.p2}`;
      recordText = `1.O: ${wins.p1} • ${p2Upper.slice(0, 6)}: ${wins.p2}`;

      el.summaryScore.textContent = `1. OYUNCU (${p1Team.short}): ${vs.p1.goals}  —  ${p2Upper} (${p2Team.short}): ${vs.p2.goals}`;
      const weatherTxt = WEATHER_LABELS[state.weather] || '☀️ Güneşli';
      extraNote = `⚔️ 1. Oyuncu (${p1Team.name}) vs ${p2Name} (${p2Team.name}) • ${subLabel} (5'er Şut) • ${weatherTxt}`;
    } else if (fk.mode === 'timed') {
      const subMeta = TIMED_SUBMODE_META[ta.subMode] || TIMED_SUBMODE_META.freekick;
      modeLabel = `Süreli • ${subMeta.label} (${ta.duration}s)`;
      let best = getTimedBest(ta.duration, ta.subMode);
      if (ta.score > best) {
        best = ta.score;
        isNewRecord = true;
        saveTimedBest(ta.duration, best, ta.subMode);
        el.matchBest.textContent = String(best);
      }
      recordText = `${best} PUAN`;

      if (ta.subMode === 'keeper') {
        resultTitle = 'Skor / Kurtarış';
        resultLabel = `${ta.score} P (${ta.saves} Kurtarış)`;
        el.summaryScore.textContent = `${ta.score} PUAN • ${ta.saves} KURTARIŞ • ${ta.shots} ŞUT`;
        if (ta.saves >= 8) {
          el.summaryBadge.textContent = '🧤';
          el.summaryTitle.textContent = 'SÜRELİ PANTER! 🔥';
          el.summaryDesc.textContent = `${cleanName}, ${ta.duration} saniyede ${ta.saves} kurtarışla ${team.stadiumName} kalesine duvar ördü!`;
        } else if (ta.saves >= 4) {
          el.summaryBadge.textContent = '⏱️';
          el.summaryTitle.textContent = 'HARİKA REFLEKS SERİSİ!';
          el.summaryDesc.textContent = `${ta.duration} saniyede ${ta.saves} kurtarış ve x${Math.max(1, Math.min(4, ta.maxCombo))} komboyla kalede devleştin!`;
        } else {
          el.summaryBadge.textContent = '🧤';
          el.summaryTitle.textContent = 'SÜRE DOLDU!';
          el.summaryDesc.textContent = 'Seri kurtarışlarla kombo çarpanını artırıp Süreli Kaleci rekorunu kırabilirsin!';
        }
      } else if (ta.subMode === 'target') {
        resultTitle = 'Skor / Hedef';
        resultLabel = `${ta.score} P (${ta.goals}G • ${ta.targetHits}H)`;
        el.summaryScore.textContent = `${ta.score} PUAN • ${ta.goals} GOL • ${ta.targetHits} HEDEF`;
        if (ta.score >= 1200) {
          el.summaryBadge.textContent = '🏹';
          el.summaryTitle.textContent = 'ZAMANIN NİŞANCISI! 🔥';
          el.summaryDesc.textContent = `${cleanName}, ${ta.duration} saniyede ${ta.goals} gol ve ${ta.targetHits} hedef isabetiyle ${team.stadiumName} rekorunu salladı!`;
        } else if (ta.goals >= 4) {
          el.summaryBadge.textContent = '⏱️';
          el.summaryTitle.textContent = 'HARİKA HEDEF TEMPOSU!';
          el.summaryDesc.textContent = `${ta.duration} saniyede ${ta.goals} gol, ${ta.targetHits} hedef ve x${Math.max(1, Math.min(4, ta.maxCombo))} kombo ile müthiş seri!`;
        } else {
          el.summaryBadge.textContent = '⏱️';
          el.summaryTitle.textContent = 'SÜRE DOLDU!';
          el.summaryDesc.textContent = 'Hızlı şarjla hem gol hem köşe hedeflerini vurarak kombo puanını katlayabilirsin!';
        }
      } else if (ta.subMode === 'penalty') {
        resultTitle = 'Skor / Gol';
        resultLabel = `${ta.score} P (${ta.goals} GOL)`;
        el.summaryScore.textContent = `${ta.score} PUAN • ${ta.goals} PENALTI GOLÜ • ${ta.shots} ŞUT`;
        if (ta.goals >= 7) {
          el.summaryBadge.textContent = '🥅';
          el.summaryTitle.textContent = 'SERİ PENALTI MAKİNESİ! 🔥';
          el.summaryDesc.textContent = `${cleanName}, ${ta.duration} saniyede tam ${ta.goals} penaltı golüyle ${team.stadiumName} tribünlerini coşturdu!`;
        } else if (ta.goals >= 4) {
          el.summaryBadge.textContent = '⏱️';
          el.summaryTitle.textContent = 'HARİKA PENALTI TEMPOSU!';
          el.summaryDesc.textContent = `${ta.duration} saniyede ${ta.goals} gol ve x${Math.max(1, Math.min(4, ta.maxCombo))} kombo serisi yakaladın!`;
        } else {
          el.summaryBadge.textContent = '🥅';
          el.summaryTitle.textContent = 'SÜRE DOLDU!';
          el.summaryDesc.textContent = 'Yeşil güç bölgesinde köşelere seri penaltılarla kombo puanını katlayabilirsin!';
        }
      } else {
        resultTitle = 'Skor / Gol';
        resultLabel = `${ta.score} P (${ta.goals} GOL)`;
        el.summaryScore.textContent = `${ta.score} PUAN • ${ta.goals} FRİKİK GOLÜ • ${ta.shots} ŞUT`;
        if (ta.score >= 1000) {
          el.summaryBadge.textContent = '⚡';
          el.summaryTitle.textContent = 'ZAMANIN FRİKİK KRALI! 🔥';
          el.summaryDesc.textContent = `${cleanName}, ${ta.duration} saniyede ${ta.goals} frikik golüyle ${team.stadiumName} rekorunu salladı!`;
        } else if (ta.goals >= 4) {
          el.summaryBadge.textContent = '⏱️';
          el.summaryTitle.textContent = 'HARİKA FRİKİK TEMPOSU!';
          el.summaryDesc.textContent = `${ta.duration} saniyede ${ta.goals} frikik golü ve x${Math.max(1, Math.min(4, ta.maxCombo))} kombo ile harika seri!`;
        } else {
          el.summaryBadge.textContent = '🎯';
          el.summaryTitle.textContent = 'SÜRE DOLDU!';
          el.summaryDesc.textContent = 'Barajın üstünden hızlı falsolu frikiklerle kombo puanını katlayabilirsin!';
        }
      }

      const weatherTxt = WEATHER_LABELS[state.weather] || '☀️ Güneşli';
      const bandTxt =
        gearVis.bandType === 'none'
          ? 'Bant Yok'
          : `${gearVis.bandType === 'wrist' ? 'Bileklik' : gearVis.bandType === 'headband' ? 'Kafa Bandı' : 'Çift Bant'} (${gearVis.bandLabel})`;
      const lastTenTxt = ta.lastTenSecondGoal
        ? ta.subMode === 'keeper'
          ? ' • 🔥 Son 10s Kurtarışı!'
          : ' • 🔥 Son 10s Golü!'
        : '';
      extraNote = `${weatherTxt} • 👟 ${gearVis.boot.label} • 🎗️ ${bandTxt} • 🧤 ${gearVis.glove.label}${lastTenTxt}`;
    } else if (fk.mode === 'target') {
      modeLabel = 'Hedef Modu';
      resultTitle = 'İsabet / Puan';
      if (tgt.score > tgt.best) {
        tgt.best = tgt.score;
        isNewRecord = true;
        localStorage.setItem('superArenaTargetBest', String(tgt.best));
        el.matchBest.textContent = String(tgt.best);
      }
      resultLabel = `${tgt.hits}/${tgt.totalShots} (${tgt.score} P)`;
      recordText = `${tgt.best} PUAN`;

      if (tgt.hits >= 6) {
        el.summaryBadge.textContent = '🏹';
        el.summaryTitle.textContent = 'KESKİN NİŞANCI! 🎯';
        el.summaryDesc.textContent = `${cleanName}, ${team.stadiumName} kalesinde köşeleri adeta parçaladı! (Maks Kombo: x${Math.max(1, tgt.maxCombo)})`;
      } else if (tgt.hits >= 4) {
        el.summaryBadge.textContent = '🔥';
        el.summaryTitle.textContent = 'HARİKA HEDEF AVI!';
        el.summaryDesc.textContent = `${tgt.hits}/${tgt.totalShots} hedef isabeti ve ${tgt.score} puanla tribünleri ayağa kaldırdın!`;
      } else {
        el.summaryBadge.textContent = '🎯';
        el.summaryTitle.textContent = 'TEKRAR DENE!';
        el.summaryDesc.textContent = 'Yeşil güç bölgesinde falsolu vuruşlarla 90 ve alt köşe hedeflerini vur!';
      }

      el.summaryScore.textContent = `${tgt.score} PUAN • ${tgt.hits} / ${tgt.totalShots} İSABET`;
    } else if (fk.mode === 'keeper') {
      modeLabel = 'Kaleci Modu';
      resultTitle = 'Kurtarış';
      if (gk.saves > gk.best) {
        gk.best = gk.saves;
        isNewRecord = true;
        localStorage.setItem('superArenaKeeperBest', String(gk.best));
        el.matchBest.textContent = String(gk.best);
      }

      const saveRate = Math.round((gk.saves / gk.totalShots) * 100);
      resultLabel = `${gk.saves}/${gk.totalShots} (%${saveRate})`;
      recordText = `${gk.best} / ${gk.totalShots}`;

      if (gk.saves === gk.totalShots) {
        el.summaryBadge.textContent = '🧤';
        el.summaryTitle.textContent = 'ALTIN ELDİVEN! GEÇİT YOK!';
        el.summaryDesc.textContent = `${cleanName}, ${team.stadiumName} kalesinde tüm şutlara duvar ördü!`;
      } else if (gk.saves >= 4) {
        el.summaryBadge.textContent = '🏆';
        el.summaryTitle.textContent = 'PANTER KALECİ!';
        el.summaryDesc.textContent = `${team.stadiumName} tribünleri #${state.number} ${cleanName} diye alkışlıyor!`;
      } else if (gk.saves >= 3) {
        el.summaryBadge.textContent = '🔥';
        el.summaryTitle.textContent = 'GÜVEN VEREN PERFORMANS!';
        el.summaryDesc.textContent = 'Harika refleksler! Köşeleri biraz daha erken okuyup rekoru kırabilirsin.';
      } else {
        el.summaryBadge.textContent = '🧤';
        el.summaryTitle.textContent = 'TEKRAR DENE!';
        el.summaryDesc.textContent = 'Şut anını bekleyip ok tuşları (← ↑ → ↓ / A-D) veya fare ile doğru köşeye atla!';
      }

      el.summaryScore.textContent = `KURTARILAN: ${gk.saves} / TOPLAM: ${gk.totalShots}`;
    } else if (fk.mode === 'penalty') {
      modeLabel = 'Penaltı Modu';
      resultTitle = 'Toplam Gol';
      if (pen.goals > pen.best) {
        pen.best = pen.goals;
        isNewRecord = true;
        localStorage.setItem('superArenaPenBest', String(pen.best));
        el.matchBest.textContent = String(pen.best);
      }
      resultLabel = `${pen.goals} / ${pen.totalShots} GOL`;
      recordText = `${pen.best} / ${pen.totalShots}`;

      if (pen.goals === 5) {
        el.summaryBadge.textContent = '🏆';
        el.summaryTitle.textContent = 'PENALTI KRALI! 5/5';
        el.summaryDesc.textContent = `${cleanName}, ${team.stadiumName} kalesinde kusursuz bir penaltı serisi yaptı!`;
      } else if (pen.goals >= 3) {
        el.summaryBadge.textContent = '🔥';
        el.summaryTitle.textContent = 'HARİKA PENALTILAR!';
        el.summaryDesc.textContent = `${team.stadiumName} #${state.number} ${cleanName} diye inliyor!`;
      } else {
        el.summaryBadge.textContent = '🥅';
        el.summaryTitle.textContent = 'TEKRAR DENE!';
        el.summaryDesc.textContent = 'Yeşil güç bölgesinde köşelere basılı tutup bırakarak kaleciyi ters köşeye yatır!';
      }

      el.summaryScore.textContent = `${pen.goals} / ${pen.totalShots} GOL`;
    } else {
      modeLabel = 'Frikik Modu';
      resultTitle = 'Toplam Gol';
      if (fk.goals > fk.best) {
        fk.best = fk.goals;
        isNewRecord = true;
        localStorage.setItem('superArenaFkBest', String(fk.best));
        el.matchBest.textContent = String(fk.best);
      }
      resultLabel = `${fk.goals} / ${fk.totalShots} GOL`;
      recordText = `${fk.best} / ${fk.totalShots}`;

      if (fk.goals === 5) {
        el.summaryBadge.textContent = '🏆';
        el.summaryTitle.textContent = 'FRİKİK EFSANESİ! 5/5';
        el.summaryDesc.textContent = `${cleanName}, ${team.stadiumName} tribünlerine unutulmaz bir frikik resitali sundu!`;
      } else if (fk.goals >= 3) {
        el.summaryBadge.textContent = '🔥';
        el.summaryTitle.textContent = 'HARİKA FRİKİKLER!';
        el.summaryDesc.textContent = `${team.stadiumName} #${state.number} ${cleanName} tezahüratlarıyla inliyor!`;
      } else {
        el.summaryBadge.textContent = '🎯';
        el.summaryTitle.textContent = 'TEKRAR DENE!';
        el.summaryDesc.textContent = 'Falso verip barajın üstünden veya yanından köşelere kıvırarak golü bul!';
      }

      el.summaryScore.textContent = `${fk.goals} / ${fk.totalShots} GOL`;
    }

    el.summaryNewRecord.classList.toggle('hidden', !isNewRecord);
    el.summaryStatsRow.innerHTML = `
      <div class="summary-stat-card">
        <span class="summary-stat-label">Oynanan Mod</span>
        <span class="summary-stat-val">${modeLabel}</span>
      </div>
      <div class="summary-stat-card">
        <span class="summary-stat-label">${resultTitle}</span>
        <span class="summary-stat-val green">${resultLabel}</span>
      </div>
      <div class="summary-stat-card">
        <span class="summary-stat-label">Zorluk</span>
        <span class="summary-stat-val">${diff.label}</span>
      </div>
      <div class="summary-stat-card">
        <span class="summary-stat-label">Mod Rekoru</span>
        <span class="summary-stat-val gold">${recordText}</span>
      </div>
    `;
    el.summaryStatsRow.classList.remove('hidden');
    if (clutchState.note) {
      el.summaryClutchNote.textContent = clutchState.note;
      el.summaryClutchNote.classList.remove('hidden', 'clutch-success', 'clutch-fail');
      el.summaryClutchNote.classList.add(clutchState.result === 'success' ? 'clutch-success' : 'clutch-fail');
    } else if (extraNote) {
      el.summaryClutchNote.textContent = extraNote;
      el.summaryClutchNote.classList.remove('hidden', 'clutch-success', 'clutch-fail');
      el.summaryClutchNote.classList.add('clutch-success');
    } else {
      el.summaryClutchNote.classList.add('hidden');
    }
    el.matchSummary.classList.remove('hidden');
  }

  /* =========================================================
     12. OLAY DİNLEYİCİLERİ
     ========================================================= */
  function bindEvents() {
    // 4 Büyükler takım / stadyum seçimi
    el.teamPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.team-pill');
      if (!btn) return;
      const nextTeamId = btn.dataset.team;
      if (nextTeamId === state.teamId) return;
      playTeamSwitch();
      switchTeam(nextTeamId, false);
    });

    // Seçili takımın stadyum kamera açısı değiştirme
    el.cameraPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.camera-pill');
      if (!btn) return;
      playClick();
      setStadiumBackground(Number(btn.dataset.idx), false);
    });

    // Ses aç/kapat (stüdyo üst barı & saha üst barı senkronize)
    el.btnSound.addEventListener('click', toggleSound);
    el.btnMatchSound.addEventListener('click', toggleSound);

    // Hava durumu seçimi (Güneşli / Akşam Işıkları / Yağmurlu / Karlı)
    el.weatherPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.env-pill');
      if (!btn || !btn.dataset.weather) return;
      setWeather(btn.dataset.weather, false);
    });

    // Zorluk seçimi (Kolay / Orta / Zor)
    el.difficultyPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.env-pill');
      if (!btn || !btn.dataset.diff) return;
      setDifficulty(btn.dataset.diff, false);
    });

    // Süreli Mod süre ve alt mod seçimi (Maç içi 45s / 60s ve Frikik / Penaltı / Hedef / Kaleci)
    if (el.timedDurationPills) {
      el.timedDurationPills.addEventListener('click', (e) => {
        const btn = e.target.closest('.env-pill');
        if (!btn || !btn.dataset.duration) return;
        setTimedDuration(Number(btn.dataset.duration), true);
      });
    }
    if (el.timedSubmodePills) {
      el.timedSubmodePills.addEventListener('click', (e) => {
        const btn = e.target.closest('.env-pill');
        if (!btn || !btn.dataset.submode) return;
        setTimedSubMode(btn.dataset.submode, true);
      });
    }

    // 2 Kişilik Kapışma alt mod (Frikik / Penaltı) ve 2. Oyuncu takımı seçimi
    if (el.versusSubmodePills) {
      el.versusSubmodePills.addEventListener('click', (e) => {
        const btn = e.target.closest('.env-pill');
        if (!btn || !btn.dataset.vsSubmode) return;
        setVersusSubMode(btn.dataset.vsSubmode, true);
      });
    }
    if (el.versusP2TeamPills) {
      el.versusP2TeamPills.addEventListener('click', (e) => {
        const btn = e.target.closest('.env-pill');
        if (!btn || !btn.dataset.p2Team) return;
        setVersusP2Team(btn.dataset.p2Team, true);
      });
    }
    if (el.versusP2Name) {
      el.versusP2Name.addEventListener('input', (e) => setVersusP2Name(e.target.value));
    }

    // Rastgele oyuncu & takım oluştur
    el.btnRandom.addEventListener('click', () => {
      playClick();
      const teamKeys = Object.keys(TEAMS);
      const randTeamId = teamKeys[Math.floor(Math.random() * teamKeys.length)];
      const team = TEAMS[randTeamId];
      const randChar = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      const randKit = isKeeperCharacter(randChar)
        ? getTeamKeeperKit(team)
        : team.kits[Math.floor(Math.random() * team.kits.length)];
      const randName = team.randomNames[Math.floor(Math.random() * team.randomNames.length)];
      const randNum = Math.floor(Math.random() * 99) + 1;

      state.teamId = randTeamId;
      state.stadiumIndex = 0;
      state.charId = randChar.id;
      saveCharacterId(state.charId);
      state.kitId = randKit.id;
      if (randKit.tag !== 'Kaleci') state.lastFieldKitId = randKit.id;
      state.name = randName;
      state.number = randNum;
      state.position = randChar.defaultPos;
      state.captain = Math.random() > 0.65;

      el.inputName.value = state.name;
      el.inputNumber.value = String(state.number);

      applyTeamTheme();
      setStadiumBackground(0, false);
      renderCharacterGrid();
      renderKitGrid();
      updateLivePreview(true);
      if (fk.active) {
        syncPitchPlayerAndClub();
      }
    });

    // Önizleme sekmeleri (Ön / Sırt / Kart)
    el.viewTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextView = tab.dataset.view;
        if (nextView === state.view) return;
        playClick();
        const shouldFlip =
          (state.view === 'front' && nextView === 'back') || (state.view === 'back' && nextView === 'front');
        state.view = nextView;
        updateLivePreview(shouldFlip);
      });
    });

    el.btnFlip.addEventListener('click', () => {
      playClick();
      state.view = state.view === 'back' ? 'front' : 'back';
      updateLivePreview(true);
    });

    el.miniBackPreview.addEventListener('click', () => {
      playClick();
      state.view = 'back';
      updateLivePreview(true);
    });

    // İsim girişi
    el.inputName.addEventListener('input', (e) => {
      state.name = e.target.value;
      updateLivePreview(false);
    });

    // Numara girişi
    el.inputNumber.addEventListener('input', (e) => {
      let val = parseInt(e.target.value, 10);
      if (Number.isNaN(val)) return;
      if (val < 1) val = 1;
      if (val > 99) val = 99;
      state.number = val;
      updateLivePreview(false);
    });

    el.inputNumber.addEventListener('blur', () => {
      el.inputNumber.value = String(state.number);
    });

    el.quickNumbers.addEventListener('click', (e) => {
      const btn = e.target.closest('.num-chip');
      if (!btn) return;
      playClick();
      state.number = Number(btn.dataset.num);
      el.inputNumber.value = String(state.number);
      updateLivePreview(false);
    });

    el.posSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.pos-chip');
      if (!btn) return;
      playClick();
      state.position = btn.dataset.pos;
      updateLivePreview(false);
    });

    el.toggleCaptain.addEventListener('change', (e) => {
      playClick();
      state.captain = e.target.checked;
      updateLivePreview(false);
    });

    el.characterGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.char-card');
      if (!card) return;
      playClick();
      const team = getTeam();
      const prevKit = getKit();
      if (prevKit && prevKit.tag !== 'Kaleci') {
        state.lastFieldKitId = prevKit.id;
      }
      state.charId = card.dataset.char;
      saveCharacterId(state.charId);
      const selected = getChar();
      state.position = selected.defaultPos;
      if (isKeeperCharacter(selected)) {
        state.kitId = getTeamKeeperKit(team).id;
      } else if (prevKit && prevKit.tag === 'Kaleci') {
        const fallbackFieldKit =
          team.kits.find((k) => k.id === state.lastFieldKitId && k.tag !== 'Kaleci') || team.kits[0];
        state.kitId = fallbackFieldKit.id;
      }
      renderKitGrid();
      renderCharacterGrid();
      updateLivePreview(false);
      if (fk.active) {
        syncPitchPlayerAndClub();
      }
    });

    el.kitGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.kit-card');
      if (!card) return;
      playClick();
      state.kitId = card.dataset.kit;
      const pickedKit = getKit();
      if (pickedKit && pickedKit.tag !== 'Kaleci') {
        state.lastFieldKitId = pickedKit.id;
      }
      renderKitGrid();
      renderCharacterGrid();
      updateLivePreview(false);
      if (fk.active) {
        syncPitchPlayerAndClub();
      }
    });

    el.futCard.addEventListener('mousemove', (e) => {
      const rect = el.futCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.futCard.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`;
    });

    el.futCard.addEventListener('mouseleave', () => {
      el.futCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });

    el.btnDownload.addEventListener('click', downloadPlayerPoster);
    el.btnPlayMatch.addEventListener('click', () => {
      if (fk.active || !el.matchSetupScreen.classList.contains('hidden')) returnToLockerRoom();
      else openMatchSetup();
    });
    el.btnPanelContinue.addEventListener('click', openMatchSetup);
    el.btnSetupBackLocker.addEventListener('click', returnToLockerRoom);
    el.btnSetupBackFooter.addEventListener('click', returnToLockerRoom);
    el.btnSetupStartMatch.addEventListener('click', () => openMatchModal(state.selectedSetupMode));

    // Soyunma odası Ekipman Özelleştirme (3 sekme + 14 renkli geniş palet)
    el.gearTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.gear-tab');
      if (!btn || !btn.dataset.gearTab) return;
      playClick();
      state.activeGearTab = btn.dataset.gearTab;
      renderGearUI();
      updateLivePreview(false);
    });
    el.gearBandTypePills.addEventListener('click', (e) => {
      const btn = e.target.closest('.gear-pill');
      if (!btn || !btn.dataset.band) return;
      updateGear({ bandType: btn.dataset.band });
    });
    el.gearPaletteGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.gear-color-box');
      if (!btn || !btn.dataset.color) return;
      const col = btn.dataset.color;
      if (state.activeGearTab === 'boot') {
        updateGear({ boot: col });
      } else if (state.activeGearTab === 'band') {
        const nextType = state.gear.bandType === 'none' ? 'wrist' : state.gear.bandType;
        updateGear({ bandType: nextType, bandColor: col });
      } else if (state.activeGearTab === 'glove') {
        updateGear({ glove: col });
      }
    });

    // Soyunma odası özellik geliştirme (+ / - ve sıfırla)
    el.upgradeList.addEventListener('click', (e) => {
      const btn = e.target.closest('.upg-btn');
      if (!btn) return;
      adjustUpgrade(btn.dataset.stat, Number(btn.dataset.delta));
    });
    el.btnUpgradeReset.addEventListener('click', resetUpgrades);

    // Maç hazırlık ekranı: Mod, Süre (Süreli Mod), Zorluk ve Hava Durumu seçimi
    el.setupModeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.setup-mode-card');
      if (!btn || !btn.dataset.mode) return;
      playClick();
      state.selectedSetupMode = btn.dataset.mode;
      renderMatchSetupSummary();
    });
    if (el.setupTimerPills) {
      el.setupTimerPills.addEventListener('click', (e) => {
        const btn = e.target.closest('.setup-pill');
        if (!btn || !btn.dataset.duration) return;
        setTimedDuration(Number(btn.dataset.duration), false);
      });
    }
    if (el.setupSubmodePills) {
      el.setupSubmodePills.addEventListener('click', (e) => {
        const btn = e.target.closest('.setup-pill');
        if (!btn || !btn.dataset.submode) return;
        setTimedSubMode(btn.dataset.submode, false);
      });
    }
    if (el.setupVersusSubmodePills) {
      el.setupVersusSubmodePills.addEventListener('click', (e) => {
        const btn = e.target.closest('.setup-pill');
        if (!btn || !btn.dataset.vsSubmode) return;
        setVersusSubMode(btn.dataset.vsSubmode, false);
      });
    }
    if (el.setupP2TeamPills) {
      el.setupP2TeamPills.addEventListener('click', (e) => {
        const btn = e.target.closest('.setup-pill');
        if (!btn || !btn.dataset.p2Team) return;
        setVersusP2Team(btn.dataset.p2Team, false);
      });
    }
    if (el.setupP2Name) {
      el.setupP2Name.addEventListener('input', (e) => setVersusP2Name(e.target.value));
    }
    if (el.setupCareerChips) {
      el.setupCareerChips.addEventListener('click', (e) => {
        const chip = e.target.closest('.career-stage-chip[data-career-stage]');
        if (!chip || chip.disabled) return;
        const idx = Number(chip.dataset.careerStage);
        if (Number.isNaN(idx) || idx < 0 || idx >= CAREER_STAGES.length) return;
        playClick();
        career.stageIndex = idx;
        saveCareer();
        renderCareerSetupUI();
      });
    }
    if (el.btnCareerContinue) {
      el.btnCareerContinue.addEventListener('click', () => {
        state.selectedSetupMode = 'career';
        openMatchModal('career');
      });
    }
    if (el.btnCareerReset) {
      el.btnCareerReset.addEventListener('click', () => resetCareerProgress(false));
    }
    if (el.btnArenaCareerReset) {
      el.btnArenaCareerReset.addEventListener('click', () => resetCareerProgress(true));
    }
    el.setupDiffPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.setup-pill');
      if (!btn || !btn.dataset.diff) return;
      setDifficulty(btn.dataset.diff, false);
    });
    el.setupWeatherPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.setup-pill');
      if (!btn || !btn.dataset.weather) return;
      setWeather(btn.dataset.weather, false);
    });

    el.btnCloseMatch.addEventListener('click', closeMatchModal);
    el.btnBackStudio.addEventListener('click', closeMatchModal);
    el.btnRetryMatch.addEventListener('click', () => setArenaMode(fk.mode, false));

    // Saha üstü belirgin Frikik Modu / Penaltı Modu geçiş butonları
    el.arenaModeSwitcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.mode-switch-btn');
      if (!btn) return;
      const targetMode = btn.dataset.mode;
      if (targetMode === fk.mode && el.matchSummary.classList.contains('hidden')) return;
      setArenaMode(targetMode, false);
    });

    // Kale tıklama/sürükleme: Frikikte hedefle, Penaltıda basılı tutarak güç & falso ver!
    el.goalFrame.addEventListener('pointerdown', (e) => {
      if (!fk.active) return;
      if (isPenaltyPlayMode()) {
        e.preventDefault();
        beginPenaltyCharge(e);
        return;
      }
      if (!isFreeKickLikeMode() || fk.shooting) return;
      fk.isDraggingGoal = true;
      updateAimFromGoalPointer(e);
    });
    window.addEventListener('pointermove', (e) => {
      if (isFreeKickLikeMode() && fk.isDraggingGoal) {
        updateAimFromGoalPointer(e);
      } else if (shotCharge.active && !shotCharge.viaSpace) {
        const dx = e.clientX - shotCharge.startClientX;
        const nextCurve = Math.round(Math.max(-95, Math.min(95, dx * 0.75)));
        if (shotCharge.mode === 'penalty' && isPenaltyPlayMode()) {
          pen.curve = nextCurve;
          drawPenaltyFxFrame(null);
        } else if (shotCharge.mode === 'freekick' && isFreeKickLikeMode() && Math.abs(dx) > 10) {
          fk.curve = nextCurve;
          el.fkCurve.value = String(nextCurve);
          updateFkLabelsAndCrosshair();
          drawFkFxFrame(null);
        }
      }
    });
    window.addEventListener('pointerup', () => {
      fk.isDraggingGoal = false;
      if (shotCharge.active && !shotCharge.viaSpace) {
        releasePowerCharge();
      }
    });
    window.addEventListener('pointercancel', () => {
      fk.isDraggingGoal = false;
      if (shotCharge.active && !shotCharge.viaSpace) {
        cancelPowerCharge();
      }
    });

    // Frikik & Hedef Modu sürgü kontrolleri
    el.fkDir.addEventListener('input', (e) => {
      if (!isFreeKickLikeMode()) return;
      fk.dir = Number(e.target.value);
      updateFkLabelsAndCrosshair();
      drawFkFxFrame(null);
    });
    el.fkHeight.addEventListener('input', (e) => {
      if (!isFreeKickLikeMode()) return;
      fk.height = Number(e.target.value);
      updateFkLabelsAndCrosshair();
      drawFkFxFrame(null);
    });
    el.fkCurve.addEventListener('input', (e) => {
      if (!isFreeKickLikeMode()) return;
      fk.curve = Number(e.target.value);
      updateFkLabelsAndCrosshair();
      drawFkFxFrame(null);
    });
    el.fkPower.addEventListener('input', (e) => {
      if (!isFreeKickLikeMode()) return;
      fk.power = Number(e.target.value);
      updateFkLabelsAndCrosshair();
      drawFkFxFrame(null);
    });

    // Hızlı falso butonları
    el.fkCurvePresets.addEventListener('click', (e) => {
      const btn = e.target.closest('.fk-mini-btn');
      if (!btn || !isFreeKickLikeMode() || fk.shooting) return;
      playClick();
      fk.curve = Number(btn.dataset.curve);
      el.fkCurve.value = String(fk.curve);
      updateFkLabelsAndCrosshair();
      drawFkFxFrame(null);
    });

    el.btnFkShoot.addEventListener('pointerdown', (e) => {
      if (!fk.active || !isFreeKickLikeMode() || fk.shooting) return;
      e.preventDefault();
      startPowerCharge('freekick', e.clientX, false);
    });

    // Kaleci Modu: Fare hareketi & tıklama ile 5 köşeye uçuş
    el.pitchArena.addEventListener('pointermove', (e) => {
      if (!fk.active || !isKeeperPlayMode()) return;
      const rect = el.keeperPovGoal.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      let zone = 'orta';
      if (rx < 0.36) zone = ry < 0.5 ? 'sol-ust' : 'sol-alt';
      else if (rx > 0.64) zone = ry < 0.5 ? 'sag-ust' : 'sag-alt';
      setKeeperHoverZone(zone, true);
    });

    el.keeperZonesGrid.addEventListener('pointerdown', (e) => {
      if (!fk.active || !isKeeperPlayMode()) return;
      const btn = e.target.closest('.keeper-zone-btn');
      if (!btn) return;
      e.preventDefault();
      triggerKeeperDive(btn.dataset.zone, false);
    });

    el.keeperDiveBtns.addEventListener('click', (e) => {
      if (!fk.active || !isKeeperPlayMode()) return;
      const btn = e.target.closest('.keeper-dive-btn');
      if (!btn) return;
      triggerKeeperDive(btn.dataset.zone, false);
    });

    window.addEventListener('resize', () => {
      if (!fk.active) return;
      if (isPenaltyPlayMode() && !pen.shooting) {
        const geom = getPenaltyGeometry();
        el.fkBall.style.left = `${geom.ballStartX}px`;
        el.fkBall.style.top = `${geom.ballStartY}px`;
        drawPenaltyFxFrame(null);
      } else if (isFreeKickLikeMode() && !fk.shooting) {
        const geom = getFkGeometry();
        el.fkBall.style.left = `${geom.ballStartX}px`;
        el.fkBall.style.top = `${geom.ballStartY}px`;
        drawFkFxFrame(null);
      } else if (isKeeperPlayMode() && gk.phase === 'prepare') {
        const geom = getKeeperGeometry();
        el.fkBall.style.left = `${geom.ballStartX}px`;
        el.fkBall.style.top = `${geom.ballStartY}px`;
        drawKeeperFxFrame(null, false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!fk.active) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape') {
        closeMatchModal();
      } else if (
        isFreeMoveMode() &&
        !isKeeperPlayMode() &&
        (e.code === 'KeyW' || e.code === 'KeyA' || e.code === 'KeyS' || e.code === 'KeyD')
      ) {
        e.preventDefault();
        careerMove.keys.add(e.code);
      } else if (isKeeperPlayMode()) {
        handleKeeperKeyDown(e);
      } else if (
        e.code === 'Space' &&
        isFreeKickLikeMode() &&
        !fk.shooting &&
        !e.repeat &&
        el.matchSummary.classList.contains('hidden')
      ) {
        e.preventDefault();
        startPowerCharge('freekick', 0, true);
      }
    });

    document.addEventListener('keyup', (e) => {
      if (e.code === 'KeyW' || e.code === 'KeyA' || e.code === 'KeyS' || e.code === 'KeyD') {
        careerMove.keys.delete(e.code);
      }
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (isKeeperPlayMode()) {
        handleKeeperKeyUp(e);
      } else if (e.code === 'Space' && shotCharge.active && shotCharge.viaSpace) {
        e.preventDefault();
        releasePowerCharge();
      }
    });

    window.addEventListener('blur', () => {
      careerMove.keys.clear();
    });
  }

  /* =========================================================
     13. BAŞLATMA (URL HASH ?team=fb / gs / ts DESTEKLİ)
     ========================================================= */
  function init() {
    initParticles();
    const params = new URLSearchParams(window.location.search);
    const initialTeam = params.get('team');
    if (initialTeam && TEAMS[initialTeam]) {
      state.teamId = initialTeam;
      state.lastFieldKitId = TEAMS[initialTeam].kits[0].id;
      state.kitId = isKeeperCharacter(getChar())
        ? getTeamKeeperKit(TEAMS[initialTeam]).id
        : TEAMS[initialTeam].kits[0].id;
      state.name = TEAMS[initialTeam].defaultPlayerName;
      el.inputName.value = state.name;
    }

    document.body.classList.add('in-locker');
    if (el.btnPlayMatchText) el.btnPlayMatchText.textContent = 'Maça Çık';
    applyTeamTheme();
    syncSoundButtons();
    setWeather(state.weather, true);
    setDifficulty(state.difficulty, true);
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
    } catch (_) {}
    setStadiumBackground(0, true);
    renderCharacterGrid();
    renderKitGrid();
    renderGearUI();
    renderUpgradesUI();
    updateLivePreview(false);
    bindEvents();

    const initialMode = params.get('mode');
    if (
      initialMode === 'freekick' ||
      initialMode === 'penalty' ||
      initialMode === 'keeper' ||
      initialMode === 'target' ||
      initialMode === 'timed' ||
      initialMode === 'versus' ||
      initialMode === 'onevone' ||
      initialMode === 'career'
    ) {
      openMatchModal(initialMode);
    }
  }

  init();
})();
