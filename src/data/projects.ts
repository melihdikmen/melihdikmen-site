import type { Localized } from "@/i18n/config";

export type ProjectStatus = "live" | "beta" | "wip";

export type Project = {
  slug: string;
  name: string;
  status?: ProjectStatus;
  description: Localized;
  tech: string[];
  /** İkon rengi. */
  accent: string;
  links: {
    appStore?: string;
    playStore?: string;
    github?: string;
    web?: string;
  };
};

/** Mobile Products bölümü. */
export const mobileProducts: Project[] = [
  {
    slug: "streetshelf",
    name: "StreetShelf",
    status: "live",
    description: { tr: "Mahalle ölçeğinde eşya paylaşım ağı", en: "Neighbourhood-scale item sharing network" },
    tech: ["React Native", "Expo Router", "Supabase", "pgTAP"],
    accent: "#374151",
    links: { web: "https://streetshelf.app", github: "https://github.com/melihdikmen/streetshelf" },
  },
  {
    slug: "vouch",
    name: "Vouch: Turnover Proof",
    description: { tr: "Kısa dönem kiralık ev sahipleri için çevrimdışı temizlik ve devir takibi", en: "Offline cleaning and turnover tracking for short-term rental hosts" },
    tech: ["React Native", "Expo", "RevenueCat"],
    accent: "#1b2436",
    links: { web: "https://vouchapp.melihdikmen.com" },
  },
];

/** Mobile Products altındaki diğer projeler. */
export const otherProjects: Project[] = [
  {
    slug: "param",
    name: "Param",
    description: { tr: "Dijital cüzdan", en: "Digital wallet" },
    tech: ["React Native", "TypeScript"],
    accent: "#c2410c",
    links: {
      // TODO: Param uygulamasının App Store ve Google Play adreslerini ekle.
    },
  },
  {
    slug: "bip",
    name: "Turkcell BiP",
    description: { tr: "Mesajlaşma ve görüntülü arama", en: "Messaging and video calls" },
    tech: ["React Native", "WebRTC"],
    accent: "#1d4ed8",
    links: {
      // TODO: BiP mağaza adreslerini ekle.
    },
  },
  {
    slug: "bardak-bardak",
    name: "Bardak Bardak",
    status: "wip",
    description: { tr: "Çay sıralama bulmacası", en: "Tea-sorting puzzle" },
    tech: ["Flutter"],
    accent: "#b91c1c",
    links: {},
  },
  {
    slug: "restosync",
    name: "RestoSync",
    status: "wip",
    description: { tr: "Restoran POS ve mutfak ekranı", en: "Restaurant POS and kitchen display" },
    tech: ["Next.js"],
    accent: "#7c3aed",
    links: {},
  },
];

export type PastProject = {
  year: string;
  name: string;
  platform: string;
  description: Localized;
};

/** Başarsoft dönemi ve öğrencilik projeleri; kompakt liste olarak gösterilir. */
export const pastProjects: PastProject[] = [
  {
    year: "2021",
    name: "Orman Yangını Karar Destek Sistemi",
    platform: "React Native · GIS",
    description: {
      tr: "Aktif ve sönmüş yangınları haritada gösteren, girilen parametrelere göre yangının yayılımını tahmin eden, söndürme ekiplerinin konumlarını, alan ve mesafe ölçümünü sunan uygulama.",
      en: "Shows active and extinguished fires on the map, estimates fire spread from entered parameters, and displays firefighting units' positions with area and distance measurement.",
    },
  },
  {
    year: "2021",
    name: "Saka Su Teslimatçı",
    platform: "Flutter",
    description: {
      tr: "Saka Su bayilerinin sipariş dağıtım uygulaması. Siparişler harita ve listede zamana göre sıralanır, arka planda her dakika yenilenir; yeni, değişen ve iptal edilen siparişler bildirimle gelir, teslimat rotası haritada çizilir.",
      en: "Order distribution app for Saka Su dealers. Orders are listed and mapped by time, refreshed in the background every minute; new, changed and cancelled orders arrive as notifications, and the delivery route is drawn on the map.",
    },
  },
  {
    year: "2020",
    name: "Saka Su Dağıtım",
    platform: "Android",
    description: {
      tr: "Aynı dağıtım akışının native Android sürümü: sipariş listesi ve haritası, bildirimler, teslimat rotası ve teslim edilen siparişler için ayrı ekran.",
      en: "The native Android version of the same distribution flow: order list and map, notifications, delivery route, and a separate screen for delivered orders.",
    },
  },
  {
    year: "2020",
    name: "Erikli Dağıtım",
    platform: "Android",
    description: {
      tr: "Erikli su bayilerinin kullandığı sipariş uygulaması. Gelen siparişler haritada ve listede sıralanır, seçilen sipariş için rota çizilir, sipariş içeriği güncellenip iptal edilebilir.",
      en: "Order app used by Erikli water dealers. Incoming orders are sorted on the map and in a list, a route is drawn for the chosen order, and order contents can be updated or cancelled.",
    },
  },
  {
    year: "2020",
    name: "GFK Anket",
    platform: "Android",
    description: {
      tr: "GFK'nın 10 ülkede aktif kullanılan anket uygulamasının geliştirme ve hata düzeltme çalışmaları.",
      en: "Development and bug fixing on GFK's survey app, actively used in 10 countries.",
    },
  },
  {
    year: "2019",
    name: "Başar Filo",
    platform: "React Native",
    description: {
      tr: "Şirket araçlarının yönetimi için mobil uygulama. Araçlar için rezervasyon yapılır, yönetici bildirimle onaylar, onay kullanıcıya bildirim olarak döner; araç bilgileri yöneticiden düzenlenir.",
      en: "Fleet management app for company cars. Users book a car, the manager approves from a notification, and the confirmation returns to the user as a notification; car details are edited by the manager.",
    },
  },
  {
    year: "2018",
    name: "Splitpay",
    platform: "React Native",
    description: {
      tr: "Ortak harcamaları eşit ya da belirlenen katsayılara göre paylaştıran grup uygulaması; grup üyeleri anlık mesajlaşabilir.",
      en: "A group app that splits shared expenses equally or by set coefficients, with instant chat between group members.",
    },
  },
];
