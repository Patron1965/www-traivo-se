import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Lock, ChevronDown } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";

type Level = "business" | "tech";
const LEVEL_STORAGE_KEY = "traivo-answer-level";

const MondayHero = () => {
  const t = useT();
  const [level, setLevel] = useState<Level>("business");
  const [chosen, setChosen] = useState(false);
  const [showLevel, setShowLevel] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LEVEL_STORAGE_KEY);
    if (stored === "tech" || stored === "business") {
      setLevel(stored);
      setChosen(true);
    }
  }, []);

  const chooseLevel = (l: Level) => {
    setLevel(l);
    setChosen(true);
    localStorage.setItem(LEVEL_STORAGE_KEY, l);
  };

  return (
    <section className="relative overflow-hidden bg-noise px-4 sm:px-6 pt-12 pb-12 md:pt-16 md:pb-16">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none bg-[radial-gradient(ellipse_70%_42%_at_50%_42%,hsl(var(--primary)/0.18),transparent_100%)]"
      />
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-slow" />
          <span className="font-medium uppercase tracking-[0.25em] text-foreground/80 text-xs sm:text-sm">
            {t({
              sv: "Plattform för fältservice · Norden",
              en: "Field service platform · Nordics",
            })}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-6 max-w-4xl mx-auto"
        >
          <span className="text-gradient-ice">
            {t({
              sv: "Planera dagen, kör rutten,",
              en: "Plan the day, run the route,",
            })}
          </span>
          <br />
          <span className="text-gradient-ice">
            {t({
              sv: "fakturera samma kväll.",
              en: "invoice the same evening.",
            })}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-foreground/85 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-6"
        >
          {t({
            sv: "Ett system för fältarbetet — schemaläggning, ruttoptimering, mobilapp och kundportal i samma plattform.",
            en: "One system for field work — scheduling, route optimization, mobile app and customer portal in one platform.",
          })}
        </motion.p>

        {/* Primär CTA: Hjärnan */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mx-auto max-w-2xl"
        >
          <Button asChild size="lg" className="group h-14 px-8 text-base font-semibold">
            <Link
              id="ai-chat"
              to="/hjarna#brain-input"
            >
              <span className="relative inline-flex items-center justify-center w-5 h-5">
                <span className="absolute inset-0 rounded-full bg-primary-foreground/30 animate-ping [animation-duration:1.5s] motion-reduce:animate-none" />
                <Brain className="relative w-4 h-4 animate-pulse [animation-duration:3s] motion-reduce:animate-none" strokeWidth={2.5} />
              </span>
              {t({ sv: "Öppna Hjärnan", en: "Open the Brain" })}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2.5} />
            </Link>
          </Button>
          <p className="text-base text-foreground/85 leading-relaxed mt-4 max-w-xl mx-auto">
            {t({
              sv: "Beskriv hur ni jobbar idag. Hjärnan, vår AI-rådgivare, visar hur Traivo kan hjälpa just er.",
              en: "Describe how you work today. The Brain, our AI advisor, shows how Traivo can help your operation.",
            })}
          </p>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
              <Lock className="w-3.5 h-3.5" />
              <span>
                {t({
                  sv: "Inga personuppgifter · Inga säljsamtal · Anonymt",
                  en: "No personal data · No sales calls · Anonymous",
                })}
              </span>
            </div>

          {/* Diskret nivå-väljare */}
          <div className="flex flex-col items-center gap-2 mt-3">
            <Button
              variant="ghost"
              type="button"
              onClick={() => setShowLevel((v) => !v)}
              className="h-auto py-2 gap-1 text-xs text-foreground/75 hover:text-foreground"
              aria-expanded={showLevel}
            >
              <span>
                {chosen
                  ? level === "tech"
                    ? t({ sv: "Svarsnivå: teknisk", en: "Answer level: technical" })
                    : t({ sv: "Svarsnivå: vardagligt språk", en: "Answer level: everyday language" })
                  : t({ sv: "Anpassa svarsnivå", en: "Adjust answer level" })}
              </span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showLevel ? "rotate-180" : ""}`} strokeWidth={2.5} />
            </Button>

            {showLevel && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-xl glass-subtle"
              >
                {([
                  { id: "business", label: t({ sv: "IT bra — AI används", en: "IT solid — AI in use" }) },
                  { id: "tech", label: t({ sv: "Rutinerat IT — på väg med AI", en: "Seasoned IT — getting into AI" }) },
                ] as { id: Level; label: string }[]).map((opt) => {
                  const active = level === opt.id;
                  return (
                    <Button
                      variant="ghost"
                      key={opt.id}
                      type="button"
                      onClick={() => chooseLevel(opt.id)}
                      aria-pressed={active}
                      className={`h-auto px-3 py-1.5 rounded-lg text-xs transition-all ${
                        active
                          ? "bg-primary/15 text-primary border border-primary/30"
                          : "text-muted-foreground border border-transparent hover:text-foreground"
                      }`}
                    >
                      {opt.label}
                    </Button>
                  );
                })}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      <Link
        to="/kontakt"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-[0_4px_20px_hsl(var(--primary)/0.35)] hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.99] transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {t({ sv: "Boka demo", en: "Book demo" })}
        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
      </Link>
    </section>
  );
};

export default MondayHero;
