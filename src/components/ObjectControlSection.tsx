import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FolderTree, ClipboardCheck, Smartphone, CalendarClock, MessageSquareOff, ArrowRight } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    icon: FolderTree,
    title: { sv: "Stenkoll på varje objekt och uppgift", en: "Full control of every object and task" },
    text: {
      sv: "Ett objekt kan vara allt som ska servas, besiktigas, tömmas eller levereras – från en hel fastighet till en enskild komponent. I Traivo hänger objekt, artiklar, instruktioner och historik ihop i en tydlig struktur. Varje uppgift behåller sin identitet hela vägen från avtal och order till utförande och arkiv.",
      en: "An object can be anything that needs to be serviced, inspected, emptied or delivered – from an entire property to a single component. In Traivo, objects, articles, instructions and history fit together in one clear structure. Every task keeps its identity all the way from contract and order to execution and archive.",
    },
  },
  {
    icon: ClipboardCheck,
    title: { sv: "Plan och verklighet hålls alltid isär", en: "Plan and reality are always kept apart" },
    text: {
      sv: "Verkligheten ute på plats ser sällan ut exakt som planen. Därför skiljer Traivo strikt på vad som planerades, vad som observerades på plats, vad som utfördes och vad som ska faktureras. Inga gissningar, inga överskrivna siffror och inga borttappade extraarbeten.",
      en: "Reality on site rarely looks exactly like the plan. That is why Traivo strictly separates what was planned, what was observed on site, what was done and what should be invoiced. No guessing, no overwritten numbers and no lost extra work.",
    },
  },
  {
    icon: Smartphone,
    title: { sv: "Enkelt i fält – utan krångel och övervakning", en: "Simple in the field – no hassle, no surveillance" },
    text: {
      sv: "Teknikern ska göra jobbet, inte administrera en mobilapp. Traivo GO guidar utföraren genom exakt det som krävs på plats – foton, antal och avvikelser – i en sammanhängande tidskedja utan separata tidklockor. När stoppet är klart lämnas stafettpinnen direkt vidare till kontroll och Fortnox.",
      en: "The technician should do the job, not administer a mobile app. Traivo GO guides them through exactly what is needed on site – photos, quantities and deviations – in one continuous timeline with no separate time clocks. When the stop is done, the baton is passed straight on to review and Fortnox.",
    },
  },
];

const extras = [
  {
    icon: CalendarClock,
    title: { sv: "En levande vecka där resorna räknar om sig själva", en: "A living week where travel recalculates itself" },
    text: { sv: "Planering, körtid och vila hänger ihop i en enda veckokalender. Flyttar ni ett stopp räknas resorna mellan hem, kunder och hotell om direkt – men det är alltid en människa som godkänner.", en: "Planning, driving time and rest fit together in one weekly calendar. Move a stop and travel between home, customers and hotel is recalculated instantly – but a person always approves." },
  },
  {
    icon: MessageSquareOff,
    title: { sv: "Färre samtal till kontoret – för kunden ser själv", en: "Fewer calls to the office – the customer can see for themselves" },
    text: { sv: "I er egen webbaserade kundportal med er logga och era färger ser kunden kommande besök, kvitton och bildbevis. Samtidigt landar ett färdigt fakturaunderlag redo för Fortnox.", en: "In your own web-based customer portal with your logo and colors, the customer sees upcoming visits, receipts and photo proof. Meanwhile a finished invoice basis lands ready for Fortnox." },
  },
];

const ObjectControlSection = () => {
  const t = useT();
  return (
    <section id="kontroll" className="py-20 md:py-28 px-4 sm:px-6 border-t border-border scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12 md:mb-16"
        >
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-6 text-gradient-ice leading-tight">
            {t({
              sv: "Ruttoptimering löser inte kaoset i fältservice. Kontroll på objekten gör det.",
              en: "Route optimization doesn't solve the chaos in field service. Control of the objects does.",
            })}
          </h2>
          <p className="max-w-[720px] mx-auto text-muted-foreground text-base md:text-lg leading-relaxed">
            {t({
              sv: "Hela branschen pratar om smartare rutter. Men att köra snabbare till fel jobb – eller sakna rätt material i bilen – sparar varken tid eller pengar. Traivo börjar där verksamheten faktiskt händer: i era objekt, era artiklar och varje enskild uppgift från kundens behov till färdig faktura.",
              en: "The whole industry talks about smarter routes. But driving faster to the wrong job – or lacking the right material in the van – saves neither time nor money. Traivo starts where the work actually happens: in your objects, your articles and every single task from the customer's need to the finished invoice.",
            })}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title.sv}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-border bg-card/60 backdrop-blur-sm p-6 md:p-7"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                <p.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">{t(p.title)}</h3>
              <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">{t(p.text)}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
          {extras.map((p, i) => (
            <motion.div
              key={p.title.sv}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-border bg-card/60 backdrop-blur-sm p-6 md:p-7 flex gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <p.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{t(p.title)}</h3>
                <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">{t(p.text)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-10 rounded-xl border border-primary/20 border-l-4 border-l-primary bg-primary/[0.05] p-6 md:p-8"
        >
          <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-2">
            {t({ sv: "Och ruttoptimeringen?", en: "And route optimization?" })}
          </h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
            {t({
              sv: "Den finns förstås där – som pricken över i:et på slutet av linan. När ni vet exakt vad som ska göras, var det ska göras och vad som krävs på plats, då skapar automatisk rutt- och resplanering verklig lönsamhet.",
              en: "It's there, of course – as the finishing touch at the end of the line. Once you know exactly what needs to be done, where, and what is required on site, automatic route and travel planning creates real profitability.",
            })}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 md:mt-16 text-center"
        >
          <p className="font-display text-xl md:text-2xl font-semibold text-foreground mb-3">
            {t({
              sv: "Traivo – från kundens behov till företagets resultat.",
              en: "Traivo – from the customer's need to the company's result.",
            })}
          </p>
          <p className="text-muted-foreground text-base md:text-lg mb-8">
            {t({
              sv: "Vill du se hur Traivo fungerar på era egna objekt och arbetsflöden?",
              en: "Want to see how Traivo works on your own objects and workflows?",
            })}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/kontakt">
                {t({ sv: "Boka en genomgång", en: "Book a walkthrough" })} <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/kontakt">{t({ sv: "Kontakta oss", en: "Contact us" })}</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ObjectControlSection;
