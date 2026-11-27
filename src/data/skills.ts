import type { Localized } from "@/i18n/config";

export const skills: { group: Localized; items: Localized }[] = [
  {
    group: { tr: "AI", en: "AI" },
    items: {
      tr: "LLM API'leri, RAG, embedding, tool calling, agent, MCP, LLM eval, LLM-as-judge, guardrail",
      en: "LLM APIs, RAG, embeddings, tool calling, agents, MCP, LLM evaluation, LLM-as-judge, guardrails",
    },
  },
  {
    group: { tr: "Backend", en: "Backend" },
    items: {
      tr: "Python, FastAPI, .NET Web API, PostgreSQL/pgvector, Supabase",
      en: "Python, FastAPI, .NET Web API, PostgreSQL/pgvector, Supabase",
    },
  },
  {
    group: { tr: "Mobil", en: "Mobile" },
    items: { tr: "React Native, TypeScript, Expo, Swift/Kotlin, Flutter", en: "React Native, TypeScript, Expo, Swift/Kotlin, Flutter" },
  },
  {
    group: { tr: "Teslim", en: "Delivery" },
    items: { tr: "Docker, GitHub Actions CI/CD, Google Cloud Run, Sentry, EAS", en: "Docker, GitHub Actions CI/CD, Google Cloud Run, Sentry, EAS" },
  },
];
