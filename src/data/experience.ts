import type { Localized } from "@/i18n/config";

export type Experience = {
  company: string;
  /** YYYY-AA formatında. end boş bırakılırsa "Bugün" yazılır. */
  start: string;
  end?: string;
  summary: Localized;
};

export const experience: Experience[] = [
  {
    company: "Param",
    start: "2023-06",
    end: "2026-10",
    summary: {
      tr: "Senior Mobil Geliştirici, Takım Lideri. Dijital cüzdanı sıfırdan geliştirdim, 5 kişilik mobil ekibe liderlik ettim ve native KYC SDK'sını React Native'e taşıdım.",
      en: "Senior Mobile Developer, Team Lead. Built the digital wallet from scratch, led a 5-person mobile team and brought the native KYC SDK to React Native.",
    },
  },
  {
    company: "Turkcell BiP",
    start: "2022-06",
    end: "2023-06",
    summary: {
      tr: "VoIP ekibinde Jitsi Meet'i entegre edip özelleştirerek milyonlarca kullanıcıya sesli ve görüntülü arama sundum.",
      en: "Integrated and customised Jitsi Meet in the VoIP team to deliver voice and video calling to millions of users.",
    },
  },
  {
    company: "Başarsoft",
    start: "2019-06",
    end: "2022-06",
    summary: {
      tr: "GIS ve harita uygulamaları; .NET Web API, Oracle PL/SQL ve PostgreSQL ile backend.",
      en: "GIS and map apps; backend with .NET Web API, Oracle PL/SQL and PostgreSQL.",
    },
  },
];
