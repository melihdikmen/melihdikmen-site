import type { Localized } from "@/i18n/config";

/**
 * Kişisel bilgiler. Siteyi güncellemek için bu dosyayı düzenlemen yeterli.
 */
export const profile = {
  name: "Melih Dikmen",
  email: "melihdikmen06@gmail.com",
  /** Canlı site adresi — Vercel'e deploy ettikten sonra güncelle. */
  siteUrl: "https://melihdikmen.com",
  /** public/cv/ altındaki dosyalar. AI/FDE CV'si aktif dile göre seçilir; mobil CV yalnızca İngilizce. */
  cv: {
    tr: "/cv/Melih-Dikmen-Ozgecmis-AI-FDE.pdf",
    en: "/cv/Melih-Dikmen-CV-AI-FDE.pdf",
    mobile: "/cv/Melih-Dikmen-CV-Mobile.pdf",
  },
  /** Fotoğraf: dosyayı public/ altına koyup yolunu yaz (ör. "/melih.jpg"). Boşsa baş harfler gösterilir. */
  photo: "/melih-dikmen.jpg",
  social: {
    github: "https://github.com/melihdikmen",
    linkedin: "https://www.linkedin.com/in/melih-dikmen-79669a119/",
  },
  /** Başlık iki dilde de aynı. */
  headline: "Software Engineer · AI-Native Development · Forward Deployed Engineer · Mobile",
  summary: {
    tr: "7+ yıl fintech, telekom ve GIS. Param dijital cüzdanını sıfırdan geliştirip mobil ekibe liderlik ettim; şimdi LLM tabanlı ürünleri ölçerek geliştiriyorum.",
    en: "7+ years in fintech, telecom and GIS. I built the Param digital wallet from scratch and led its mobile team; now I build LLM-based products and measure them.",
  } satisfies Localized,
  location: {
    tr: "Ankara · İstanbul'a taşınmaya açık · hibrit, ofis veya uzaktan",
    en: "Ankara · Open to relocating to İstanbul · hybrid, on-site or remote",
  } satisfies Localized,
};
