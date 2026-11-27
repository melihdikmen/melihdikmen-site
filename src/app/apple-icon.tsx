import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/* icon.svg ile aynı: koyu zemin, kırmızı üst şerit, beyaz M. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#111827" }}>
        <svg viewBox="0 0 64 64" width="180" height="180">
          <rect width="64" height="10" fill="#ef4444" />
          <path d="M18 50V24l14 17 14-17v26" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      </div>
    ),
    size,
  );
}
