import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Network, Scale, CalendarClock, Smartphone, MessageSquareOff, ArrowRight, Brain } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";

const points = [
  {
    icon: Network,
    title: { sv: "Ett register som speglar verkligheten", en: "A registry that mirrors reality" },
    text: { sv: "Bygg ett levande objektträd – från kedja och fastighet hela vägen ner till enskilda rum, anläggningar eller era egna fordon. Adress och kontaktperson ärvs automatiskt, medan varje objekt behåller sin egen portkod och historik.", en: "Build a living object tree – from chain and property all the way down to individual rooms, installations or your own vehicles. Address and contact are inherited automatically, while each object keeps its own door code and history." },
  },
  {
    icon: Scale,
    title: { sv: "Skiljer alltid på plan och verklighet", en: "Always separates plan from reality" },
    text: { sv: "Stod det 13 enheter i stället för 12, eller hann teamet bara halva jobbet? Traivo håller isär vad som var planerat, vad ni såg på plats, vad som utfördes och vad som ska faktureras – inga gissningar och inga bortglömda extrajobb.", en: "Were there 13 units instead of 12, or did the team only finish half the job? Traivo keeps apart what was planned, what you saw on site, what was done and what should be invoiced – no guessing and no forgotten extra work." },
  },
  {
    icon: CalendarClock,
    title: { sv: "En levande vecka där resorna räknar om sig själva", en: "A living week where travel recalculates itself" },
    text: { sv: "Planering, körtid och vila hänger ihop i en enda veckokalender. Flyttar ni ett stopp räknas resorna mellan hem, kunder och hotell om direkt – men det är alltid en människa som godkänner.", en: "Planning, driving time and rest fit together in one weekly calendar. Move a stop and travel between home, customers and hotel is recalculated instantly – but a person always approves." },
  },
  {
    icon: Smartphone,
    title: { sv: "Gjort för riktiga team – även nere i källargaraget", en: "Made for real teams – even down in the basement garage" },
    text: { sv: "Fungerar lika bra på mobil, surfplatta och dator i bilen. Flera i samma team delar samma rutt utan att tiden dubblas, och ni kan pausa, lägga till extrajobb och jobba vidare helt utan mobiltäckning.", en: "Works just as well on phone, tablet and the laptop in the van. Several people in a team share one route without doubling the time, and you can pause, add extra jobs and keep working with no mobile coverage." },
  },
  {
    icon: MessageSquareOff,
    title: { sv: "Färre samtal till kontoret – för kunden ser själv", en: "Fewer calls to the office – the customer can see for themselves" },
    text: { sv: "I er egen webbaserade kundportal med er logga och era färger ser kunden kommande besök, kvitton och bildbevis. Samtidigt landar ett färdigt fakturaunderlag redo för Fortnox.", en: "In your own web-based customer portal with your logo and colors, the customer sees upcoming visits, receipts and photo proof. Meanwhile a finished invoice basis lands ready for Fortnox." },
  },
];

const UniqueSection = () => {
  const t = useT();
  return (
    <section id="unikt" className="py-20 md:py-24 px-4 sm:px-6 border-t border-border scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-4 block">
            {t({ sv: "Det som skiljer Traivo från vanliga system", en: "What sets Traivo apart from ordinary systems" })}
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-4 text-gradient-ice">
            {t({ sv: "Byggt för verkligheten i fält – inte bara för fina scheman.", en: "Built for reality in the field – not just for pretty schedules." })}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            {t({ sv: "Många system ser bra ut på ritbordet tills verkligheten händer. Här är fem detaljer som gör skillnaden när bilen väl rullar.", en: "Many systems look good on the drawing board until reality happens. Here are five details that make the difference once the van is rolling." })}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-6 gap-4">
          {points.map((p, i) => (
            <motion.div
              key={p.title.sv}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`rounded-xl border border-border bg-card/60 backdrop-blur-sm p-6 md:col-span-2 ${i === 3 ? "md:col-start-2" : ""}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <p.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-display text-sm font-semibold text-primary">0{i + 1}</span>
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{t(p.title)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t(p.text)}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-primary/20 bg-primary/[0.05] p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <p className="font-display text-lg md:text-xl font-semibold text-foreground">
            {t({ sv: "Nyfiken på hur Traivo löser ert krångligaste vardagsproblem?", en: "Curious how Traivo solves your trickiest everyday problem?" })}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button asChild size="lg">
              <Link to="/hjarna#brain-input"><Brain className="w-4 h-4" />{t({ sv: "Utmana Hjärnan anonymt", en: "Challenge the Brain anonymously" })} <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/kontakt">{t({ sv: "Se Traivo i skarpt läge (15 min)", en: "See Traivo live (15 min)" })}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UniqueSection;
