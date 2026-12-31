import type { LanguageCode } from '../utils/jakartaTime';

export type TreatmentCategory = 'all' | 'restorative' | 'heritage' | 'therapeutic' | 'sensory';

export type TreatmentId =
  | 'body-massage'
  | 'massage-lulur'
  | 'totok-wajah'
  | 'deep-tissue'
  | 'swedish-massage'
  | 'love-massage';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface TreatmentArticle {
  id: TreatmentId;
  category: Exclude<TreatmentCategory, 'all'>;
  kicker: LocalizedText;
  title: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  byline: LocalizedText;
  readTime: LocalizedText;
  figureCaption: LocalizedText;
  longParagraphs: {
    id: string[];
    en: string[];
  };
  ritualNotes: {
    id: string[];
    en: string[];
  };
  therapistAvailability: LocalizedText;
  whatsappMessage: LocalizedText;
}

export interface EditorialSectionCopy {
  brandName: string;
  editionBadge: string;
  onCallBadge: string;
  nav: {
    home: string;
    services: string;
    journal: string;
    standards: string;
    contact: string;
  };
  ctaBookWhatsApp: string;
  ctaBookThisTreatment: string;
  ctaReadFullArticle: string;
  ctaCloseArticle: string;
  scrollToTopLabel: string;
  topGallery: {
    label: string;
    hint: string;
    prevAria: string;
    nextAria: string;
  };
  languageLabel: string;
  themeLabels: {
    day: string;
    night: string;
    toggleAria: string;
  };
  splash: {
    tagline: string;
    subline: string;
    privacyTitle: string;
    privacyDescription: string;
    enterNow: string;
  };
  hero: {
    kicker: string;
    headline: string;
    deck: string;
    byline: string;
    leadParagraphs: string[];
    pullQuote: string;
    figureCaption: string;
    operationalLine: string;
  };
  treatmentsSection: {
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    filters: Record<TreatmentCategory, string>;
    noPricingNotice: string;
  };
  internationalSection: {
    sectionKicker: string;
    sectionTitle: string;
    sectionDeck: string;
    columns: Array<{
      index: string;
      kicker: string;
      title: string;
      body: string;
    }>;
    faqTitle: string;
    faqs: Array<{
      q: string;
      a: string;
    }>;
  };
  contactSection: {
    kicker: string;
    title: string;
    description: string;
    whatsappLabel: string;
    hoursLabel: string;
    hoursValue: string;
    serviceModeLabel: string;
    serviceModeValue: string;
    directChatButton: string;
  };
  footer: {
    copyright: string;
    editionNote: string;
  };
  generalWhatsAppMessage: string;
}

export const UI_COPY: Record<LanguageCode, EditorialSectionCopy> = {
  id: {
    brandName: 'Mazaya Home Spa',
    editionBadge: 'Jurnal Kesehatan & Terapi Panggilan Privat',
    onCallBadge: 'Buka 24 Jam · Khusus Panggilan Jakarta',
    nav: {
      home: 'Beranda',
      services: 'Layanan',
      journal: 'Liputan',
      standards: 'Standar',
      contact: 'Kontak',
    },
    ctaBookWhatsApp: 'Pesan WhatsApp',
    ctaBookThisTreatment: 'Reservasi Terapi via WhatsApp',
    ctaReadFullArticle: 'Baca Liputan Lengkap',
    ctaCloseArticle: 'Tutup Artikel',
    scrollToTopLabel: 'Kembali ke atas halaman',
    topGallery: {
      label: 'Galeri Layanan Pijat',
      hint: 'Geser foto untuk melihat terapi',
      prevAria: 'Geser galeri foto ke kiri',
      nextAria: 'Geser galeri foto ke kanan',
    },
    languageLabel: 'Bahasa',
    themeLabels: {
      day: 'Siang',
      night: 'Malam',
      toggleAria: 'Ubah mode tampilan siang atau malam',
    },
    splash: {
      tagline: 'Edisi Jakarta · Layanan Terapi Panggilan 24 Jam',
      subline: 'Menyiapkan edisi perawatan privat untuk pria, wanita, dan tamu mancanegara.',
      privacyTitle: 'Privasi & Keamanan Pelanggan Terjamin',
      privacyDescription:
        'Identitas, lokasi kamar atau kediaman, serta riwayat komunikasi pemesanan Anda dijaga kerahasiaannya secara penuh dan aman.',
      enterNow: 'Masuk ke Edisi',
    },
    hero: {
      kicker: 'Liputan Utama · Kesehatan Privat Jakarta',
      headline: 'Seni Pemulihan Tubuh di Ruang Privat Anda, Terbuka Penuh 24 Jam',
      deck: 'Mazaya Home Spa menghadirkan standar perawatan spa profesional khusus panggilan langsung ke hotel, apartemen, maupun kediaman pribadi di Jakarta—dirancang untuk warga lokal serta wisatawan dan ekspatriat mancanegara tanpa perlu menembus kemacetan.',
      byline: 'Meja Redaksi Kesehatan Mazaya · Jakarta, Indonesia',
      leadParagraphs: [
        'Ritme kota Jakarta tidak pernah benar-benar berhenti, terlebih bagi para pelancong bisnis internasional, awak penerbangan, pekerja kreatif, serta penghuni residensi yang mendarat lewat tengah malam dengan bahu menegang dan kelelahan perjalanan. Dalam konteks inilah Mazaya Home Spa membangun layanan khusus panggilan 24 jam penuh di Jakarta, membawa ketenangan ruang terapi berstandar hotel langsung ke pintu kamar Anda.',
        'Setiap sesi ditangani oleh terapis pria maupun wanita bersertifikat yang telah melewati kurasi keahlian anatomi otot, etika privasi tamu mancanegara, serta protokol kebersihan perlengkapan. Mulai dari pijat relaksasi klasik hingga perawatan tradisional Jawa seperti lulur rempah dan totok wajah, seluruh konsultasi jadwal, preferensi tekanan pijatan, hingga kedatangan terapis dilayani langsung melalui jalur resmi WhatsApp tanpa menampilkan daftar harga kaku di halaman publik.'
      ],
      pullQuote: '“Kenyamanan sejati terjadi saat kamar hotel atau rumah Anda bertransformasi menjadi ruang sunyi yang memulihkan tubuh—kapan pun Anda membutuhkannya.”',
      figureCaption: 'Fig. 01 — Persiapan sesi Body Massage panggilan privat dengan minyak esensial botani hangat dan linen bersih.',
      operationalLine: 'Operasional: 24 Jam Penuh · Mode Layanan: Khusus Panggilan (Outcall) · Terapis: Pria & Wanita Profesional',
    },
    treatmentsSection: {
      sectionKicker: 'Kolom Layanan & Teknik Terapi',
      sectionTitle: 'Enam Terapi Unggulan dalam Liputan Panjang',
      sectionIntro: 'Setiap perawatan dirancang dengan alur teknik yang terukur, aromaterapi pilihan, serta penyesuaian tekanan oleh terapis profesional untuk pria dan wanita. Klik artikel untuk membaca panduan teknik lengkap atau hubungi langsung melalui WhatsApp untuk konsultasi sesi.',
      filters: {
        all: 'Semua Layanan',
        restorative: 'Relaksasi Tubuh',
        heritage: 'Tradisional & Wajah',
        therapeutic: 'Otot Dalam & Klasik',
        sensory: 'Terapi Sensorik',
      },
      noPricingNotice: 'Konsultasi sesi, durasi, serta ketersediaan terapis pria dan wanita dilayani langsung melalui WhatsApp resmi tanpa tampilan daftar harga.',
    },
    internationalSection: {
      sectionKicker: 'Panduan Tamu Mancanegara & Protokol',
      sectionTitle: 'Dirancang untuk Kenyamanan Ekspatriat, Wisatawan Hotel, dan Residensi Jakarta',
      sectionDeck: 'Seluruh tim koordinasi kami fasih melayani komunikasi bahasa Indonesia maupun bahasa Inggris guna memastikan tamu internasional memperoleh pengalaman terapi yang jernih, aman, dan tepat waktu.',
      columns: [
        {
          index: '01.',
          kicker: 'Protokol 24 Jam Penuh',
          title: 'Keberangkatan Terjadwal Siang Maupun Dini Hari',
          body: 'Penerbangan jarak jauh yang tiba di Bandara Soekarno-Hatta pada larut malam sering meninggalkan kekakuan punggung dan jet lag berkepanjangan. Sistem panggilan 24 jam Mazaya Home Spa beroperasi tanpa jeda sepanjang hari, memastikan Anda dapat menjadwalkan sesi pemulihan tepat setelah check-in hotel atau setibanya di apartemen.'
        },
        {
          index: '02.',
          kicker: 'Terapis Pria & Wanita',
          title: 'Kurasi Etika Privat & Standar Kebersihan Internasional',
          body: 'Kami menyediakan terapis profesional pria dan wanita yang terlatih dalam teknik pijat modern sekaligus perawatan tradisional Nusantara. Setiap terapis membawa minyak pijat botani tersegel, perlengkapan handuk segar, serta menjaga etika kerahasiaan tamu VIP di hotel berbintang maupun kediaman pribadi.'
        },
        {
          index: '03.',
          kicker: 'Tanpa Antrean & Tanpa Biaya Tersembunyi',
          title: 'Komunikasi Satu Pintu Langsung via WhatsApp Resmi',
          body: 'Alih-alih mengisi formulir panjang atau membandingkan tabel harga yang membingungkan, tamu cukup menekan tombol WhatsApp resmi kami di 081401610376. Koordinator kami akan langsung mengonfirmasi jenis terapi, kebutuhan tekanan otot, preferensi terapis, dan estimasi waktu tiba sesuai lokasi Anda.'
        }
      ],
      faqTitle: 'Pertanyaan yang Sering Diajukan Pembaca & Tamu',
      faqs: [
        {
          q: 'Apakah Mazaya Home Spa memiliki lokasi gerai fisik atau khusus panggilan?',
          a: 'Mazaya Home Spa beroperasi khusus panggilan (100% on-call / outcall service). Terapis kami datang langsung ke hotel, apartemen servis, maupun rumah tinggal Anda di area Jakarta dan sekitarnya.'
        },
        {
          q: 'Apakah tersedia layanan untuk tamu pria maupun wanita selama 24 jam?',
          a: 'Ya. Kami memiliki tim terapis profesional untuk tamu pria dan wanita yang siap ditugaskan selama 24 jam penuh, termasuk layanan Swedish Massage dengan terapis berpengalaman.'
        },
        {
          q: 'Mengapa tarif layanan tidak ditampilkan di situs web?',
          a: 'Kami mengutamakan konsultasi personal sesuai durasi, area pengantaran, dan kombinasi terapi yang dibutuhkan masing-masing tamu. Seluruh informasi lengkap dapat langsung dikonfirmasi lewat WhatsApp resmi 081401610376.'
        },
        {
          q: 'Apakah tamu mancanegara dapat berkomunikasi dalam bahasa Inggris?',
          a: 'Tentu. Admin reservasi kami melayani komunikasi dwibahasa (Indonesia dan Inggris) dan terapis kami terbiasa menangani tamu hotel internasional dari berbagai negara.'
        }
      ]
    },
    contactSection: {
      kicker: 'Meja Reservasi Langsung',
      title: 'Hubungi Koordinator On-Call Mazaya Home Spa',
      description: 'Tersedia 24 jam penuh di area Jakarta dan sekitarnya. Sampaikan lokasi hotel, apartemen, atau kediaman Anda beserta jenis terapi pilihan untuk penjadwalan cepat dan privat.',
      whatsappLabel: 'Nomor Resmi WhatsApp',
      hoursLabel: 'Jam Operasional',
      hoursValue: 'Buka 24 Jam Penuh Setiap Hari',
      serviceModeLabel: 'Format Layanan',
      serviceModeValue: 'Khusus Panggilan ke Hotel, Apartemen & Rumah',
      directChatButton: 'Chat WhatsApp 081401610376',
    },
    footer: {
      copyright: '© 2026 Mazaya Home Spa · Edisi Jakarta',
      editionNote: 'Khusus Panggilan 24 Jam · Pria & Wanita · Indonesia & International Guests',
    },
    generalWhatsAppMessage:
      'Halo Mazaya Home Spa, saya ingin berkonsultasi dan memesan layanan terapi panggilan 24 jam di area Jakarta.',
  },
  en: {
    brandName: 'Mazaya Home Spa',
    editionBadge: 'Private On-Call Wellness & Editorial Dispatch',
    onCallBadge: 'Open 24 Hours · Outcall Only in Jakarta',
    nav: {
      home: 'Front Page',
      services: 'Treatments',
      journal: 'Features',
      standards: 'Standards',
      contact: 'Contact',
    },
    ctaBookWhatsApp: 'Book WhatsApp',
    ctaBookThisTreatment: 'Reserve via Official WhatsApp',
    ctaReadFullArticle: 'Read Full Dispatch',
    ctaCloseArticle: 'Close Article',
    scrollToTopLabel: 'Scroll back to top',
    topGallery: {
      label: 'Massage Gallery',
      hint: 'Swipe photos to explore treatments',
      prevAria: 'Scroll photo gallery left',
      nextAria: 'Scroll photo gallery right',
    },
    languageLabel: 'Language',
    themeLabels: {
      day: 'Day',
      night: 'Night',
      toggleAria: 'Switch between Day and Night reading mode',
    },
    splash: {
      tagline: 'Jakarta Edition · 24-Hour Private On-Call Spa',
      subline: 'Preparing the international wellness edition for men, women, and hotel guests.',
      privacyTitle: 'Customer Privacy & Discretion Protected',
      privacyDescription:
        'Your identity, suite or residence location, and private booking correspondence remain strictly confidential and secure.',
      enterNow: 'Enter Edition',
    },
    hero: {
      kicker: 'Cover Story · Jakarta Private Wellness',
      headline: 'Restorative Bodywork Delivered to Your Private Suite, 24 Hours a Day',
      deck: 'Mazaya Home Spa brings certified outcall spa craftsmanship directly to hotels, serviced residences, and private homes across Jakarta—thoughtfully tailored for international travelers, expatriates, and local residents without crossing city traffic.',
      byline: 'Mazaya Wellness Editorial Desk · Jakarta, Indonesia',
      leadParagraphs: [
        'Jakarta moves on a round-the-clock schedule. International executives stepping off red-eye flights at Soekarno-Hatta, diplomatic visitors, and urban residents frequently arrive in their rooms long after traditional spas have closed their doors. Mazaya Home Spa answers that rhythm with a dedicated 24-hour on-call service across Jakarta, turning any private bedroom or hotel suite into a quiet sanctuary of physical recovery.',
        'Every appointment is performed by vetted male and female therapists trained in anatomical release, warm botanical oil work, and discreet international hospitality etiquette. From deep myofascial decompression and classic Swedish effleurage to royal Javanese lulur exfoliation and facial acupressure, all booking arrangements flow directly through our official WhatsApp concierge with zero public price clutter.'
      ],
      pullQuote: '“True restoration begins when your own hotel room or residence becomes an unhurried sanctuary—morning, afternoon, or late at night.”',
      figureCaption: 'Fig. 01 — Private outcall Body Massage sanctuary prepared with warm botanical oil and fresh cotton linens.',
      operationalLine: 'Hours: Open 24 Hours Daily · Mode: Outcall Only (Hotels, Apartments & Homes) · Therapists: Professional Men & Women',
    },
    treatmentsSection: {
      sectionKicker: 'Treatment Monograph & Features',
      sectionTitle: 'Six Signature Therapies in Long-Form Detail',
      sectionIntro: 'Explore our six core treatments through long-form editorial notes detailing technique, anatomical focus, and suitability for both men and women. Open any dispatch to read the complete protocol or connect directly via WhatsApp.',
      filters: {
        all: 'All Treatments',
        restorative: 'Full Body',
        heritage: 'Javanese & Facial',
        therapeutic: 'Deep & Swedish',
        sensory: 'Sensory Ritual',
      },
      noPricingNotice: 'All session details, durations, and therapist preferences are arranged personally via our official WhatsApp desk without displayed rate cards.',
    },
    internationalSection: {
      sectionKicker: 'International Visitor Dispatch & Standards',
      sectionTitle: 'Built for Global Travelers, Expatriates, and Jakarta Residences',
      sectionDeck: 'Our bilingual coordination desk supports seamless English and Indonesian communication so international visitors experience clarity, punctuality, and uncompromised comfort.',
      columns: [
        {
          index: '01.',
          kicker: '24-Hour Outcall Dispatch',
          title: 'Daytime Clarity & Late-Night Jet Lag Relief',
          body: 'Long-haul arrivals rarely align with conventional spa opening hours. Operating continuously 24 hours a day, Mazaya Home Spa dispatches therapists morning, afternoon, or after midnight so travelers can immediately ease flight stiffness and recalibrate sleep.'
        },
        {
          index: '02.',
          kicker: 'Professional Men & Women Therapists',
          title: 'Certified Craft & Discreet Hospitality Protocol',
          body: 'Both male and female professional therapists are available 24 hours a day. Each practitioner arrives with sealed cold-pressed botanical oils, crisp sanitized linens, and quiet respect for guest privacy inside five-star hotels and residential towers.'
        },
        {
          index: '03.',
          kicker: 'Direct Concierge Booking',
          title: 'Zero Rate-Card Confusion — Straight to WhatsApp',
          body: 'Rather than navigating complex booking engines or fixed price tables, guests connect directly with our coordinator at 081401610376. Within minutes, we confirm your preferred treatment, therapist gender preference, pressure level, and arrival window.'
        }
      ],
      faqTitle: 'Guest Guide & Frequently Asked Questions',
      faqs: [
        {
          q: 'Is Mazaya Home Spa a walk-in clinic or an outcall-only service?',
          a: 'Mazaya Home Spa is exclusively an outcall (on-call) service. Our therapists travel directly to your hotel room, serviced apartment, or private residence in Jakarta.'
        },
        {
          q: 'Are professional therapists available for both men and women 24 hours?',
          a: 'Yes. We provide experienced therapists for men and women 24 hours a day, including Swedish Massage, Deep Tissue Massage, Body Massage, and traditional rituals.'
        },
        {
          q: 'Why are treatment prices not listed on the website?',
          a: 'Because each outcall session is tailored by location, session duration, and treatment pairing, our WhatsApp concierge at 081401610376 provides transparent details directly during booking.'
        },
        {
          q: 'Can international guests book easily in English?',
          a: 'Absolutely. Our dispatch desk communicates fluently in English and Indonesian, making hotel and residence bookings effortless for overseas visitors.'
        }
      ]
    },
    contactSection: {
      kicker: '24-Hour Concierge Desk',
      title: 'Arrange Your Private Outcall Session Now',
      description: 'Operating round the clock across Jakarta. Share your hotel name, residence district, and preferred therapy directly with our official WhatsApp coordinator.',
      whatsappLabel: 'Official WhatsApp Line',
      hoursLabel: 'Availability',
      hoursValue: 'Open 24 Hours Daily',
      serviceModeLabel: 'Service Format',
      serviceModeValue: 'Exclusively On-Call (Hotels, Apartments & Homes)',
      directChatButton: 'Message WhatsApp 081401610376',
    },
    footer: {
      copyright: '© 2026 Mazaya Home Spa · Jakarta Edition',
      editionNote: '24-Hour Outcall Service · For Men & Women · Local & International Guests',
    },
    generalWhatsAppMessage:
      'Hello Mazaya Home Spa, I would like to inquire and book a 24-hour private outcall massage session in Jakarta.',
  },
};

export const TREATMENTS: TreatmentArticle[] = [
  {
    id: 'body-massage',
    category: 'restorative',
    kicker: {
      id: 'Edisi Utama · Relaksasi Menyeluruh',
      en: 'Lead Treatment · Whole-Body Recovery',
    },
    title: {
      id: 'Body Massage',
      en: 'Body Massage',
    },
    headline: {
      id: 'Terapi Pijat Tubuh Menyeluruh untuk Memulihkan Aliran Energi dan Ketegangan Harian',
      en: 'Full-Body Restorative Massage Engineered to Reset Circulation and Daily Fatigue',
    },
    summary: {
      id: 'Perpaduan teknik usapan hangat, tekanan telapak yang terukur, dan minyak aromaterapi botani dari ujung kaki hingga bahu untuk menenangkan sistem saraf.',
      en: 'A balanced sequence of warm-oil palm compression and flowing strokes from soles to shoulders designed to quiet the nervous system.',
    },
    byline: {
      id: 'Redaksi Terapi · Tersedia 24 Jam',
      en: 'Therapy Desk · Available 24 Hours',
    },
    readTime: {
      id: '3 menit baca',
      en: '3 min read',
    },
    figureCaption: {
      id: 'Fig. 02 — Persiapan ruang terapi Body Massage privat di kediaman dan kamar hotel Jakarta.',
      en: 'Fig. 02 — Private Body Massage suite preparation inside a Jakarta residence and hotel room.',
    },
    longParagraphs: {
      id: [
        'Body Massage khas Mazaya Home Spa disusun sebagai fondasi pemulihan fisik bagi siapa pun yang menghabiskan waktu berjam-jam di ruang rapat, perjalanan udara jarak jauh, maupun mobilitas kota yang padat. Terapis memulai sesi dengan pemanasan minyak aromaterapi alami di telapak tangan sebelum melakukan kompresi ringan di sepanjang garis punggung guna membaca titik kekakuan otot Anda.',
        'Gerakan kemudian mengalir secara ritmis dari betis, paha, punggung bawah, hingga otot leher dan bahu yang kerap menahan beban stres. Kombinasi tekanan sedang hingga mantap membantu melancarkan sirkulasi perifer, mengurangi penumpukan rasa pegal, serta menurunkan ketegangan sistem saraf simpatik sehingga kualitas tidur malam hari meningkat secara nyata.',
        'Karena dilaksanakan secara privat di kamar hotel, apartemen, atau kediaman pribadi Anda, tamu tidak perlu menghadapi keramaian ruang tunggu maupun perjalanan pulang setelah sesi berakhir. Tubuh dapat langsung beristirahat dalam suasana sunyi sembari mempertahankan kehangatan minyak botani alami pada kulit.'
      ],
      en: [
        'Mazaya Home Spa’s signature Body Massage serves as the cornerstone of physical recovery for guests navigating long-haul flights, demanding workdays, or intense city travel. Each session begins with warm natural botanical oil pressed gently along the back line so the therapist can assess muscular tension before calibrating stroke depth.',
        'Working rhythmically from the calves and hamstrings upward through the lumbar spine, shoulder blades, and neck, the sequence combines palm compression with broad gliding movements. This structured pacing encourages healthier peripheral circulation, eases stiffness caused by prolonged sitting, and helps calm an overstimulated nervous system.',
        'Because the treatment unfolds privately inside your hotel room, serviced apartment, or home, there is no post-session commute or crowded lobby waiting area. Once the final finishing strokes conclude, you can step straight into rest while the botanical oils continue nourishing the skin.'
      ],
    },
    ritualNotes: {
      id: [
        'Tekanan pijatan disesuaikan secara personal (lembut, sedang, atau mantap).',
        'Menggunakan minyak nabati hangat yang nyaman di kulit dan tidak lengket.',
        'Cocok bagi tamu pria dan wanita setelah aktivitas panjang atau perjalanan jauh.'
      ],
      en: [
        'Pressure calibrated personally to light, medium, or firm comfort.',
        'Crafted with warm, fast-absorbing botanical massage oils.',
        'Ideal for men and women recovering from long travel or work schedules.'
      ],
    },
    therapistAvailability: {
      id: 'Terapis Pria & Wanita Siaga 24 Jam',
      en: 'Male & Female Therapists On-Call 24 Hours',
    },
    whatsappMessage: {
      id: 'Halo Mazaya Home Spa, saya tertarik memesan layanan Body Massage panggilan 24 jam. Mohon info ketersediaan terapis untuk lokasi saya.',
      en: 'Hello Mazaya Home Spa, I would like to book the 24-hour outcall Body Massage. Could you share therapist availability for my location?',
    },
  },
  {
    id: 'massage-lulur',
    category: 'heritage',
    kicker: {
      id: 'Warisan Nusantara · Eksfoliasi Kulit',
      en: 'Indonesian Heritage · Botanical Exfoliation',
    },
    title: {
      id: 'Massage Lulur',
      en: 'Massage Lulur',
    },
    headline: {
      id: 'Ritual Pijat dan Lulur Rempah Tradisional Jawa untuk Kulit Halus serta Rileksasi Mendalam',
      en: 'Royal Javanese Spice Lulur & Massage Ritual for Silky Renewal and Calm',
    },
    summary: {
      id: 'Menggabungkan pijat relaksasi seluruh tubuh dengan racikan lulur kunyit, cendana, dan tepung beras halus yang mengangkat sel kulit kusam.',
      en: 'Unites full-body relaxation massage with a traditional turmeric, sandalwood, and fine rice-powder exfoliation ritual.',
    },
    byline: {
      id: 'Rubrik Warisan Spa · Khusus Panggilan',
      en: 'Heritage Feature · Outcall Exclusive',
    },
    readTime: {
      id: '3 menit baca',
      en: '3 min read',
    },
    figureCaption: {
      id: 'Fig. 03 — Racikan lulur kunyit, cendana, dan bunga kamboja segar khas terapi Jawa.',
      en: 'Fig. 03 — Freshly prepared Javanese turmeric, sandalwood, and frangipani lulur scrub bowls.',
    },
    longParagraphs: {
      id: [
        'Massage Lulur merupakan salah satu warisan perawatan tubuh keraton Jawa yang tetap digemari hingga kini, baik oleh warga Jakarta maupun tamu mancanegara yang ingin merasakan kekayaan tradisi botani Indonesia secara autentik. Perawatan diawali dengan pijat relaksasi tubuh penuh agar otot menjadi lentur dan pori-pori kulit siap menerima nutrisi alami.',
        'Setelah tubuh rileks, terapis mengaplikasikan pasta lulur hangat yang memadukan rempah kunyit, aroma kayu cendana, akar wangi, serta butiran beras halus secara merata ke seluruh kulit. Setelah didiamkan sejenak agar sari rempah meresap, lulur digosok perlahan menggunakan teknik melingkar yang lembut untuk mengangkat sel kulit mati tanpa membuat kulit teriritasi.',
        'Hasil akhirnya terasa segera setelah pembilasan air hangat di kamar mandi pribadi Anda: permukaan kulit terasa lebih halus, cerah alami, dan harum rempah menenangkan, berpadu dengan rasa ringan di seluruh persendian.'
      ],
      en: [
        'Rooted in the royal courts of Java, Massage Lulur remains one of Indonesia’s most cherished body rituals—equally prized by local residents and international visitors seeking an authentic botanical treatment without leaving their accommodation. The session begins with a soothing full-body oil massage to soften muscle tension and prepare the skin.',
        'Next, the therapist applies a fragrant paste blending traditional turmeric, sandalwood, vetiver, and finely milled rice powder across the arms, back, and legs. Once partially set, gentle circular exfoliation lifts dull surface skin cells while stimulating natural micro-circulation without harsh abrasion.',
        'Following a warm private shower in your own suite, the skin feels noticeably supple, luminous, and delicately scented with warm spices—leaving both body and mind grounded.'
      ],
    },
    ritualNotes: {
      id: [
        'Tahap 1: Pijat relaksasi seluruh tubuh dengan minyak aromaterapi.',
        'Tahap 2: Aplikasi dan gosok lembut lulur rempah tradisional Nusantara.',
        'Tahap 3: Pembilasan hangat di kamar mandi pribadi Anda dengan rasa segar tahan lama.'
      ],
      en: [
        'Phase 1: Complete body relaxation massage using warm aromatic oils.',
        'Phase 2: Traditional Indonesian herbal lulur application and gentle buffing.',
        'Phase 3: Warm private rinse leaving skin smooth, refreshed, and nourished.'
      ],
    },
    therapistAvailability: {
      id: 'Layanan Panggilan Pagi, Siang & Malam',
      en: 'Available Day & Night via Outcall',
    },
    whatsappMessage: {
      id: 'Halo Mazaya Home Spa, saya ingin menjadwalkan layanan Massage Lulur panggilan ke tempat saya.',
      en: 'Hello Mazaya Home Spa, I would like to schedule the traditional Massage Lulur outcall treatment.',
    },
  },
  {
    id: 'totok-wajah',
    category: 'heritage',
    kicker: {
      id: 'Akupresur Wajah · Keseimbangan Energi',
      en: 'Facial Acupressure · Radiance Therapy',
    },
    title: {
      id: 'Massage Totok Wajah',
      en: 'Totok Wajah Facial Acupressure',
    },
    headline: {
      id: 'Teknik Totok Wajah Presisi untuk Meredakan Ketegangan Rahang, Mata Lelah, dan Wajah Kusam',
      en: 'Precision Indonesian Facial Acupressure to Ease Jaw Tension, Eye Strain, and Fatigue',
    },
    summary: {
      id: 'Stimulasi titik meridian wajah, pelipis, dan leher guna melancarkan drainase limfatik alami serta menyegarkan ekspresi wajah tanpa alat invasif.',
      en: 'Focused meridian acupressure across cheekbones, temples, and jawline to support lymphatic flow and naturally brighten tired complexions.',
    },
    byline: {
      id: 'Rubrik Perawatan Wajah · Tanpa Alat Berat',
      en: 'Facial Care Desk · Non-Invasive Craft',
    },
    readTime: {
      id: '3 menit baca',
      en: '3 min read',
    },
    figureCaption: {
      id: 'Fig. 04 — Penekanan titik meridian pelipis dan tulang pipi dalam sesi Totok Wajah.',
      en: 'Fig. 04 — Calibrated temple and cheekbone acupressure during a private Totok Wajah session.',
    },
    longParagraphs: {
      id: [
        'Menatap layar komputer seharian, kurang tidur akibat perbedaan zona waktu, atau kebiasaan mengatupkan rahang saat stres kerap membuat otot wajah menegang tanpa disadari. Massage Totok Wajah hadir sebagai solusi non-invasif yang memusatkan penekanan lembut di titik-titik akupresur penting sekitar dahi, pelipis, pangkal hidung, tulang pipi, serta garis rahang.',
        'Melalui ritme tekanan jari yang presisi dan sapuan drainase limfatik mengarah ke kelenjar leher, penumpukan cairan yang memicu wajah tampak sembab di pagi hari dapat berkurang secara alami. Sirkulasi mikro di bawah kulit wajah pun mengalir lebih lancar sehingga rona wajah tampak lebih segar dan beristirahat.',
        'Perawatan ini sangat ideal dipadukan bersama Body Massage atau dilakukan tersendiri sebelum pertemuan penting, wawancara kerja, maupun makan malam bisnis di Jakarta.'
      ],
      en: [
        'Long hours facing screens, jet lag across time zones, and subconscious jaw clenching create subtle muscular fatigue across the face. Totok Wajah offers a calm, non-invasive answer rooted in Indonesian acupressure—applying measured fingertip pressure along key meridian points around the brow, temples, cheekbones, and jawline.',
        'Combined with gentle upward lymphatic drainage strokes toward the neck, the ritual helps release facial puffiness, soothe eye strain, and encourage healthier micro-circulation beneath the skin. Many guests report a sense of mental clarity along with a noticeably fresher, well-rested complexion.',
        'Totok Wajah pairs seamlessly with a full Body Massage or stands alone as a restorative preparation prior to executive meetings, social events, or evening flights.'
      ],
    },
    ritualNotes: {
      id: [
        'Meredakan sakit kepala ringan, mata lelah, dan ketegangan otot rahang.',
        'Mendukung sirkulasi alami dan mengurangi tampilan sembab pada wajah.',
        'Dilakukan lembut dengan minyak wajah ringan yang ramah bagi kulit sensitif.'
      ],
      en: [
        'Relieves brow tension, screen-related eye strain, and tight jaw muscles.',
        'Encourages natural lymphatic drainage to soften facial puffiness.',
        'Performed with gentle, skin-friendly botanical facial serum or oil.'
      ],
    },
    therapistAvailability: {
      id: 'Tersedia untuk Pria & Wanita · 24 Jam',
      en: 'For Men & Women · 24-Hour Dispatch',
    },
    whatsappMessage: {
      id: 'Halo Mazaya Home Spa, saya ingin memesan layanan Massage Totok Wajah panggilan.',
      en: 'Hello Mazaya Home Spa, I would like to book the Totok Wajah facial acupressure treatment.',
    },
  },
  {
    id: 'deep-tissue',
    category: 'therapeutic',
    kicker: {
      id: 'Pemulihan Otot Dalam · Intensitas Terarah',
      en: 'Myofascial Recovery · Targeted Pressure',
    },
    title: {
      id: 'Deep Tissue Massage',
      en: 'Deep Tissue Massage',
    },
    headline: {
      id: 'Penanganan Otot Dalam dan Simpul Bahu bagi Pelancong Aktif serta Pekerja Berintensitas Tinggi',
      en: 'Deep Myofascial Release for Chronic Shoulder Knots, Athletes, and Frequent Flyers',
    },
    summary: {
      id: 'Gerakan lambat berpenetrasi dalam yang difokuskan pada lapisan fasia dan jaringan otot terdalam untuk mengurai kekakuan menahun.',
      en: 'Slow, deliberate pressure targeting deeper muscle layers and connective fascia to unwind stubborn tightness and restore mobility.',
    },
    byline: {
      id: 'Rubrik Pemulihan Fisik · Jakarta',
      en: 'Recovery Column · Jakarta Dispatch',
    },
    readTime: {
      id: '3 menit baca',
      en: '3 min read',
    },
    figureCaption: {
      id: 'Fig. 05 — Penanganan otot punggung atas dan bahu dengan teknik Deep Tissue terukur.',
      en: 'Fig. 05 — Focused upper-back and trapezius myofascial release in a private hotel suite.',
    },
    longParagraphs: {
      id: [
        'Tidak semua ketegangan otot dapat terurai hanya melalui usapan permukaan. Bagi pelari, pengunjung pusat kebugaran, maupun profesional yang duduk membungkuk di depan laptop berjam-jam, simpul otot sering menumpuk di lapisan jaringan ikat yang lebih dalam di sekitar belikat, punggung bawah, dan pinggul.',
        'Dalam sesi Deep Tissue Massage, terapis Mazaya Home Spa bekerja dengan tempo lebih lambat dan presisi tinggi menggunakan ibu jari, buku tangan, serta lengan bawah untuk menembus lapisan otot tanpa menciptakan rasa kaget. Komunikasi aktif tetap dijaga agar tingkat kedalaman tekanan selalu berada dalam batas nyaman dan efektif bagi tubuh Anda.',
        'Setelah sesi selesai, rentang gerak bahu dan punggung terasa jauh lebih leluasa, membantu tubuh pulih lebih cepat setelah olahraga berat atau jadwal perjalanan bisnis yang padat.'
      ],
      en: [
        'Surface strokes alone rarely dissolve deep-seated muscular adhesions. For runners, strength athletes, and executives spending prolonged hours hunched over laptops or airplane seats, tightness often anchors deep within the trapezius, lower lumbar region, and hips.',
        'During a Deep Tissue Massage, our therapists work at a deliberate, unhurried pace—using forearm sweeps, thumb friction, and anchored compression to lengthen tightened fascia without startling the body. Throughout the treatment, pressure is continuously calibrated to remain both therapeutic and tolerable.',
        'Guests emerge with noticeably freer shoulder mobility, eased lower-back stiffness, and faster physical recovery between intense training sessions or back-to-back business commitments.'
      ],
    },
    ritualNotes: {
      id: [
        'Fokus pada simpul otot membandel di leher, belikat, punggung bawah, dan betis.',
        'Ritme perlahan guna menjaga keamanan jaringan serta efektivitas pelepasan fasia.',
        'Sangat direkomendasikan pasca olahraga, golf, atau penerbangan jarak jauh.'
      ],
      en: [
        'Targets stubborn knots in the neck, shoulder blades, lower back, and calves.',
        'Measured, slow-tempo strokes ensure safe and effective fascial release.',
        'Highly recommended after gym training, golf rounds, or long-haul flights.'
      ],
    },
    therapistAvailability: {
      id: 'Terapis Berpengalaman · Panggilan 24 Jam',
      en: 'Experienced Therapists · 24-Hour Outcall',
    },
    whatsappMessage: {
      id: 'Halo Mazaya Home Spa, saya ingin memesan Deep Tissue Massage panggilan untuk pemulihan otot.',
      en: 'Hello Mazaya Home Spa, I would like to book a Deep Tissue Massage outcall session.',
    },
  },
  {
    id: 'swedish-massage',
    category: 'therapeutic',
    kicker: {
      id: 'Standar Klasik Eropa · Pria & Wanita 24 Jam',
      en: 'European Classic · Men & Women 24 Hours',
    },
    title: {
      id: 'Swedish Massage',
      en: 'Swedish Massage',
    },
    headline: {
      id: 'Swedish Massage dengan Terapis Profesional untuk Pria dan Wanita, Siaga Penuh 24 Jam',
      en: 'Swedish Massage with Professional Therapists for Men and Women Available 24 Hours',
    },
    summary: {
      id: 'Mengandalkan teknik klasik effleurage panjang, petrissage lembut, dan ritme harmonis untuk memperlancar aliran oksigen darah serta menghadirkan relaksasi elegan.',
      en: 'Classic long-stroke effleurage and rhythmic kneading performed by professional therapists for men and women available 24 hours a day.',
    },
    byline: {
      id: 'Edisi Internasional · Pria & Wanita',
      en: 'International Desk · Men & Women',
    },
    readTime: {
      id: '4 menit baca',
      en: '4 min read',
    },
    figureCaption: {
      id: 'Fig. 06 — Perlengkapan linen katun bersih dan minyak eukaliptus hangat untuk Swedish Massage.',
      en: 'Fig. 06 — Fresh cotton drapes and warm eucalyptus oil arranged for classic Swedish therapy.',
    },
    longParagraphs: {
      id: [
        'Diakui di seluruh dunia sebagai standar emas terapi relaksasi Barat, Swedish Massage menjadi pilihan favorit bagi tamu mancanegara maupun warga urban yang menginginkan pemulihan menyeluruh tanpa rasa nyeri pasca-pijat. Mazaya Home Spa menghadirkan layanan Swedish Massage bersama terapis profesional berpengalaman untuk pria dan wanita yang siap bertugas 24 jam penuh.',
        'Teknik ini bertumpu pada lima gerak utama: usapan panjang searah aliran jantung (effleurage), remasan ritmis yang melenturkan serat otot (petrissage), gesekan halus di sekitar sendi, getaran penenang, serta ketukan ringan untuk membangkitkan kembali vitalitas jaringan tubuh.',
        'Kombinasi alur gerak yang tenang dan minyak aromaterapi eukaliptus atau lavender membantu menurunkan kadar kortisol akibat stres kerja, memperbaiki kualitas pernapasan saat berbaring, dan mengembalikan rasa tenang yang jernih kapan pun Anda memanggil kami—siang ataupun tengah malam.'
      ],
      en: [
        'Celebrated globally as the benchmark of European relaxation therapy, Swedish Massage is a perennial favorite among international guests and Jakarta residents seeking restorative calm without next-day soreness. Mazaya Home Spa delivers Swedish Massage with professional therapists for men and women available 24 hours.',
        'The protocol flows through classic long gliding strokes toward the heart (effleurage), rhythmic muscle kneading (petrissage), gentle joint friction, soothing vibration, and light percussive tapping to awaken healthy circulation across the entire body.',
        'Paired with warm botanical oils infused with eucalyptus or soft lavender, the session encourages deeper breathing, softens stress-induced cortisol elevation, and leaves guests thoroughly refreshed—whether booked at midday or in the quiet hours past midnight.'
      ],
    },
    ritualNotes: {
      id: [
        'Terapis profesional khusus untuk tamu pria dan wanita tersedia 24 jam.',
        'Teknik effleurage & petrissage terstandar internasional yang halus dan menenangkan.',
        'Pilihan tepat bagi tamu hotel luar negeri yang terbiasa dengan standar spa Eropa.'
      ],
      en: [
        'Professional therapists for men and women available 24 hours a day.',
        'International-standard effleurage and petrissage for balanced relaxation.',
        'Preferred choice for overseas hotel guests accustomed to European spa craft.'
      ],
    },
    therapistAvailability: {
      id: 'Terapis Pria & Wanita · Siaga 24 Jam',
      en: 'Therapists for Men & Women · 24 Hours',
    },
    whatsappMessage: {
      id: 'Halo Mazaya Home Spa, saya ingin memesan Swedish Massage dengan terapis profesional 24 jam. Mohon info ketersediaan jadwal.',
      en: 'Hello Mazaya Home Spa, I would like to book a Swedish Massage with your 24-hour professional therapists.',
    },
  },
  {
    id: 'love-massage',
    category: 'sensory',
    kicker: {
      id: 'Ritual Sensorik Hangat · Privasi Penuh',
      en: 'Sensory Warm-Oil Ritual · Full Discretion',
    },
    title: {
      id: 'Love Massage (Body to Body)',
      en: 'Love Massage (Body to Body)',
    },
    headline: {
      id: 'Terapi Sensorik Minyak Hangat Body to Body untuk Keharmonisan, Ketenteraman, dan Pelepasan Stres Total',
      en: 'Sensory Warm-Oil Body-to-Body Therapy for Deep Tranquility, Warmth, and Stress Release',
    },
    summary: {
      id: 'Pengalaman relaksasi sensorik penuh kehangatan menggunakan minyak botani beraroma lembut dalam suasana privasi kamar hotel atau kediaman Anda.',
      en: 'An unhurried sensory warm-oil relaxation ritual designed for deep emotional calm and full-body unwinding in complete private comfort.',
    },
    byline: {
      id: 'Rubrik Layanan Privat · Kerahasiaan Terjamin',
      en: 'Private Sanctuary Desk · Strictly Confidential',
    },
    readTime: {
      id: '3 menit baca',
      en: '3 min read',
    },
    figureCaption: {
      id: 'Fig. 07 — Suasana pencahayaan lembut, mangkuk minyak hangat, dan kelopak bunga untuk sesi privat.',
      en: 'Fig. 07 — Soft twilight atmosphere, warmed oil basin, and fresh petals prepared for a private session.',
    },
    longParagraphs: {
      id: [
        'Love Massage (Body to Body) di Mazaya Home Spa dirancang sebagai ritual relaksasi sensorik kelas atas yang memfokuskan kehangatan sentuhan penuh serta aliran minyak aromaterapi lembut guna melepas kejenuhan batin dan ketegangan tubuh secara menyeluruh.',
        'Dilakukan dalam pencahayaan ruang yang temaram dan tenang di hotel maupun apartemen Anda, sesi ini mengutamakan ritme pelan tanpa tergesa-gesa, menjaga kenyamanan batas privasi tamu, serta menghadirkan rasa hangat yang meresap ke otot-otot yang kaku akibat beban pikiran maupun aktivitas padat.',
        'Seluruh koordinasi pemesanan dijaga kerahasiaannya dengan ketat oleh meja concierge WhatsApp kami, memastikan setiap tamu memperoleh ketenangan pengalaman privat yang aman, tertib, dan berkelas selama 24 jam.'
      ],
      en: [
        'Love Massage (Body to Body) at Mazaya Home Spa is crafted as an elevated sensory relaxation ritual—centering on gentle, continuous warmth and rich aromatic botanical oils to dissolve mental fatigue alongside physical stiffness.',
        'Performed in the serene, low-lit quiet of your private hotel suite or residence, the session unfolds at an unhurried tempo with attentive respect for guest comfort and boundaries. Warm oil gliding eases guarded muscle groups while cultivating a lingering sense of warmth and emotional calm.',
        'Every reservation is handled with strict confidentiality through our official WhatsApp desk, ensuring a poised, private, and reassuring 24-hour experience from initial inquiry to completion.'
      ],
    },
    ritualNotes: {
      id: [
        'Privasi dan kerahasiaan identitas tamu dijaga secara penuh oleh koordinator.',
        'Menggunakan minyak botani hangat bertekstur halus dan aroma menenangkan.',
        'Tersedia khusus panggilan ke hotel, apartemen, dan kediaman selama 24 jam.'
      ],
      en: [
        'Complete guest discretion and privacy upheld from inquiry to session close.',
        'Generous warm botanical oils blended for silky glide and calming aroma.',
        'Available 24 hours exclusively as an outcall service to your private space.'
      ],
    },
    therapistAvailability: {
      id: 'Layanan Privat On-Call 24 Jam',
      en: 'Private 24-Hour Outcall Service',
    },
    whatsappMessage: {
      id: 'Halo Mazaya Home Spa, saya ingin menanyakan detail dan jadwal layanan Love Massage (Body to Body) panggilan.',
      en: 'Hello Mazaya Home Spa, I would like to inquire privately about scheduling a Love Massage (Body to Body) session.',
    },
  },
];

export function filterTreatments(
  items: TreatmentArticle[],
  category: TreatmentCategory
): TreatmentArticle[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
