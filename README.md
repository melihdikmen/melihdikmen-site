# melihdikmen.com

Melih Dikmen'in kişisel portfolyo sitesi. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000 → tarayıcı diline göre /tr veya /en
npm run build    # production build
npm run lint
```

## İçeriği güncelleme

Tüm içerik `src/data/` altında, kod değişikliği gerekmez:

| Dosya | İçerik |
|---|---|
| `src/data/profile.ts` | ad, e-posta, başlık, alt metin, konum, fotoğraf, site adresi, CV yolları, sosyal linkler |
| `src/data/aiProjects.ts` | AI projeleri; boş `problem`, `tech`, `link` alanları sitede gösterilmez |
| `src/data/projects.ts` | mobil ve diğer projeler, mağaza ve GitHub linkleri, önceki projeler |
| `src/data/experience.ts` | deneyim (tarihler `YYYY-AA`, `end` boşsa "Bugün") |
| `src/data/skills.ts` | yetenek grupları |
| `src/data/education.ts` | eğitim ve sertifika |

Metin alanları `{ tr: "...", en: "..." }` şeklinde iki dilli. Arayüz metinleri `src/i18n/tr.ts` ve `src/i18n/en.ts` içinde.

### Yapılacaklar
- `projects.ts` içindeki mağaza linklerini ve `aiProjects.ts` içindeki eksik alanları ekle.
- Fotoğrafı `public/` altına koyup `profile.ts` içindeki `photo` alanına yaz.
- `profile.ts` içindeki `siteUrl` değerini gerçek domainle değiştir.
- AI/FDE CV'lerinin kaynağı `scripts/cv/build-cv.mjs`; düzenleyip `node scripts/cv/build-cv.mjs` ile yeniden üret. Mobil CV hazır PDF olarak `public/cv/` altında durur.

## İletişim formu

`/api/contact` rotası [Resend](https://resend.com) ile e-posta gönderir. `.env.example` dosyasını `.env.local` olarak kopyalayıp `RESEND_API_KEY` gir. Anahtar yoksa form, e-posta bağlantısına düşer.

## Deploy (Vercel)

```bash
npx vercel
```

Vercel panelinde `RESEND_API_KEY` ve gerekiyorsa `CONTACT_TO`, `CONTACT_FROM` ortam değişkenlerini ekle. Domain bağladıktan sonra `profile.ts` içindeki `siteUrl` değerini güncelle; sitemap, robots, canonical ve Open Graph adresleri oradan üretilir.

## Yapı

```
src/
  app/[locale]/        layout, page, not-found, opengraph-image
  app/api/contact/     iletişim formu
  app/sitemap.ts       app/robots.ts
  proxy.ts             / → /tr veya /en yönlendirmesi (Accept-Language + cookie)
  components/          Portfolio (tek sayfa), ContactForm, LocaleSwitch
  data/                içerik
  i18n/                sözlükler
```

## Deploy

Proje Vercel'e GitHub üzerinden bağlı: `main` dalına her push otomatik olarak production'a deploy olur.
