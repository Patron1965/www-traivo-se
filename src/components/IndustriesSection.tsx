import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Trash2, Building2, Flame, Wrench, Store, Bug, DoorOpen, Landmark, ArrowRight, Brain } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { industryBrainLink } from "@/lib/industry-brain";

type L = { sv: string; en: string };
type Item = { icon: typeof Trash2; title: L; desc: L; challenge: L; how: L; result: L };

const items: Item[] = [
  {
    icon: Building2,
    title: { sv: "Fastighetsskötsel & utemiljö", en: "Property maintenance & grounds" },
    desc: { sv: "Samla ronder, snöröjning och akuta felanmälningar i samma flöde – med bildbevis direkt i kundportalen.", en: "Bring rounds, snow clearing and urgent fault reports into one flow – with photo proof straight in the customer portal." },
    challenge: { sv: "Löpande ronder blandas med akuta utryckningar och samtal från kunder som undrar om jobbet är gjort.", en: "Scheduled rounds get mixed with urgent call-outs and calls from customers wondering whether the job is done." },
    how: { sv: "Era team ser exakt vad som ska göras på varje fastighet, rapporterar tid, material och foto på plats – även utan täckning.", en: "Your teams see exactly what to do at each property and report time, materials and photos on site – even without coverage." },
    result: { sv: "Kunden ser utfört arbete och bildbevis direkt i sin egen kundportal, samtidigt som fakturaunderlaget är klart samma kväll.", en: "The customer sees completed work and photo proof in their own portal, while the invoice basis is ready the same evening." },
  },
  {
    icon: Wrench,
    title: { sv: "Teknisk service & installation", en: "Technical service & installation" },
    desc: { sv: "Koppla avtal, anläggningshistorik och extra material direkt till teknikern i fält – färdigt för faktura på plats.", en: "Link contracts, installation history and extra materials to the technician in the field – ready to invoice on site." },
    challenge: { sv: "Serviceavtal ligger i ett system, historiken i ett annat och extramaterial glöms bort på handskrivna lappar.", en: "Service contracts live in one system, history in another, and extra materials get lost on handwritten notes." },
    how: { sv: "Teknikern har anläggningshistorik och instruktioner i mobilen och lägger till extra artiklar eller fakturatext på 10 sekunder under pågående jobb.", en: "The technician has installation history and instructions on the phone and adds extra items or invoice text in 10 seconds during the job." },
    result: { sv: "Inga bortglömda tillägg och ett färdigt, granskat fakturaunderlag rakt in i Fortnox när jobbet är klart.", en: "No forgotten extras and a finished, reviewed invoice basis straight into Fortnox when the job is done." },
  },
  {
    icon: Store,
    title: { sv: "Butiks- & kedjeservice", en: "Retail & chain service" },
    desc: { sv: "Styr hundratals butiker under samma kedjeavtal med rätt kontakt, instruktion och spårbarhet per plats.", en: "Manage hundreds of stores under one chain contract with the right contact, instructions and traceability per site." },
    challenge: { sv: "Samma ramavtal men hundratals butiker med olika portkoder, kontaktpersoner och lokala regler.", en: "One framework agreement, but hundreds of stores with different door codes, contacts and local rules." },
    how: { sv: "Traivo bygger ett levande objektträd från huvudkontor ner till enskild butik och anläggning – adress och avtal ärvs automatiskt.", en: "Traivo builds a living object tree from head office down to each store and installation – address and contract are inherited automatically." },
    result: { sv: "Full spårbarhet per butik för både er och kedjans huvudkontor utan administrativt kaos.", en: "Full traceability per store for both you and the chain's head office, without admin chaos." },
  },
  {
    icon: Trash2,
    title: { sv: "Avfall, återvinning & renhållning", en: "Waste, recycling & sanitation" },
    desc: { sv: "Planera täta rutter automatiskt och rapportera antal, avvikelser och foto direkt i mobilen.", en: "Plan dense routes automatically and report quantities, deviations and photos straight from the phone." },
    challenge: { sv: "Papperslistor, missade kärl eller behållare och tidskrävande efterarbete när verkligheten på plats inte stämmer med ordern.", en: "Paper lists, missed bins or containers and time-consuming follow-up when reality on site doesn't match the order." },
    how: { sv: "Rutten optimeras för tunga fordon och chauffören rapporterar utfört antal (t.ex. tömning eller kärltvätt), avvikelser och foto direkt i mobilen.", en: "The route is optimized for heavy vehicles and the driver reports completed quantities (e.g. emptying or bin washing), deviations and photos on the phone." },
    result: { sv: "Systemet skiljer på planerat och faktiskt utfört – underlaget går direkt till kontroll och fakturering.", en: "The system separates planned from actually done – the records go straight to review and invoicing." },
  },
  {
    icon: DoorOpen,
    title: { sv: "Hiss, port & säkerhet", en: "Elevators, gates & security" },
    desc: { sv: "Ge varje port eller anläggning en egen historik, guidade checklistor och uppföljningsjobb utan tappade trådar.", en: "Give every gate or installation its own history, guided checklists and follow-up jobs without losing track." },
    challenge: { sv: "Varje enskild anläggning har sin egen serviceplan och fel som upptäcks i fält riskerar att falla mellan stolarna.", en: "Each installation has its own service plan, and faults found in the field risk slipping through the cracks." },
    how: { sv: "Teknikern får guidade kontroller per objekt, fotodokumenterar fel på plats och skapar uppföljningsjobb direkt i flödet.", en: "The technician gets guided checks per object, photo-documents faults on site and creates follow-up jobs right in the flow." },
    result: { sv: "Komplett anläggningshistorik och snabbare åtgärdstid från upptäckt fel till utförd reparation.", en: "Complete installation history and faster turnaround from found fault to completed repair." },
  },
  {
    icon: Flame,
    title: { sv: "Sotning & brandskydd", en: "Chimney sweeping & fire safety" },
    desc: { sv: "Automatisera lagstadgade intervall och samla protokoll och fotobevis på rätt objekt utan papperskrångel.", en: "Automate statutory intervals and collect reports and photo proof on the right object without paperwork." },
    challenge: { sv: "Många lagstadgade kontrollintervall att hålla koll på och höga krav på komplett dokumentation per objekt.", en: "Many statutory inspection intervals to track and high demands for complete documentation per object." },
    how: { sv: "Traivo skapar automatiskt kommande kontroller utifrån era avtal och samlar protokoll och fotobevis direkt på rätt objekt.", en: "Traivo automatically creates upcoming inspections from your contracts and collects reports and photo proof on the right object." },
    result: { sv: "Inga missade kontroller och alltid full dokumentation redo vid uppföljning eller tillsyn.", en: "No missed inspections and full documentation always ready for follow-up or supervision." },
  },
  {
    icon: Bug,
    title: { sv: "Skadedjursbekämpning & sanering", en: "Pest control & remediation" },
    desc: { sv: "Optimera täta ronder och dokumentera varje kontrollpunkt direkt i objektets revisionshistorik.", en: "Optimize frequent rounds and document every checkpoint directly in the object's audit history." },
    challenge: { sv: "Täta ronder med många kontrollpunkter där kundens revisioner kräver full spårbarhet över tid.", en: "Frequent rounds with many checkpoints where customer audits require full traceability over time." },
    how: { sv: "Planera ronder med minimal körtid och låt teknikern dokumentera bilder, observationer och avvikelser per kontrollpunkt i mobilen.", en: "Plan rounds with minimal driving and let the technician document photos, observations and deviations per checkpoint on the phone." },
    result: { sv: "Ett komplett och revisionstryggt underlag som byggs automatiskt vid varje besök.", en: "Complete, audit-ready records built automatically at every visit." },
  },
  {
    icon: Landmark,
    title: { sv: "Kommunal drift & infrastruktur", en: "Municipal operations & infrastructure" },
    desc: { sv: "Få full geografisk överblick och fotodokumentation över både egen personal och underentreprenörer.", en: "Get a full geographic overview and photo documentation of both your own staff and subcontractors." },
    challenge: { sv: "Svårt att få svart på vitt vad som utförts, var och när – särskilt när både egna team och underentreprenörer jobbar parallellt.", en: "Hard to get it in black and white what was done, where and when – especially when own teams and subcontractors work in parallel." },
    how: { sv: "Tydlig planering på karta, behörighetsstyrning per roll och fotodokumentation kopplad till varje geografiskt objekt.", en: "Clear planning on a map, role-based permissions and photo documentation linked to every geographic object." },
    result: { sv: "Full kontroll på utförandet och ett vattentätt underlag för uppföljning och redovisning.", en: "Full control of execution and watertight records for follow-up and reporting." },
  },
];

const IndustriesSection = () => {
  const t = useT();
  const [selected, setSelected] = useState(0);
  const sel = items[selected];
  const points = [
    { label: { sv: "Utmaningen", en: "The challenge" }, text: sel.challenge },
    { label: { sv: "Så gör Traivo", en: "How Traivo does it" }, text: sel.how },
    { label: { sv: "Resultat i vardagen", en: "Everyday result" }, text: sel.result },
  ];
  return (
    <section id="branscher" className="py-20 md:py-24 px-4 sm:px-6 border-t border-border scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-3 text-gradient-ice">{t({ sv: "Branscher vi skapar kontroll för", en: "Industries we bring control to" })}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t({ sv: "Sömlös styrning från planering till fakturering – anpassad för verksamheter i fält.", en: "Seamless control from planning to invoicing – built for field operations." })}</p>
          <p className="text-base text-muted-foreground mt-4">{t({ sv: "Klicka på en bransch för att se hur Traivo hjälper er.", en: "Select an industry to see how Traivo helps you." })}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it, i) => (
            <motion.div key={it.title.sv} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <div className={`h-full flex flex-col rounded-xl border backdrop-blur-sm transition-colors ${
                selected === i ? "border-primary/60 bg-primary/10" : "border-border bg-card/60 hover:border-primary/30"
              }`}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                className="w-full flex-1 text-left rounded-xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <it.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{t(it.title)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(it.desc)}</p>
              </button>
              <Link
                to={industryBrainLink(t(it.title))}
                aria-label={t({ sv: `Testa Hjärnan anonymt för ${it.title.sv}`, en: `Try the Brain anonymously for ${it.title.en}` })}
                className="mx-5 mb-5 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-primary underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t({ sv: "Testa Hjärnan anonymt", en: "Try the Brain anonymously" })}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              </div>
            </motion.div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-8 max-w-5xl mx-auto rounded-xl border border-border bg-card/60 backdrop-blur-sm p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <sel.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground">{t(sel.title)}</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {points.map((p, i) => (
                <div key={p.label.sv} className="border-l-2 border-primary/40 pl-4">
                  <p className="font-display font-semibold text-primary mb-2">{i + 1}. {t(p.label)}</p>
                  <p className="text-base text-muted-foreground leading-relaxed">{t(p.text)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="font-display font-semibold text-foreground">{t({ sv: "Nyfiken på hur Traivo löser ert krångligaste vardagsproblem?", en: "Curious how Traivo solves your trickiest everyday problem?" })}</p>
          <Button asChild><Link to="/hjarna#brain-input"><Brain className="w-4 h-4" />{t({ sv: "Utmana Hjärnan anonymt", en: "Challenge the Brain anonymously" })} <ArrowRight className="w-4 h-4" /></Link></Button>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
