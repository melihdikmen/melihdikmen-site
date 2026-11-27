import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { isLocale, defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export const alt = "Melih Dikmen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Google Fonts'tan TTF çeker; ağ yoksa varsayılan yazı tipine düşer. */
async function loadFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=Inter:wght@800&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return null;
    const res = await fetch(match[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/* globals.css ile aynı renkler */
const BG = "#f9fafb";
const INK = "#111827";
const ACCENT = "#b91c1c";
const BAR = "#ef4444";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const greeting = getDictionary(locale).hero.greeting;
  const name = `${profile.name}.`;
  const location = profile.location[locale];
  const site = profile.siteUrl.replace(/^https?:\/\//, "");

  const tags = "AI Engineer · Forward Deployed Engineer · React Native · RAG · LLM";

  const font = await loadFont([greeting, name, profile.headline, tags, location, site].join(""));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: BG,
          color: INK,
          borderTop: `22px solid ${BAR}`,
          fontFamily: font ? "Inter" : "sans-serif",
          fontWeight: 800,
        }}
      >
        <span style={{ fontSize: 56 }}>{greeting}</span>
        <span style={{ fontSize: 96, lineHeight: 1.15, color: ACCENT, letterSpacing: -3 }}>{name}</span>
        <span style={{ marginTop: 30, fontSize: 38, lineHeight: 1.4 }}>{profile.headline}</span>
        <span style={{ marginTop: 28, fontSize: 25, color: ACCENT }}>{tags}</span>
        <span style={{ marginTop: 22, fontSize: 24, color: "#4b5563" }}>{location}</span>
        <span style={{ marginTop: 10, fontSize: 24, color: "#4b5563" }}>{site}</span>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Inter", data: font, style: "normal", weight: 800 }] : undefined },
  );
}
