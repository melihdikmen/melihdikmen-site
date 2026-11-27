// AI/FDE CV'lerini (TR + EN) üretir: node scripts/cv/build-cv.mjs
// Chrome yolu farklıysa CHROME ortam değişkenini ver. Mobil CV hazır PDF olarak durur.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "../..");
const CHROME =
  process.env.CHROME ??
  (process.platform === "win32"
    ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
    : "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");

const contact = [
  "melihdikmen06@gmail.com · +90 545 563 92 58",
  "linkedin.com/in/melih-dikmen-79669a119 · github.com/melihdikmen · melihdikmen.com",
];
const a = (url, text = url.replace(/^https:\/\//, "")) => `<a href="${url}">${text}</a>`;
const cert = "https://www.udemy.com/certificate/UC-9d54e7a8-675c-4cda-819d-1ea974d5542f/";
const foremanLinks = (demo) =>
  `${a("https://foremanai-998448097011.europe-west1.run.app", demo)} · ${a("https://github.com/melihdikmen/ForemanAI")}`;

const cvs = {
  "Melih-Dikmen-Ozgecmis-AI-FDE": {
    lang: "tr",
    role: "Yazılım Mühendisi · AI-Native Geliştirme · Forward Deployed Engineer · Mobil",
    place: "Ankara · İstanbul'a taşınmaya açık · Hibrit, ofis veya uzaktan",
    h: ["Özet", "Teknik yetkinlikler", "İş deneyimi", "Yapay zeka projeleri", "Diğer ürünler", "Eğitim ve sertifika", "Diller"],
    summary:
      "Fintech, telekom ve coğrafi bilgi sistemleri alanlarında 7 yılı aşkın süredir canlıda çalışan ürünler geliştiren yazılım mühendisiyim. Lisanslı e-para kuruluşu Param'ın dijital cüzdanını sıfırdan geliştirdim ve mobil ekibine liderlik ettim; iş birimleriyle doğrudan çalışarak KYC ve ödeme akışlarını canlıya aldım. Kendi ürünlerimde müşteriyle birlikte gereksinim çıkarıp LLM tabanlı belge işleme hattı kurdum. LLM sistemlerini ölçerek geliştiriyorum: etiketli test setleri, baseline, hata maliyeti, model ve agent/workflow karşılaştırması. Kasım 2026'da AI FDE (Forward Deployed Engineer &amp; Agentic AI Architect) eğitimini tamamladım.",
    skills: [
      ["Yapay zeka", "LLM API'leri (Claude, Gemini/Vertex AI, OpenAI), prompt ve context engineering, yapılandırılmış çıktı, tool/function calling, AI agent'lar, LangChain, LangGraph, RAG, embedding, MCP, LLM eval (etiketli test seti, baseline, LLM-as-judge, hata maliyeti), guardrail, belgeden veri çıkarma, Claude Code"],
      ["Backend ve veri", "Python, FastAPI, Pydantic, pytest, Node.js, .NET Web API, REST API, SQL, PostgreSQL/pgvector, Supabase (Edge Functions), Oracle PL/SQL, Firebase"],
      ["Mobil ve web", "React Native, TypeScript, React, Expo, Redux Toolkit, Swift/Kotlin native modüller, NFC, WebRTC, Flutter/Dart"],
      ["Teslim ve kalite", "Docker, GitHub Actions (CI/CD), Google Cloud Run, Git, EAS, CodePush, Sentry, Jest, kademeli yayın ve feature flag"],
    ],
    jobs: [
      ["Kıdemli Mobil Geliştirici / Takım Lideri · Param (TÜRK Elektronik Para A.Ş.)", "Haz 2023 – Eki 2026", "Uzaktan · Lisanslı e-para ve ödeme kuruluşu", [
        "Kart, para transferi, fatura ödeme ve kampanya modüllerinden oluşan dijital cüzdanı React Native ve TypeScript ile sıfırdan geliştirdim; mimariden mağaza yayınına kadar sorumluluğu üstlendim.",
        "İş birimleriyle gereksinimleri netleştirip KYC ve ödeme akışlarını canlıya aldım; talep ile asıl ihtiyacı ayırarak kademeli yayın ve feature flag ile riski sınırladım.",
        "Belge tarama, NFC ile kimlik çipi okuma ve canlılık testi sunan native KYC SDK'sını Swift/Kotlin köprüleriyle React Native'e taşıyan paketi geliştirip npm'de yayınladım; iş ortağı uygulamalarında kullanılıyor.",
        "5 kişilik mobil ekibi yönettim: kod standartları, kod inceleme, sprint planlama ve sürüm süreci.",
        "CodePush, Sentry ve Smartlook altyapısını kurdum; kritik düzeltmeleri mağaza onayı beklemeden kullanıcıya ulaştırdım.",
        "Yapay zeka destekli kodlama araçlarını ekibin günlük iş akışına kazandırdım (prototipleme, test yazımı, refactoring).",
      ]],
      ["Mobil Uygulama Geliştirici · Turkcell BiP", "Haz 2022 – Haz 2023", "Uzaktan", [
        "Jitsi Meet'i entegre edip özelleştirerek milyonlarca kullanıcıya sesli ve görüntülü arama sundum; VoIP ekibinde WebRTC tabanlı özellikler geliştirdim.",
      ]],
      ["Mobil Geliştirici · Başarsoft", "Haz 2019 – Haz 2022", "Ankara", [
        "Saka Su ve Erikli için harita tabanlı dağıtım ve kurye uygulamaları (Flutter, native Android, React Native) geliştirdim; canlı sipariş haritası ve rota çizimi.",
        ".NET Web API servisleri yazdım; Oracle PL/SQL ve PostgreSQL veritabanlarıyla çalıştım.",
        "Orman yangını karar destek uygulaması geliştirdim; 10 ülkede kullanılan GfK anket uygulamasının bakımını üstlendim.",
      ]],
    ],
    ai: [
      ["ForemanAI", "tamamlandı, v1 canlı; Python, FastAPI, PostgreSQL/pgvector, OpenRouter (Claude Haiku), Langfuse, React, Docker, GitHub Actions", `Fabrika bakım ekipleri için asistan: teknisyen arızayı Türkçe yazar; kılavuz ve arıza geçmişinden kaynak göstererek cevap verir, iş emri taslağı hazırlar, ustabaşı onaylamadan kaydedilmez. Dev doğruluk: baseline %63 → RAG %77 → agent %93 → %100 (38/38); held-out %80. Agentic RAG zor sorularda %80 → %100 (+%58 maliyet); recall@5 0.95; p50 3.8 sn; ~$0.0012/soru. Salt okunur veritabanı rolü (testle kanıtlı), CI'da eval eşiği, LLM-as-judge (ölçerde 3 hata buldu), MCP sunucusu, Cloud Run + Neon + Workload Identity Federation, 60 test. ${foremanLinks("canlı demo")}`],
      ["Job Fit Assistant", "kurs projesi; Python, Gemini, Pydantic, LangChain, pytest", `Bir iş ilanının CV'ye uygunluğuna karar veren (başvur / hazırlan / geç) LLM sistemi. Etiketli test seti, baseline ve maliyet ağırlıklı hata ile 5 model yapılandırmasını karşılaştırdım (reasoning doğruluğu %52 → %71). Agent, workflow'dan %18 pahalı ve kazançsızdı; workflow'u seçtim. ${a("https://github.com/melihdikmen/job-fit-assistant")}`],
      ["AcenteDefteri", "React, TypeScript, Supabase Edge Functions, LLM", `Küçük sigorta acenteleri için abonelikli SaaS; gereksinimleri bir acenteyle gerçek iş akışı üzerinden çıkardım, poliçe PDF'lerinden müşteri bilgisi ve yenileme tarihini LLM ile çıkaran hattı kurdum. Ödeme yapan müşterileri var. ${a("https://acentedefteri.com")}`],
      ["Agent Office", "açık kaynak; Electron, TypeScript, Claude Code, MCP", `Claude Code agent'larını ekip gibi yöneten masaüstü uygulaması; görev ancak tip kontrolü, derleme ve testlerden geçince tamamlanıyor. ${a("https://github.com/melihdikmen/agent-office")}`],
      ["claude-skills", "açık kaynak", `fde-project-plan: yeni bir AI projesini FDE gibi başlatan, 16 başlıklı plan yazan Claude skill'i. ${a("https://github.com/melihdikmen/claude-skills")}`],
    ],
    other: [
      ["Vouch: Turnover Proof", "React Native, Expo, Supabase, RevenueCat", `Kısa dönem kiralık ev sahipleri için çevrimdışı çalışan temizlik ve devir takip uygulaması. ${a("https://vouchapp.melihdikmen.com")}`],
      ["StreetShelf", "React Native, Expo Router, Supabase, PostgreSQL, pgTAP", `Mahalle ölçeğinde eşya paylaşım ağı; veritabanı mantığı pgTAP testleriyle. ${a("https://streetshelf.app")} · ${a("https://github.com/melihdikmen/streetshelf")}`],
    ],
    education: [
      "Bilgisayar Mühendisliği (Lisans) · Selçuk Üniversitesi · Konya · 2015 – 2020",
      `AI FDE: The Forward Deployed Engineer &amp; Agentic AI Architect · Udemy (Ed Donner) · Kasım 2026 · ${a(cert, "sertifika")}`,
    ],
    languages: "Türkçe (ana dil) · İngilizce (profesyonel çalışma düzeyi: yazışma ve teknik doküman)",
  },
  "Melih-Dikmen-CV-AI-FDE": {
    lang: "en",
    role: "Software Engineer · AI-Native Development · Forward Deployed Engineer · Mobile",
    place: "Ankara, Türkiye · Open to relocating to İstanbul · Hybrid, on-site or remote",
    h: ["Summary", "Skills", "Experience", "AI projects", "Other products", "Education &amp; certification", "Languages"],
    summary:
      "Software engineer with 7+ years taking products from requirements to production in fintech, telecom and GIS. Built the digital wallet of licensed e-money institution Param from scratch and led its mobile team, working directly with business teams to ship KYC and payment flows. Works close to users: gathered requirements for an insurance SaaS with a real agency and shipped an LLM pipeline that extracts data from policy PDFs. Builds LLM systems by measuring them: labeled test sets, baselines, cost-weighted errors, model selection and agent vs. workflow comparisons. Completed the AI FDE (Forward Deployed Engineer &amp; Agentic AI Architect) program in November 2026.",
    skills: [
      ["AI", "LLM APIs (Claude, Gemini/Vertex AI, OpenAI), prompt and context engineering, structured outputs, tool/function calling, AI agents, LangChain, LangGraph, RAG, embeddings, MCP, LLM evaluation (labeled test sets, baselines, LLM-as-judge, cost-weighted metrics), guardrails, document data extraction, Claude Code"],
      ["Backend &amp; data", "Python, FastAPI, Pydantic, pytest, Node.js, .NET Web API, REST APIs, SQL, PostgreSQL/pgvector, Supabase (Edge Functions), Oracle PL/SQL, Firebase"],
      ["Mobile &amp; web", "React Native, TypeScript, React, Expo, Redux Toolkit, native modules (Swift/Kotlin), NFC, WebRTC, Flutter/Dart"],
      ["Delivery &amp; quality", "Docker, GitHub Actions (CI/CD), Google Cloud Run, Git, EAS, CodePush, Sentry, Jest, staged rollouts and feature flags"],
    ],
    jobs: [
      ["Senior Mobile Developer / Team Lead · Param (TÜRK Elektronik Para A.Ş.)", "Jun 2023 – Oct 2026", "Remote · Licensed e-money and payments institution", [
        "Built the digital wallet (cards, transfers, bill payments, campaigns) from scratch with React Native and TypeScript; owned architecture through App Store and Google Play releases.",
        "Worked with business teams to clarify requirements and ship KYC and payment flows; separated the request from the real need and limited risk with staged rollouts and feature flags.",
        "Built and published on npm a package wrapping a native KYC SDK (document capture, NFC ID-chip reading, liveness) via Swift/Kotlin bridges; adopted by partner apps.",
        "Led a 5-person mobile team: code standards, code reviews, sprint planning and release workflow.",
        "Set up CodePush, Sentry and Smartlook; shipped critical fixes without waiting for store review.",
        "Introduced AI-assisted development into the team workflow (prototyping, test generation, refactoring).",
      ]],
      ["Mobile Application Developer · Turkcell BiP", "Jun 2022 – Jun 2023", "Remote", [
        "Integrated and customized Jitsi Meet to deliver voice and video calling to millions of users; built WebRTC-based features in the VoIP team.",
      ]],
      ["Mobile Developer · Başarsoft", "Jun 2019 – Jun 2022", "Ankara", [
        "Built map-based distribution and courier apps for Saka Su and Erikli (Flutter, native Android, React Native) with live order maps and route drawing.",
        "Wrote .NET Web API services; worked with Oracle PL/SQL and PostgreSQL.",
        "Developed a forest-fire decision support app; maintained a GfK survey app used in 10 countries.",
      ]],
    ],
    ai: [
      ["ForemanAI", "completed, v1 live; Python, FastAPI, PostgreSQL/pgvector, OpenRouter (Claude Haiku), Langfuse, React, Docker, GitHub Actions", `Assistant for factory maintenance teams: the technician describes a fault in Turkish; it answers citing manuals and fault history and drafts a work order that is not saved without foreman approval. Dev accuracy: baseline 63% → RAG 77% → agent 93% → 100% (38/38); held-out 80%. Agentic RAG on hard questions 80% → 100% (+58% cost); recall@5 0.95; p50 3.8 s; ~$0.0012/question. Read-only database role (proven by tests), eval threshold in CI, LLM-as-judge (found 3 bugs in the evaluator), MCP server, Cloud Run + Neon + Workload Identity Federation, 60 tests. ${foremanLinks("live demo")}`],
      ["Job Fit Assistant", "course project; Python, Gemini, Pydantic, LangChain, pytest", `LLM system that decides whether a job posting fits a CV (apply / prepare / skip). Compared 5 model configurations using a labeled test set, a baseline and cost-weighted errors (reasoning accuracy 52% → 71%). The agent cost 18% more than the workflow with no gain, so I kept the workflow. ${a("https://github.com/melihdikmen/job-fit-assistant")}`],
      ["AcenteDefteri", "React, TypeScript, Supabase Edge Functions, LLM", `Subscription SaaS for small insurance agencies; requirements gathered with a real agency; LLM pipeline extracting customer details and renewal dates from policy PDFs. Has paying customers. ${a("https://acentedefteri.com")}`],
      ["Agent Office", "open source; Electron, TypeScript, Claude Code, MCP", `Desktop app orchestrating a team of Claude Code agents; a task closes only after typecheck, build and tests pass. ${a("https://github.com/melihdikmen/agent-office")}`],
      ["claude-skills", "open source", `fde-project-plan: a Claude skill that starts a new AI project the way an FDE would and writes a 16-section plan. ${a("https://github.com/melihdikmen/claude-skills")}`],
    ],
    other: [
      ["Vouch: Turnover Proof", "React Native, Expo, Supabase, RevenueCat", `Offline-first cleaning and turnover tracker for short-term-rental hosts. ${a("https://vouchapp.melihdikmen.com")}`],
      ["StreetShelf", "React Native, Expo Router, Supabase, PostgreSQL, pgTAP", `Hyper-local sharing network; database logic covered by pgTAP tests. ${a("https://streetshelf.app")} · ${a("https://github.com/melihdikmen/streetshelf")}`],
    ],
    education: [
      "B.Sc. Computer Engineering · Selçuk University · Konya · 2015 – 2020",
      `AI FDE: The Forward Deployed Engineer &amp; Agentic AI Architect · Udemy (Ed Donner) · Nov 2026 · ${a(cert, "certificate")}`,
    ],
    languages: "Turkish (native) · English (professional working proficiency)",
  },
};

const css = `
@page { size: A4; margin: 13mm 14mm; }
body { margin: 0; font: 9.6pt/1.38 Arimo, Arial, sans-serif; color: #1c1c1c; }
a { color: #1f4e79; text-decoration: none; }
h1 { margin: 0; font-size: 22pt; line-height: 1.15; }
.role { margin: 3px 0 4px; font-size: 11.5pt; font-weight: 700; color: #1f4e79; }
.contact { font-size: 8.8pt; color: #444; }
h2 { margin: 10px 0 5px; padding-bottom: 2px; border-bottom: 1.5px solid #1f4e79; font-size: 10.5pt; color: #1f4e79; text-transform: uppercase; letter-spacing: .03em; break-after: avoid; }
p { margin: 0 0 3px; }
.job { display: flex; justify-content: space-between; gap: 12px; margin-top: 5px; font-weight: 700; break-after: avoid; }
.job span:last-child { white-space: nowrap; }
.where { font-style: italic; font-size: 8.8pt; color: #555; break-after: avoid; }
ul { margin: 2px 0; padding-left: 15px; }
li { margin: 1.5px 0; break-inside: avoid; }
`;

const projects = (items) =>
  `<ul>${items.map(([n, tech, text]) => `<li><b>${n}</b> (${tech}) — ${text}</li>`).join("")}</ul>`;

const dir = mkdtempSync(join(tmpdir(), "cv-"));
for (const [file, c] of Object.entries(cvs)) {
  const [sum, skl, exp, ai, other, edu, lang] = c.h;
  const html = `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>Melih Dikmen — CV</title><style>${css}</style></head><body>
<h1>Melih Dikmen</h1><div class="role">${c.role}</div><div class="contact">${[c.place, ...contact].join("<br>")}</div>
<h2>${sum}</h2><p>${c.summary}</p>
<h2>${skl}</h2>${c.skills.map(([k, v]) => `<p><b>${k}:</b> ${v}</p>`).join("")}
<h2>${exp}</h2>${c.jobs.map(([title, period, where, items]) => `<div class="job"><span>${title}</span><span>${period}</span></div><div class="where">${where}</div><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`).join("")}
<h2>${ai}</h2>${projects(c.ai)}
<h2>${other}</h2>${projects(c.other)}
<h2>${edu}</h2>${c.education.map((e) => `<p>${e}</p>`).join("")}
<h2>${lang}</h2><p>${c.languages}</p>
</body></html>`;
  const src = join(dir, `${file}.html`);
  writeFileSync(src, html);
  const out = join(root, "public/cv", `${file}.pdf`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${out}`, pathToFileURL(src).href], { stdio: "ignore" });
  console.log("✓", out);
}
