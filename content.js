export const BOOKING_URL = "https://www.bokadirekt.se/places/rodeluxe-130945";

export const BRAND = {
  name: "Rodeluxe",
  city: "Kristianstad",
  rating: {
    value: 5.0,
    count: 184,
  },
  tagline: "Premium barberarupplevelse med precision, stil och känsla.",
};

export const ABOUT_TEXT =
  "Välkommen till Rodeluxe Salong – en plats där skönhet möter avslappning. Hos oss får du inte bara en fantastisk klippning, utan också en upplevelse. Med vår avslappnande atmosfär, professionella frisörer och ett brett utbud av tjänster, från klippning och styling till ansiktsbehandlingar, erbjuder vi något för alla. Spela en omgång biljard innan din behandling, njut av en kopp kaffe och få en behandling som lyfter både ditt yttre och ditt humör. Vi erbjuder även hemklippningar för våra äldre kunder, vilket gör oss till ett flexibelt och tillgängligt val för alla.";

export const CONTACT = {
  address: {
    street: "Götgatan 18",
    postalCode: "290 31",
    city: "Kristianstad",
    country: "Sverige",
  },
  phone: {
    raw: "0729304898",
    display: "072-930 48 98",
  },
  instagram: {
    handle: "rodeluxe__",
    url: "https://www.instagram.com/rodeluxe__/",
  },
  facebook: {
    name: "Rodeluxe Salong",
    url: "https://www.facebook.com/p/Rodeluxe-Salong-61573210080819/",
  },
  geo: {
    lat: 56.0337,
    lng: 14.1664,
  },
  hours: [
    { day: "Måndag",  hours: "11:00 – 21:00" },
    { day: "Tisdag",  hours: "10:00 – 22:00" },
    { day: "Onsdag",  hours: "10:00 – 22:00" },
    { day: "Torsdag", hours: "10:00 – 22:00" },
    { day: "Fredag",  hours: "10:00 – 22:00" },
    { day: "Lördag",  hours: "10:00 – 22:00" },
    { day: "Söndag",  hours: "10:00 – 22:00" },
  ],
  hoursNote:
    "Obs! För snabb bokning: kontakta oss minst 1 timme innan bokning för att undvika krockar. Vi vill ge dig bästa service – din tid är viktig för oss.",
  email: "ahmed.darkoushi99@gmail.com",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Rodeluxe+hair+salong+Götgatan+18+Kristianstad&t=&z=17&ie=UTF8&iwloc=B&output=embed",
  mapsUrl:
    "https://www.google.com/maps/place/Rodeluxe+hair+salong/@56.03367,14.166447,16z/data=!4m15!1m8!3m7!1s0x4654034be36135dd:0x159e9e3137dba434!2sG%C3%B6tgatan+18,+290+31+Kristianstad,+Sverige!3b1!8m2!3d56.0336703!4d14.1664469!16s%2Fg%2F11c21844kk!3m5!1s0x465403766db0ef81:0x9316a995a2f8face!8m2!3d56.0336703!4d14.1664469!16s%2Fg%2F11wnzncm64?hl=sv",
};

const BD = "https://www.bokadirekt.se/places/rodeluxe-130945";

export const SERVICES = [
  {
    category: "Paket",
    icon: "👑",
    items: [
      {
        name: "Paket Deluxe",
        durationMin: 120,
        price: { type: "fixed", sek: 1500 },
        description: "Ingår skäggvård, klippning, ansiktsbehandling, öronrengöring, vaxbehandling som avslutas med tvätt och fön.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/paket-deluxe-3292323",
      },
    ],
  },
  {
    category: "Klippning",
    icon: "✂️",
    items: [
      {
        name: "Herrklippning",
        durationMin: 35,
        price: { type: "fixed", sek: 350 },
        description: "Herrklippning med tvätt och styling för en ren finish.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/herr-klippning-3289290",
      },
      {
        name: "Herrklippning — Hår och skägg",
        description: "Klippning och skäggvård i samma besök, med styling som avslutning.",
        durationMin: 45,
        price: { type: "fixed", sek: 550 },
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/herr-klippning-har-och-skagg-3289289",
      },
      {
        name: "Damklippning",
        durationMin: 50,
        price: { type: "fixed", sek: 450 },
        description: "Damklippning med tvätt och styling anpassad efter hårets form.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/dam-klippning-3289293",
      },
      {
        name: "Barnklippning",
        durationMin: 30,
        price: { type: "fixed", sek: 290 },
        description: "Barnklippning för barn upp till 10 år, i lugn takt.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/barn-klippning-3289291",
      },
      {
        name: "Pensionär",
        durationMin: 35,
        price: { type: "fixed", sek: 290 },
        description: "Klippning för pensionärer med tvätt och styling.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/herr-klippning-3289290",
      },
    ],
  },
  {
    category: "Skägg",
    icon: "🪒",
    items: [
      {
        name: "Skäggvård",
        durationMin: 20,
        price: { type: "from", sek: 250 },
        description: "Pris varierar beroende på dina personliga förutsättningar och önskemål.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/skagg-3289292",
      },
    ],
  },
  {
    category: "Styling & Hårbehandling",
    icon: "💈",
    items: [
      {
        name: "Hårstyling",
        description: "Styling av håret inför vardag, fest eller fotografering.",
        durationMin: 15,
        price: { type: "fixed", sek: 100 },
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/harstyling-3289294",
      },
      {
        name: "Keratin",
        description: "Keratinbehandling för mjukare känsla och mer lättskött hår.",
        durationMin: 120,
        price: { type: "fixed", sek: 1000 },
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/keratin-3289295",
      },
      {
        name: "Hårpermanent",
        description: "Permanentbehandling för lockar och mer volym i håret.",
        durationMin: 150,
        price: { type: "fixed", sek: 1000 },
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/har-permanent-3289296",
      },
    ],
  },
  {
    category: "Ansikte",
    icon: "✨",
    items: [
      {
        name: "Ansiktsbehandling",
        durationMin: 60,
        price: { type: "fixed", sek: 400 },
        description: "Avslappnande behandling för ren och strålande hy.",
        bookingUrl: "https://www.bokadirekt.se/boka-tjanst/rodeluxe-130945/ansiktsbehandling-3289297",
      },
    ],
  },
  {
    category: "Förmåner",
    icon: "🎁",
    items: [
      {
        name: "Fri parkering",
        durationMin: 0,
        price: { type: "fixed", sek: 0 },
        description: "Gratis parkering finns tillgänglig för alla våra kunder.",
      },
      {
        name: "Bonuskort",
        durationMin: 0,
        price: { type: "fixed", sek: 0 },
        description: "8:e klippningen gratis! Samla stämpel på varje besök.",
      },
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    src: "./skaggvard-styling.webp?v=1",
    alt: "Skäggvård och styling hos Rodeluxe i Kristianstad",
  },
  {
    src: "./herrklippning-fade.webp?v=1",
    alt: "Herrklippning med fade hos Rodeluxe i Kristianstad",
  },
  {
    src: "./nojd-kund.webp?v=1",
    alt: "Nöjd kund efter klippning hos Rodeluxe i Kristianstad",
  },
  {
    src: "https://cdn.bokadirekt.se/ucdn/ac19a524-46c6-4e39-9604-b183c95d1361/",
    alt: "Interiör från Rodeluxe frisörsalong i Kristianstad",
  },
  {
    src: "https://cdn.bokadirekt.se/ucdn/b70921c2-f9d0-4756-a5bf-553d84ccbc94/",
    alt: "Arbetsplats för klippning och styling hos Rodeluxe",
  },
  {
    src: "https://cdn.bokadirekt.se/ucdn/817040af-02e0-47b2-8548-0d7d3ad4f4fd/",
    alt: "Frisörstolar och speglar inne på Rodeluxe i Kristianstad",
  },
  {
    src: "https://cdn.bokadirekt.se/ucdn/ea188114-cfcf-4d0f-a763-b360d073bf32/",
    alt: "Detalj från salongen hos Rodeluxe i Kristianstad",
  },
  {
    src: "https://cdn.bokadirekt.se/ucdn/1fc31640-8104-41d3-951e-d73504445e72/",
    alt: "Klippning och finish hos Rodeluxe i Kristianstad",
  },
  {
    src: "./skaggvard-styling.webp?v=1",
    alt: "Skäggvård och styling hos Rodeluxe i Kristianstad",
  },
  {
    src: "./nojd-kund.webp?v=1",
    alt: "Nöjd kund efter klippning hos Rodeluxe i Kristianstad",
  },
  {
    src: "https://cdn.bokadirekt.se/ucdn/1434b49b-8ee4-491c-9e8e-4d8ac3d221d9/",
    alt: "Salongsmiljö hos Rodeluxe i Kristianstad",
  },
];
