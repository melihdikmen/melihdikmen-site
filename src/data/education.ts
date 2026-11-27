import type { Localized } from "@/i18n/config";

export const education: { title: Localized; detail: Localized; period: Localized; url?: string }[] = [
  {
    title: { tr: "AI FDE eğitimi", en: "AI FDE program" },
    detail: {
      tr: "The Forward Deployed Engineer & Agentic AI Architect · Udemy (Ed Donner)",
      en: "The Forward Deployed Engineer & Agentic AI Architect · Udemy (Ed Donner)",
    },
    period: { tr: "Kas 2026", en: "Nov 2026" },
    url: "https://www.udemy.com/certificate/UC-9d54e7a8-675c-4cda-819d-1ea974d5542f/",
  },
  {
    title: { tr: "Selçuk Üniversitesi", en: "Selçuk University" },
    detail: { tr: "Bilgisayar Mühendisliği, Lisans · Konya", en: "B.Sc. in Computer Engineering · Konya" },
    period: { tr: "2015 – 2020", en: "2015 – 2020" },
  },
];
