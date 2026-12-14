import type { Lang } from "@/i18n/LanguageContext";

export function industryBrainLink(industry: string): string {
  return `/hjarna?${new URLSearchParams({ industry })}#brain-input`;
}

export function industryBrainPrefill(search: string, lang: Lang): string {
  const industry = new URLSearchParams(search).get("industry")?.trim();
  if (!industry || industry.length > 200) return "";
  return lang === "en"
    ? `We work in ${industry}. `
    : `Vi arbetar inom ${industry}. `;
}