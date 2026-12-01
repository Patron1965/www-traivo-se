import { motion } from "framer-motion";
import { Globe, Lock, FileCheck2 } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";

const TrustRow = () => {
  const t = useT();

  const items = [
    {
      icon: Globe,
      label: t({ sv: "Datalagring inom EU", en: "Data stored in the EU" }),
    },
    {
      icon: Lock,
      label: t({ sv: "Krypterad trafik", en: "Encrypted traffic" }),
    },
    {
      icon: FileCheck2,
      label: t({
        sv: "Personuppgiftsbiträdesavtal (PUB) ingår",
        en: "Data processing agreement (DPA) included",
      }),
    },
  ];

  return (
    <section className="px-4 sm:px-6 py-8 md:py-10 border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
      >
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2.5">
            <Icon className="w-4 h-4 text-primary shrink-0" strokeWidth={2} />
            <span className="text-sm md:text-base text-foreground/85 leading-relaxed">
              {label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default TrustRow;
