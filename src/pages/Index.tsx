import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, Check, Minus
} from "lucide-react";
import MondayHero from "@/components/MondayHero";
import HowItWorksSection from "@/components/HowItWorksSection";
import IndustriesSection from "@/components/IndustriesSection";
import UniqueSection from "@/components/UniqueSection";
import ObjectControlSection from "@/components/ObjectControlSection";
import TrustRow from "@/components/TrustRow";
import { useT } from "@/i18n/LanguageContext";
import SEO from "@/components/SEO";
import FAQ from "@/components/FAQ";

const Index = () => {
  const t = useT();


  const isItems = [
    t({ sv: "Planering, ruttoptimering och daglig schemaläggning för fält.", en: "Planning, route optimization and daily field scheduling." }),
    t({ sv: "Mobilapp för tekniker som funkar offline – protokoll, foto, signatur.", en: "Mobile app for technicians that works offline — checklists, photos, signature." }),
    t({ sv: "Kund- och objektregister med karta och serviceområden.", en: "Customer and site registry with map and service areas." }),
    t({ sv: "Kundportal med automatiska SMS, bokning och historik.", en: "Customer portal with automatic SMS, booking and history." }),
    t({ sv: "Fakturering med färdig Fortnox-koppling – vi kopplar även andra ekonomisystem.", en: "Invoicing with native Fortnox integration — we also connect other accounting systems." }),
    t({ sv: "AI som föreslår omplanering, akuttilldelning och prediktivt underhåll.", en: "AI that suggests re-planning, urgent dispatch and predictive maintenance." }),
  ];
  const isNotItems = [
    t({ sv: "Inget bokföringssystem – behåll Fortnox, Visma eller motsvarande.", en: "Not an accounting system — keep Fortnox, Visma or equivalent." }),
    t({ sv: "Inget HR- eller lönesystem – vi exporterar underlag, ni kör lön.", en: "Not an HR or payroll system — we export the data, you run payroll." }),
    t({ sv: "Inget CRM för säljpipelines – vi hanterar kunder, inte leads.", en: "Not a CRM for sales pipelines — we manage customers, not leads." }),
    t({ sv: "Ingen konsumentbokning à la Bokadirekt – vår portal är B2B.", en: "Not a consumer booking site — our portal is B2B." }),
    t({ sv: "Inget ERP – vi täcker fältoperationen, inte hela ekonomin.", en: "Not an ERP — we cover field operations, not full finance." }),
    t({ sv: "Ingen white-label-app till era slutkunder – kundportalen är webbaserad.", en: "No white-label app for your end customers — the portal is web-based." }),
  ];

  return (
    <>
      <SEO
        path="/"
        title={t({ sv: "Traivo – AI-driven fältserviceplanering", en: "Traivo – AI-driven field service planning" })}
        description={t({ sv: "Nordisk AI-plattform för fältserviceplanering. Ruttoptimering, mobil fältapp och kundportal för avfall, fastighet och teknisk drift.", en: "Nordic AI platform for field service planning. Route optimization, mobile field app and customer portal for waste, property and technical operations." })}
      />
      <MondayHero />
      <HowItWorksSection />
      <TrustRow />
      <IndustriesSection />

      {/* IS / IS NOT */}
      <section className="py-20 md:py-24 px-4 sm:px-6 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-10"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-primary mb-4 block">
              {t({ sv: "Ärligt om Traivo", en: "Honest about Traivo" })}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              {t({ sv: "Det här är vi. Det här är vi inte.", en: "This is what we are. This is what we’re not." })}
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {t({
                sv: "Vi vet att ni redan har system. Här är exakt vad Traivo täcker — och vad ni ska fortsätta göra någon annanstans.",
                en: "We know you already have systems. Here’s exactly what Traivo covers — and what you should keep doing elsewhere.",
              })}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="rounded-2xl border border-primary/20 bg-card/40 p-6 md:p-7"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-primary" strokeWidth={2.5} />
                </div>
                <h3 className="font-display text-base md:text-lg font-semibold text-foreground">
                  {t({ sv: "Det här är Traivo", en: "This is Traivo" })}
                </h3>
              </div>
              <ul className="space-y-3">
                {isItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground/85 leading-relaxed">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-border bg-card/20 p-6 md:p-7"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-muted/40 border border-border flex items-center justify-center">
                  <Minus className="w-4 h-4 text-muted-foreground" strokeWidth={2.5} />
                </div>
                <h3 className="font-display text-base md:text-lg font-semibold text-foreground/90">
                  {t({ sv: "Det här är vi inte", en: "This is what we’re not" })}
                </h3>
              </div>
              <ul className="space-y-3">
                {isNotItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                    <Minus className="w-4 h-4 text-muted-foreground/70 mt-0.5 shrink-0" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 md:py-28 px-4 sm:px-6 border-t border-border">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-primary mb-4 block">
              {t({ sv: "Låter det bekant?", en: "Sound familiar?" })}
            </span>
            <p className="font-display text-xl md:text-2xl font-medium leading-relaxed text-foreground/90 mb-6">
              {t({
                sv: "Du har redan system – kanske flera. Ett för planering, ett för fakturering, ett för kundkontakt. Problemet är att inget av dem täcker hela kedjan. Så du hoppar mellan plattformar, dubbelregistrerar och tappar tid varje dag.",
                en: "You already have systems — maybe several. One for planning, one for invoicing, one for customer contact. The problem is that none of them cover the full chain. So you jump between platforms, double-enter data and lose time every day.",
              })}
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {t({
                sv: "Resultatet: information faller mellan stolarna, tekniker väntar på besked, och du lägger kvällarna på att rätta till det som systemen borde ha löst.",
                en: "The result: information falls through the cracks, technicians wait for answers, and you spend evenings fixing what the systems should have solved.",
              })}
            </p>
          </motion.div>
        </div>
      </section>

      <ObjectControlSection />

      <UniqueSection />

      {/* CREDIBILITY */}
      <section className="py-24 md:py-28 px-4 sm:px-6 border-t border-border bg-noise relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-15" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-primary mb-4 block">
              {t({ sv: "Vår bakgrund", en: "Our background" })}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
              {t({ sv: "Byggt av folk som suttit i bilen", en: "Built by people who’ve sat in the van" })}
            </h2>
            <div className="space-y-5 text-sm md:text-base text-foreground/85 leading-[1.8]">
              <p>{t({ sv: "De flesta planeringssystem är byggda av folk som aldrig suttit i en servicebil en hel dag.", en: "Most planning systems are built by people who’ve never sat in a service van for a full day." })}</p>
              <p>{t({ sv: "Vi har planerat rutter för hand i Excel, ringt tekniker mitt i lunchen för att flytta om jobb och försökt fakturera från handskrivna protokoll. Vi vet exakt var det brister – för vi har levt med bristerna.", en: "We’ve planned routes by hand in Excel, called technicians during lunch to move jobs around and tried to invoice from handwritten reports. We know exactly where it breaks — because we’ve lived with the breaks." })}</p>
              <p>{t({ sv: "Vi startade Traivo för att vi själva var frustrerade. Vi visste att AI kunde lösa planering, optimering och analys på ett sätt som inte var möjligt för fem år sedan. Men vi visste också att tekniken är värdelös om den inte förstår verkligheten: att en tekniker inte kan vara på två ställen samtidigt, att akutjobb inte väntar, och att en app som kräver 4G i ett garage är meningslös.", en: "We started Traivo because we were frustrated ourselves. We knew AI could solve planning, optimization and analysis in ways that weren’t possible five years ago. But we also knew the tech is useless if it doesn’t understand reality: a technician can’t be in two places at once, urgent jobs don’t wait, and an app that needs 4G in a basement is pointless." })}</p>
              <p>{t({ sv: "Traivo är inte byggt för demos. Det är byggt för måndag morgon kl 06:30.", en: "Traivo isn’t built for demos. It’s built for Monday morning at 06:30." })}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative py-28 px-4 sm:px-6 border-t border-border overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(400px,90vw)] h-[min(400px,90vw)] rounded-full bg-primary/[0.04] blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-display text-2xl md:text-3xl font-medium leading-relaxed mb-8">
              {t({ sv: "Nyfiken? Hör av dig –", en: "Curious? Get in touch —" })}<br />{t({ sv: "vi lyssnar.", en: "we’re listening." })}
            </p>

            <Link to="/kontakt" className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity mb-8">
              {t({ sv: "Hör av dig när det passar", en: "Reach out when it suits you" })} <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-xs text-muted-foreground">
              {t({
                sv: "Vi loggar ingenting. Vi ringer aldrig. Hör av dig när du själv vill.",
                en: "We log nothing. We never cold-call. Reach out when you want to.",
              })}
            </p>
          </motion.div>
        </div>
      </section>

      <FAQ
        items={[
          {
            q: { sv: "Vad är Traivo?", en: "What is Traivo?" },
            a: {
              sv: "Traivo är en nordisk plattform för fältserviceplanering som samlar schemaläggning, ruttoptimering, mobil fältapp och kundportal i ett system. Den är byggd för verksamheter med många stopp per dag — avfall, fastighet, teknisk service, transport och hemtjänst.",
              en: "Traivo is a Nordic field service planning platform that brings scheduling, route optimization, a mobile field app and a customer portal into one system. It's built for operations with many stops per day — waste, property, technical service, transport and home care.",
            },
          },
          {
            q: { sv: "Vilka branscher passar Traivo för?", en: "Which industries is Traivo built for?" },
            a: {
              sv: "Avfall och miljö, teknisk service och installation (vitvaror, fiber, hiss, kyla), fastighetsskötsel och facility management, transport och last mile, samt hemtjänst och mobil vård. Gemensamt: många stopp per dag där geografi, tid och kompetens måste pussla ihop.",
              en: "Waste and environment, technical service and installation (appliances, fiber, elevators, cooling), property and facility management, transport and last mile, plus home care and mobile health. Common thread: many stops per day where geography, time and skills have to fit together.",
            },
          },
          {
            q: { sv: "Hur skiljer sig Traivo från andra fältserviceverktyg?", en: "How is Traivo different from other field service tools?" },
            a: {
              sv: "Det är byggt med människor som har erfarenhet från fältet, anpassat för nordiska förhållanden — väder, geografi, tunga fordon — och fungerar offline där täckningen tar slut. AI används där den faktiskt gör skillnad och förklarar sina förslag, istället för att vara en svart låda.",
              en: "It's built with people who have field experience, adapted for Nordic conditions — weather, geography, heavy vehicles — and works offline where coverage drops. AI is used where it actually makes a difference and explains its suggestions, instead of being a black box.",
            },
          },
          {
            q: { sv: "Hur lång tid tar det att komma igång?", en: "How long does it take to get started?" },
            a: {
              sv: "Standard onboardas vanligen på 1–3 dagar. Pro tar något längre eftersom integrationer mot ekonomisystem (Fortnox, Visma, Björn Lundén) och kundspecifika anpassningar tas med. Du kan räkna ut din egen kostnad i kalkylatorn under Priser.",
              en: "Standard is typically onboarded in 1–3 days. Pro takes a bit longer because integrations with finance systems (Fortnox, Visma, Björn Lundén) and customer-specific tweaks are included. You can calculate your own cost in the Pricing calculator.",
            },
          },
          {
            q: { sv: "Fungerar mobilappen utan nät?", en: "Does the mobile app work without coverage?" },
            a: {
              sv: "Ja. Traivo Go är byggd offline-first. Tekniker ser dagens jobb, fyller i protokoll, tar foto och får signatur även utan täckning. Allt synkar automatiskt när nätet kommer tillbaka.",
              en: "Yes. Traivo Go is built offline-first. Technicians see today's jobs, fill in reports, take photos and get signatures even without coverage. Everything syncs automatically when the network returns.",
            },
          },
          {
            q: { sv: "Var lagras data?", en: "Where is data stored?" },
            a: {
              sv: "Inom EU. Traivo är GDPR-anpassat och du som kund äger din data. Vi använder ingen kunddata för att träna AI-modeller.",
              en: "Within the EU. Traivo is GDPR-compliant and you as a customer own your data. We don't use customer data to train AI models.",
            },
          },
        ]}
      />
    </>
  );
};

export default Index;
