import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { useT } from "@/i18n/LanguageContext";

const KinabCase = () => {
  const t = useT();

  return (
    <>
      <SEO
        path="/kundcase/kinab-ab"
        title={t({ sv: "Kinab AB – Kund hos Traivo", en: "Kinab AB – A Traivo customer" })}
        description={t({ sv: "Kinab AB är kund i drift och använder Traivo i sin verksamhet.", en: "Kinab AB is an active customer and uses Traivo in its operations." })}
      />
      <section className="relative overflow-hidden bg-noise px-4 sm:px-6 py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-12">
            <ArrowLeft aria-hidden="true" className="w-4 h-4" />
            {t({ sv: "Till startsidan", en: "Back to home" })}
          </Link>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-4">
            {t({ sv: "Kundcase", en: "Customer case" })}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mb-6">Kinab AB</h1>
          <p className="text-lg sm:text-xl text-foreground/85 leading-relaxed max-w-2xl">
            {t({ sv: "Kinab AB använder Traivo i sin verksamhet.", en: "Kinab AB uses Traivo in its operations." })}
          </p>
          <div className="mt-10 glass-subtle rounded-xl p-6 sm:p-8 max-w-2xl">
            <p className="text-sm text-muted-foreground mb-2">{t({ sv: "Kundstatus", en: "Customer status" })}</p>
            <p className="font-display text-xl font-medium">{t({ sv: "Kund i drift", en: "Active customer" })}</p>
          </div>
        </div>
      </section>
      <section className="border-t border-border px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-6">
            {t({ sv: "Vill du veta mer om Traivo?", en: "Want to learn more about Traivo?" })}
          </h2>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link to="/traivo-one" className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
              {t({ sv: "Utforska Traivo One", en: "Explore Traivo One" })}
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
            <Link to="/kontakt" className="inline-flex items-center rounded-xl border border-border px-6 py-3 font-medium hover:border-primary transition-colors">
              {t({ sv: "Kontakta oss", en: "Contact us" })}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default KinabCase;