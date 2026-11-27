import type { Localized } from "@/i18n/config";

/**
 * AI projeleri. Boş bırakılan isteğe bağlı alanların satırı sitede gösterilmez.
 */
export type AiProject = {
  slug: string;
  name: string;
  /** Kart başlığının rengi. */
  tone: "red" | "purple" | "amber" | "slate";
  status: Localized;
  intro: Localized;
  result?: Localized;
  /** Karttaki grafik. `note` grafiğin altında ayrıca gösterilir. */
  chart?: { title: Localized; bars: { label: string; value: number; detail?: string }[]; note: { label: Localized; value: number } };
  headline?: { value: Localized; caption: Localized };
  problem?: Localized;
  work: Localized[];
  measurement?: Localized;
  highlights?: Localized[];
  tech?: string[];
  links: { kind: "demo" | "site" | "github"; url: string }[];
};

export const aiProjects: AiProject[] = [
  {
    slug: "foreman-ai",
    name: "ForemanAI",
    tone: "red",
    status: { tr: "✅ Tamamlandı (v1, canlı)", en: "✅ Completed (v1, live)" },
    intro: { tr: "Fabrika bakım ekipleri için asistan.", en: "An assistant for factory maintenance teams." },
    result: {
      tr: "Dev doğruluk baseline'daki %63'ten %100'e (38/38) çıktı; held-out sonucu %80.",
      en: "Dev accuracy rose from 63% at baseline to 100% (38/38); the held-out result is 80%.",
    },
    chart: {
      title: { tr: "Dev doğruluk", en: "Dev accuracy" },
      bars: [
        { label: "Baseline", value: 63 },
        { label: "RAG", value: 77 },
        { label: "Agent", value: 93 },
        { label: "Agent", value: 100, detail: "38/38" },
      ],
      note: { label: { tr: "Held-out doğruluk", en: "Held-out accuracy" }, value: 80 },
    },
    problem: { tr: "Fabrika bakım ekiplerinde arıza teşhisi.", en: "Fault diagnosis for factory maintenance teams." },
    work: [
      { tr: "Teknisyen arızayı Türkçe yazar.", en: "The technician describes the fault in Turkish." },
      {
        tr: "Asistan, kılavuz ve arıza geçmişinden kaynak göstererek cevap verir.",
        en: "The assistant answers from the manuals and fault history, citing its sources.",
      },
      {
        tr: "İş emri taslağı hazırlar; ustabaşı onaylamadan kaydedilmez.",
        en: "It drafts a work order, which is not saved until the foreman approves it.",
      },
    ],
    measurement: {
      tr: "Dev doğruluk: baseline %63 → RAG %77 → agent %93 → %100 (38/38). Held-out: %80. Agentic RAG zor sorularda %80 → %100 (+%58 maliyet). recall@5: 0.95. p50: 3.8 sn. Soru başına yaklaşık $0.0012.",
      en: "Dev accuracy: baseline 63% → RAG 77% → agent 93% → 100% (38/38). Held-out: 80%. On hard questions agentic RAG went from 80% to 100% (+58% cost). recall@5: 0.95. p50: 3.8 s. About $0.0012 per question.",
    },
    highlights: [
      { tr: "Salt okunur veritabanı rolü (testle kanıtlı)", en: "Read-only database role (proven by tests)" },
      { tr: "CI'da eval eşiği", en: "Eval threshold in CI" },
      { tr: "LLM-as-judge (ölçerde 3 hata buldu)", en: "LLM-as-judge (found 3 bugs in the evaluator)" },
      { tr: "MCP sunucusu", en: "MCP server" },
      { tr: "Cloud Run + Neon + Workload Identity Federation", en: "Cloud Run + Neon + Workload Identity Federation" },
      { tr: "60 test", en: "60 tests" },
    ],
    tech: ["Python", "FastAPI", "PostgreSQL/pgvector", "OpenRouter (Claude Haiku)", "Langfuse", "React", "Docker", "GitHub Actions"],
    links: [
      { kind: "demo", url: "https://foremanai-998448097011.europe-west1.run.app" },
      { kind: "github", url: "https://github.com/melihdikmen/ForemanAI" },
    ],
  },
  {
    slug: "job-fit-assistant",
    name: "Job Fit Assistant",
    tone: "purple",
    status: { tr: "✅ Tamamlandı (kurs projesi)", en: "✅ Completed (course project)" },
    intro: {
      tr: "İlan/CV uygunluk kararı: başvur, hazırlan ya da geç.",
      en: "Job posting and CV fit decision: apply, prepare or skip.",
    },
    headline: {
      value: { tr: "%52 → %71", en: "52% → 71%" },
      caption: { tr: "Reasoning doğruluğu", en: "Reasoning accuracy" },
    },
    problem: {
      tr: "Bir iş ilanı ile CV'nin uygun olup olmadığına karar vermek.",
      en: "Deciding whether a job posting and a CV are a fit.",
    },
    work: [
      { tr: "Etiketli test seti ve baseline", en: "Labelled test set and baseline" },
      { tr: "Maliyet ağırlıklı hata ölçümü", en: "Cost-weighted error metric" },
      { tr: "5 model yapılandırması", en: "5 model configurations" },
    ],
    measurement: {
      tr: "Reasoning doğruluğu %52 → %71. Agent, workflow'dan %18 pahalıydı ve kazanç sağlamadı; workflow seçildi.",
      en: "Reasoning accuracy went from 52% to 71%. The agent cost 18% more than the workflow with no gain, so the workflow was chosen.",
    },
    tech: ["Python", "Gemini", "Pydantic", "LangChain", "pytest"],
    links: [{ kind: "github", url: "https://github.com/melihdikmen/job-fit-assistant" }],
  },
  {
    // Kaynak kod private: GitHub linki ekleme.
    slug: "acentedefteri",
    name: "AcenteDefteri",
    tone: "amber",
    status: { tr: "🟢 Canlı, ödeme yapan müşteriler", en: "🟢 Live, with paying customers" },
    intro: {
      tr: "Küçük sigorta acenteleri için poliçe yenileme takibi.",
      en: "Policy renewal tracking for small insurance agencies.",
    },
    problem: { tr: "Küçük sigorta acentelerinde poliçe yenileme takibi.", en: "Tracking policy renewals at small insurance agencies." },
    work: [{ tr: "LLM ile poliçe PDF'inden veri çıkarma", en: "Extracting data from policy PDFs with an LLM" }],
    tech: ["React", "TypeScript", "Supabase Edge Functions"],
    links: [{ kind: "site", url: "https://acentedefteri.com" }],
  },
  {
    slug: "agent-office",
    name: "Agent Office",
    tone: "slate",
    status: { tr: "🔓 Açık kaynak", en: "🔓 Open source" },
    intro: {
      tr: "Claude Code agent'larını ekip gibi yöneten masaüstü uygulaması.",
      en: "A desktop app that runs Claude Code agents as a team.",
    },
    work: [
      {
        tr: "Görev ancak tip kontrolü, derleme ve testlerden geçince kapanıyor.",
        en: "A task closes only after type check, build and tests pass.",
      },
    ],
    tech: ["Electron", "TypeScript", "MCP"],
    links: [{ kind: "github", url: "https://github.com/melihdikmen/agent-office" }],
  },
  {
    slug: "claude-skills",
    name: "claude-skills",
    tone: "slate",
    status: { tr: "🔓 Açık kaynak", en: "🔓 Open source" },
    intro: { tr: "Claude skill'leri.", en: "Claude skills." },
    work: [
      {
        tr: "fde-project-plan: yeni bir AI projesini FDE gibi başlatan, 16 başlıklı plan yazan Claude skill'i.",
        en: "fde-project-plan: a Claude skill that starts a new AI project the way an FDE would and writes a 16-section plan.",
      },
    ],
    links: [{ kind: "github", url: "https://github.com/melihdikmen/claude-skills" }],
  },
];
