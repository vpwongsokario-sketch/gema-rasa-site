/**
 * De tekstjes bij interne doorverwijzingen.
 *
 * Reden dat dit op één plek staat en niet per pagina: een pagina wordt vanaf
 * acht plekken genoemd, en dan wil je niet acht verschillende omschrijvingen
 * van dezelfde pagina onderhouden. Verandert een pagina, dan pas je hier één
 * regel aan.
 *
 * Elke regel is één zin die zegt wat de bezoeker daar vindt -- geen
 * samenvatting van de pagina, maar een reden om te klikken. In alle drie de
 * talen, want de doorverwijzingen staan ook op /en/ en /id/.
 *
 * Pagina's die alleen in het Nederlands bestaan (de cursussen, het
 * tijdschrift, de educatiereis) zeggen dat in hun Engelse en Indonesische
 * zin: "In Dutch". Beter dan ze verbergen -- iemand die hier woont en Engels
 * leest wil juist van die cursus weten, en weet nu waar hij aan toe is.
 *
 * Toegevoegd 29 december 2026. Aanleiding: onze best bekeken pagina's kregen
 * elk precies één interne link, /leden kreeg er nul, en twaalf pagina's
 * verwezen nergens heen. Google volgt die links om te begrijpen welke
 * pagina's bij elkaar horen; een bezoeker ook.
 */
import type { Taal } from './index.ts';

type Regel = {
  pad: string;
  titel: Record<Taal, string>;
  tekst: Record<Taal, string>;
};

export const doorverwijzingen = {
  'wat-is-gamelan': {
    pad: '/wat-is-gamelan',
    titel: { nl: 'Wat is gamelan?', en: 'What is gamelan?', id: 'Apa itu gamelan?' },
    tekst: {
      nl: 'Hoe een gamelanorkest in elkaar zit, waarom er twee toonladders zijn en waarom de melodie nergens opgeschreven staat.',
      en: 'How a gamelan orchestra fits together, why there are two tunings, and why the melody is written down nowhere.',
      id: 'Bagaimana orkes gamelan tersusun, mengapa ada dua laras, dan mengapa melodinya tidak tertulis di mana pun.',
    },
  },
  'wat-is-wayang': {
    pad: '/wat-is-wayang',
    titel: { nl: 'Wat is wayang?', en: 'What is wayang?', id: 'Apa itu wayang?' },
    tekst: {
      nl: 'Kulit, golèk en klitik, en waarom de dalang in zijn eentje het hele verhaal, alle stemmen en het orkest aanstuurt.',
      en: 'Kulit, golèk and klitik, and why the dalang single-handedly runs the whole story, every voice and the orchestra.',
      id: 'Kulit, golèk dan klitik, dan mengapa dalang seorang diri memegang seluruh cerita, semua suara dan orkesnya.',
    },
  },
  'wat-is-javaans': {
    pad: '/wat-is-javaans',
    titel: { nl: 'Wat is Javaans?', en: 'What is Javanese?', id: 'Apa itu bahasa Jawa?' },
    tekst: {
      nl: 'Een taal met tachtig miljoen sprekers, een eigen schrift en drie beleefdheidsniveaus — en geen landstaal.',
      en: 'A language with eighty million speakers, a script of its own and three levels of politeness — and no country.',
      id: 'Bahasa dengan delapan puluh juta penutur, aksara sendiri dan tiga tingkat tutur — dan tanpa negara.',
    },
  },
  'gamelan-instrumenten': {
    pad: '/gamelan-instrumenten',
    titel: {
      nl: 'De instrumenten van de gamelan',
      en: 'The instruments of the gamelan',
      id: 'Alat-alat musik gamelan',
    },
    tekst: {
      nl: 'Welke instrumenten er in een gamelan staan, wat elk ding doet en welke de baas is over het tempo.',
      en: 'Which instruments stand in a gamelan, what each one does, and which one is in charge of the tempo.',
      id: 'Alat musik apa saja yang ada dalam gamelan, apa tugas masing-masing, dan mana yang memegang tempo.',
    },
  },
  'wayang-poppen': {
    pad: '/wayang-poppen',
    titel: {
      nl: 'De poppen van de wayang',
      en: 'The puppets of the wayang',
      id: 'Boneka wayang',
    },
    tekst: {
      nl: 'Waarvan de poppen gemaakt zijn, wie ze voorstellen, en waarom de dikke clown de belangrijkste figuur is.',
      en: 'What the puppets are made of, who they portray, and why the fat clown is the most important figure of all.',
      id: 'Dari apa boneka itu dibuat, siapa yang digambarkannya, dan mengapa punakawan yang gemuk justru paling penting.',
    },
  },
  'gamelan-in-nederland': {
    pad: '/gamelan-in-nederland',
    titel: {
      nl: 'Gamelan in Nederland',
      en: 'Gamelan in the Netherlands',
      id: 'Gamelan di Belanda',
    },
    tekst: {
      nl: 'Waar je in Nederland gamelan kunt horen en zelf kunt spelen, en hoe die instrumenten hier terechtkwamen.',
      en: 'Where to hear and play gamelan in the Netherlands, and how those instruments ended up here.',
      id: 'Di mana gamelan bisa didengar dan dimainkan di Belanda, dan bagaimana alat-alat itu sampai ke sini.',
    },
  },
  'javaanse-verhalen': {
    pad: '/javaanse-verhalen',
    titel: { nl: 'Javaanse verhalen', en: 'Javanese stories', id: 'Cerita Jawa' },
    tekst: {
      nl: 'Ramayana en Mahabharata in Javaanse vorm, Andhe Andhe Lumut, en de verhalen van de overtocht.',
      en: 'The Ramayana and Mahabharata in Javanese shape, Andhe Andhe Lumut, and the stories of the crossing.',
      id: 'Ramayana dan Mahabharata dalam bentuk Jawa, Andhe Andhe Lumut, dan cerita penyeberangan.',
    },
  },
  'surinaams-javaans': {
    pad: '/surinaams-javaans',
    titel: {
      nl: 'Surinaams-Javaans',
      en: 'Surinamese Javanese',
      id: 'Jawa Suriname',
    },
    tekst: {
      nl: 'Van Java naar Suriname naar Nederland: twee oversteken, en wat er onderweg veranderde aan de taal.',
      en: 'From Java to Suriname to the Netherlands: two crossings, and what changed to the language along the way.',
      id: 'Dari Jawa ke Suriname ke Belanda: dua penyeberangan, dan apa yang berubah pada bahasanya.',
    },
  },
  'javaans-leren': {
    pad: '/javaans-leren',
    titel: { nl: 'Javaans leren', en: 'Learn Javanese', id: 'Belajar bahasa Jawa' },
    tekst: {
      nl: '1.273 woorden in 130 lessen, ingesproken door een Javaanse taaldocent. In je browser, zonder installeren.',
      en: '1,273 words across 130 lessons, recorded by a Javanese language teacher. In your browser, nothing to install.',
      id: '1.273 kata dalam 130 pelajaran, direkam oleh guru bahasa Jawa. Di peramban, tanpa pemasangan.',
    },
  },
  'javaanse-kalender': {
    pad: '/javaanse-kalender',
    titel: {
      nl: 'De Javaanse kalender',
      en: 'The Javanese calendar',
      id: 'Kalender Jawa',
    },
    tekst: {
      nl: 'Twee weken die naast elkaar lopen: pasaran, neptu en de wéton waar je eigen geboortedag op uitkomt.',
      en: 'Two weeks running side by side: pasaran, neptu and the weton your own birthday comes out at.',
      id: 'Dua minggu yang berjalan berdampingan: pasaran, neptu dan weton hari lahir Anda sendiri.',
    },
  },
  weton: {
    pad: '/weton',
    titel: { nl: 'Je weton berekenen', en: 'Work out your weton', id: 'Menghitung weton Anda' },
    tekst: {
      nl: 'Vul je geboortedatum in en zie je weton, je neptu en je selapanan — de dag die elke 35 dagen terugkomt.',
      en: 'Enter your date of birth and see your weton, your neptu and your selapanan — the day that returns every 35 days.',
      id: 'Masukkan tanggal lahir Anda dan lihat weton, neptu dan selapanan — hari yang kembali setiap 35 hari.',
    },
  },
  'de-gamelan-groep': {
    pad: '/de-gamelan-groep',
    titel: {
      nl: 'Ons gamelanorkest',
      en: 'Our gamelan orchestra',
      id: 'Orkes gamelan kami',
    },
    tekst: {
      nl: 'Jiwa Manunggal speelt Javaanse gamelan in Nederland — en is te boeken voor een optreden.',
      en: 'Jiwa Manunggal plays Javanese gamelan in the Netherlands — and can be booked to perform.',
      id: 'Jiwa Manunggal memainkan gamelan Jawa di Belanda — dan bisa diundang untuk tampil.',
    },
  },
  'de-dansgroep': {
    pad: '/de-dansgroep',
    titel: { nl: 'Onze dansgroep', en: 'Our dance group', id: 'Kelompok tari kami' },
    tekst: {
      nl: 'Beksa Laras Ati danst Javaanse dans: langzaam, beheerst, en moeilijker dan het eruitziet.',
      en: 'Beksa Laras Ati dances Javanese dance: slow, controlled, and harder than it looks.',
      id: 'Beksa Laras Ati menarikan tari Jawa: pelan, terkendali, dan lebih sulit daripada kelihatannya.',
    },
  },
  gamelancursus: {
    pad: '/gamelancursus',
    titel: { nl: 'Gamelancursus', en: 'Gamelan course', id: 'Kursus gamelan' },
    tekst: {
      nl: 'Zelf leren spelen, zonder dat je noten hoeft te kunnen lezen of een instrument hoeft te kopen.',
      en: 'Learn to play yourself, without having to read music or buy an instrument. Taught in Dutch.',
      id: 'Belajar memainkannya sendiri, tanpa harus membaca not atau membeli alat musik. Diajarkan dalam bahasa Belanda.',
    },
  },
  'cursus-dans-kendang': {
    pad: '/cursus-dans-kendang',
    titel: {
      nl: 'Cursus dans & kendang',
      en: 'Dance & kendang course',
      id: 'Kursus tari & kendang',
    },
    tekst: {
      nl: 'De dans en de trom die hem aanstuurt, in één cursus — want zonder elkaar werken ze niet.',
      en: 'The dance and the drum that drives it, in one course — because neither works without the other. In Dutch.',
      id: 'Tarian dan kendang yang menuntunnya, dalam satu kursus — karena keduanya tidak jalan sendiri. Dalam bahasa Belanda.',
    },
  },
  'gema-wayang': {
    pad: '/gema-wayang',
    titel: { nl: 'Gema Wayang', en: 'Gema Wayang', id: 'Gema Wayang' },
    tekst: {
      nl: 'Onze wayangwerkplaats: zelf een pop maken en zien hoe het schaduwspel van binnen werkt.',
      en: 'Our wayang workshop: make a puppet yourself and see how the shadow play works from the inside.',
      id: 'Lokakarya wayang kami: membuat boneka sendiri dan melihat cara kerja pertunjukan bayangan dari dalam.',
    },
  },
  'gema-batik': {
    pad: '/gema-batik',
    titel: { nl: 'Gema Batik', en: 'Gema Batik', id: 'Gema Batik' },
    tekst: {
      nl: 'Batikken met was en een canting, zoals het op Java gaat — en wat de patronen betekenen.',
      en: 'Batik with wax and a canting, the way it is done on Java — and what the patterns mean.',
      id: 'Membatik dengan malam dan canting, seperti di Jawa — dan apa makna polanya.',
    },
  },
  'suwara-jawa': {
    pad: '/suwara-jawa',
    titel: { nl: 'Suwara Jawa', en: 'Suwara Jawa', id: 'Suwara Jawa' },
    tekst: {
      nl: 'Ons tijdschrift: verhalen die de gemeenschap zelf schrijft, over wat er van huis uit meekwam.',
      en: 'Our magazine: stories the community writes itself, about what came along from home. In Dutch.',
      id: 'Majalah kami: cerita yang ditulis masyarakatnya sendiri, tentang apa yang terbawa dari rumah. Dalam bahasa Belanda.',
    },
  },
  'echos-van-java': {
    pad: '/echos-van-java',
    titel: { nl: 'Echo’s van Java', en: 'Echo’s van Java', id: 'Echo’s van Java' },
    tekst: {
      nl: 'Eén keer per jaar komt alles samen: gamelan, dans, wayang, eten en de mensen erachter.',
      en: 'Once a year it all comes together: gamelan, dance, wayang, food and the people behind it.',
      id: 'Setahun sekali semuanya berkumpul: gamelan, tari, wayang, makanan dan orang-orang di baliknya.',
    },
  },
  'haagse-onzichtbare-verhalen': {
    pad: '/haagse-onzichtbare-verhalen',
    titel: {
      nl: 'Onzichtbare Verhalen',
      en: 'Onzichtbare Verhalen',
      id: 'Onzichtbare Verhalen',
    },
    tekst: {
      nl: 'Portretten van mensen met Javaanse wortels: over identiteit, erbij horen en wat je meedraagt.',
      en: 'Portraits of people with Javanese roots: on identity, belonging and what you carry with you.',
      id: 'Potret orang-orang berakar Jawa: tentang jati diri, rasa diterima dan apa yang dibawa serta.',
    },
  },
  leden: {
    pad: '/leden',
    titel: { nl: 'Lid worden', en: 'Become a member', id: 'Menjadi anggota' },
    tekst: {
      nl: 'Meedoen aan de groepen, de cursussen en het portaal — en de stichting draaiende houden.',
      en: 'Join the groups, the courses and the member portal — and keep the foundation running.',
      id: 'Ikut dalam kelompok, kursus dan portal anggota — dan menjaga yayasan ini tetap berjalan.',
    },
  },
  steun: {
    pad: '/steun',
    titel: { nl: 'Steun ons', en: 'Support us', id: 'Dukung kami' },
    tekst: {
      nl: 'Dit werk draait op vrijwilligers en donaties. Meedoen kan ook zonder dat je zelf speelt.',
      en: 'This work runs on volunteers and donations. You can take part without playing anything yourself.',
      id: 'Pekerjaan ini berjalan dengan relawan dan donasi. Anda bisa ikut tanpa harus bermain sendiri.',
    },
  },
  'de-stichting': {
    pad: '/de-stichting',
    titel: {
      nl: 'Over de stichting',
      en: 'About the foundation',
      id: 'Tentang yayasan',
    },
    tekst: {
      nl: 'Wie wij zijn, waar we vandaan komen en waarom we dit doen.',
      en: 'Who we are, where we come from and why we do this.',
      id: 'Siapa kami, dari mana asal kami dan mengapa kami melakukan ini.',
    },
  },
  boeking: {
    pad: '/boeking',
    titel: { nl: 'Ons boeken', en: 'Book us', id: 'Mengundang kami' },
    tekst: {
      nl: 'Een optreden, een workshop of een hele middag Javaanse cultuur — op jouw locatie.',
      en: 'A performance, a workshop or a whole afternoon of Javanese culture — at your own venue.',
      id: 'Pertunjukan, lokakarya atau satu sore penuh budaya Jawa — di tempat Anda.',
    },
  },
  agenda: {
    pad: '/agenda',
    titel: { nl: 'Agenda', en: 'What’s on', id: 'Agenda' },
    tekst: {
      nl: 'Waar we binnenkort te zien zijn, en wanneer de cursussen en workshops beginnen.',
      en: 'Where we can be seen soon, and when the courses and workshops start.',
      id: 'Di mana kami akan tampil, dan kapan kursus serta lokakarya dimulai.',
    },
  },
  shop: {
    pad: '/shop',
    titel: { nl: 'De winkel', en: 'The shop', id: 'Toko' },
    tekst: {
      nl: 'De Javaanse kalender, de kleurboeken en de kaartendecks — de opbrengst gaat naar het werk.',
      en: 'The Javanese calendar, the colouring books and the card decks — the proceeds go into the work.',
      id: 'Kalender Jawa, buku mewarnai dan kartu-kartu — hasilnya untuk kegiatan kami.',
    },
  },
  'educatiereis-java-2027': {
    pad: '/educatiereis-java-2027',
    titel: {
      nl: 'Educatiereis Java 2027',
      en: 'Study trip to Java 2027',
      id: 'Perjalanan edukasi ke Jawa 2027',
    },
    tekst: {
      nl: 'Twee weken naar Yogyakarta: les van Javaanse docenten, op de plek waar het vandaan komt.',
      en: 'Two weeks in Yogyakarta: taught by Javanese teachers, in the place it comes from. In Dutch.',
      id: 'Dua minggu di Yogyakarta: diajar guru-guru Jawa, di tempat asalnya. Dalam bahasa Belanda.',
    },
  },
  videos: {
    pad: '/videos',
    titel: { nl: 'Video’s', en: 'Videos', id: 'Video' },
    tekst: {
      nl: 'Opnames van optredens, repetities en workshops — horen wat hierboven staat beschreven.',
      en: 'Recordings of performances, rehearsals and workshops — hear what is described above.',
      id: 'Rekaman pertunjukan, latihan dan lokakarya — mendengar apa yang diuraikan di atas.',
    },
  },
  nieuws: {
    pad: '/nieuws',
    titel: { nl: 'Nieuws', en: 'News', id: 'Berita' },
    tekst: {
      nl: 'Wat er bij de stichting speelt: nieuwe uitgaven, optredens en wat er achter de schermen gebeurt.',
      en: 'What is going on at the foundation: new publications, performances and what happens behind the scenes.',
      id: 'Yang sedang berlangsung di yayasan: terbitan baru, pertunjukan dan kegiatan di balik layar.',
    },
  },
  albums: {
    pad: '/albums',
    titel: { nl: 'Foto’s', en: 'Photos', id: 'Foto' },
    tekst: {
      nl: 'Fotoalbums van optredens, festivals en reizen — zien hoe het eruitziet als het echt gebeurt.',
      en: 'Photo albums of performances, festivals and trips — see what it looks like when it really happens.',
      id: 'Album foto pertunjukan, festival dan perjalanan — melihat bagaimana wujudnya saat benar-benar terjadi.',
    },
  },
  contact: {
    pad: '/contact',
    titel: { nl: 'Contact', en: 'Contact', id: 'Kontak' },
    tekst: {
      nl: 'Een vraag, een idee of iets wat je zelf weet en wij nog niet — we horen het graag.',
      en: 'A question, an idea or something you know that we do not — we would like to hear it.',
      id: 'Pertanyaan, gagasan atau sesuatu yang Anda tahu dan kami belum — kami senang mendengarnya.',
    },
  },
  'verhalen-gezocht': {
    pad: '/verhalen-gezocht',
    titel: {
      nl: 'Vertel jouw verhaal',
      en: 'Tell us your story',
      id: 'Ceritakan kisah Anda',
    },
    tekst: {
      nl: 'Heb jij een verhaal van thuis dat niemand opschreef? Wij leggen het vast nu het nog kan.',
      en: 'Do you have a story from home that nobody wrote down? We record it while we still can.',
      id: 'Punya cerita dari rumah yang tak pernah dituliskan siapa pun? Kami merekamnya selagi masih bisa.',
    },
  },
  nieuwsbrief: {
    pad: '/nieuwsbrief',
    titel: { nl: 'Nieuwsbrief', en: 'Newsletter', id: 'Buletin' },
    tekst: {
      nl: 'Een paar keer per jaar een bericht over wat we maken en waar we te zien zijn.',
      en: 'A few times a year, a note about what we are making and where we can be seen.',
      id: 'Beberapa kali setahun, kabar tentang apa yang kami buat dan di mana kami tampil.',
    },
  },
  wereldwijd: {
    pad: '/wereldwijd',
    titel: {
      nl: 'Onze teams over de wereld',
      en: 'Our teams around the world',
      id: 'Tim kami di berbagai negara',
    },
    tekst: {
      nl: 'Wij zitten niet alleen in Nederland: in Yogyakarta en in Suriname werken mensen voor ons.',
      en: 'We are not only in the Netherlands: people work for us in Yogyakarta and in Suriname.',
      id: 'Kami tidak hanya di Belanda: ada orang kami di Yogyakarta dan di Suriname.',
    },
  },
  'de-vrienden-van': {
    pad: '/de-vrienden-van',
    titel: { nl: 'Onze partners', en: 'Our partners', id: 'Mitra kami' },
    tekst: {
      nl: 'De organisaties en vrienden die dit werk mogelijk maken — en hoe je daarbij komt.',
      en: 'The organisations and friends who make this work possible — and how to join them.',
      id: 'Organisasi dan sahabat yang memungkinkan kerja ini — dan bagaimana ikut bergabung.',
    },
  },
  'presentatie-java-2027': {
    pad: '/presentatie-java-2027',
    titel: {
      nl: 'De online presentatie',
      en: 'The online presentation',
      id: 'Presentasi daring',
    },
    tekst: {
      nl: 'De voorlichtingsavond over de educatiereis terugkijken: het programma, de kosten en de vragen.',
      en: 'Watch back the information evening about the study trip: the programme, the costs and the questions. In Dutch.',
      id: 'Menonton ulang malam informasi perjalanan edukasi: programnya, biayanya dan pertanyaannya. Dalam bahasa Belanda.',
    },
  },
} satisfies Record<string, Regel>;

export type DoorverwijzingSleutel = keyof typeof doorverwijzingen;

/** De kop boven het blokje, per taal. */
export const verderLezenKop: Record<Taal, string> = {
  nl: 'Verder lezen',
  en: 'Read on',
  id: 'Bacaan lanjutan',
};
