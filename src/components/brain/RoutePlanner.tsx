import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { MapPinned, Upload, Loader2, Route as RouteIcon, Brain, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useT, useLang } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import RouteMap from "./RouteMap";
import {
  MAX_ROUTE_OBJECTS, parseObjectList, routeSavings, formatKm, formatDuration,
} from "@/lib/route-objects";

type LatLng = { latitude: number; longitude: number };
type Point = { name: string; address: string; formattedAddress: string; location: LatLng };
type Leg = { distanceMeters: number; durationSeconds: number };
type RouteResult = {
  start: Point | null;
  startNotFound: boolean;
  points: Point[];
  notFound: { name: string; address: string }[];
  route: { order: number[]; suggested: Leg; own: Leg; polyline: string | null } | null;
};

const EXAMPLE_SV = `Namn; Adress
Depå; Kopparbergsvägen 10, Västerås
BRF Ekbacken; Vasagatan 12, Västerås
BRF Solgläntan; Malmabergsgatan 3, Västerås
ICA Kvantum Hälla; Hällagatan 1, Västerås`;

const RoutePlanner = ({ onAskBrain }: { onAskBrain: (text: string) => void }) => {
  const t = useT();
  const { lang } = useLang();
  const [text, setText] = useState("");
  const [start, setStart] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<RouteResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const parsed = useMemo(() => parseObjectList(text), [text]);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 200_000) {
      setError(t({ sv: "Filen är för stor. Max 200 kB.", en: "The file is too large. Max 200 kB." }));
      return;
    }
    setText((await file.text()).trim());
    setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (parsed.objects.length < 2 || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        const { error: signErr } = await supabase.auth.signInAnonymously();
        if (signErr) throw new Error(signErr.message);
      }
      const { data, error: fnErr } = await supabase.functions.invoke("brain-route", {
        body: { language: lang, start: start.trim() || undefined, objects: parsed.objects },
      });
      if (fnErr) {
        const details = fnErr instanceof FunctionsHttpError ? await fnErr.context.text() : fnErr.message;
        console.error("brain-route failed:", details);
        throw new Error("failed");
      }
      setResult(data as RouteResult);
    } catch {
      setError(t({ sv: "Det gick inte att ta fram kartan just nu. Försök igen om en stund.", en: "Could not create the map right now. Please try again shortly." }));
    } finally {
      setLoading(false);
    }
  };

  const ordered = useMemo(() => {
    if (!result) return [];
    if (!result.route) return result.points;
    return result.route.order.map((i) => result.points[i]).filter(Boolean);
  }, [result]);

  const stops = useMemo(() => {
    if (!result) return [];
    const list = ordered.map((p, i) => ({
      label: String(i + 1), title: p.name, lat: p.location.latitude, lng: p.location.longitude,
    }));
    if (result.start) {
      list.unshift({ label: "S", title: result.start.name, lat: result.start.location.latitude, lng: result.start.location.longitude, isStart: true } as typeof list[number] & { isStart: boolean });
    }
    return list;
  }, [result, ordered]);

  const savings = result?.route ? routeSavings(result.route.own.distanceMeters, result.route.suggested.distanceMeters) : null;

  const askBrain = () => {
    if (!result?.route || !savings) return;
    const order = [result.start?.name, ...ordered.map((p) => p.name)].filter(Boolean).join(" → ");
    onAskBrain(
      lang === "en"
        ? `I put ${ordered.length + 1} of our objects on the map. In our own order the round trip is ${formatKm(result.route.own.distanceMeters)} (${formatDuration(result.route.own.durationSeconds, "en")}); the suggested order is ${formatKm(result.route.suggested.distanceMeters)} (${formatDuration(result.route.suggested.durationSeconds, "en")}). Suggested order: ${order}. What should we prepare in our base data before optimizing routes like this every day?`
        : `Jag har lagt in ${ordered.length + 1} av våra objekt på kartan. I vår egen ordning blir rundan ${formatKm(result.route.own.distanceMeters)} (${formatDuration(result.route.own.durationSeconds, "sv")}), med föreslagen ordning ${formatKm(result.route.suggested.distanceMeters)} (${formatDuration(result.route.suggested.durationSeconds, "sv")}). Föreslagen ordning: ${order}. Vad behöver vi förbereda i vår grunddata innan vi kan optimera rutter så här varje dag?`,
    );
  };

  return (
    <section id="egna-objekt" className="relative px-4 sm:px-6 py-14 border-t border-border/40 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle mb-4">
            <MapPinned className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-medium">
              {t({ sv: "Era egna objekt", en: "Your own objects" })}
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            {t({ sv: "Se era objekt på kartan – och en rutt mellan dem.", en: "See your objects on the map – and a route between them." })}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            {t({
              sv: `Klistra in eller ladda upp upp till ${MAX_ROUTE_OBJECTS} objekt, ett per rad: namn; adress. Ni får dem på kartan och ett förslag på körordning jämfört med er egen.`,
              en: `Paste or upload up to ${MAX_ROUTE_OBJECTS} objects, one per line: name; address. You get them on the map and a suggested driving order compared with your own.`,
            })}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl glass p-5 md:p-6 space-y-4">
          <div>
            <label htmlFor="route-start" className="block text-sm font-medium text-foreground mb-1.5">
              {t({ sv: "Startadress (depå eller kontor) – frivilligt", en: "Start address (depot or office) – optional" })}
            </label>
            <input
              id="route-start"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              maxLength={200}
              placeholder={t({ sv: "T.ex. Kopparbergsvägen 10, Västerås", en: "E.g. Kopparbergsvägen 10, Västerås" })}
              className="w-full rounded-lg border border-input bg-card px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {t({ sv: "Utan startadress börjar och slutar rundan vid första objektet.", en: "Without a start address the round starts and ends at the first object." })}
            </p>
          </div>

          <div>
            <label htmlFor="route-objects" className="block text-sm font-medium text-foreground mb-1.5">
              {t({ sv: "Objekt och adresser", en: "Objects and addresses" })}
            </label>
            <textarea
              id="route-objects"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={7}
              maxLength={20000}
              placeholder={EXAMPLE_SV}
              className="w-full resize-y rounded-lg border border-input bg-card px-3 py-2.5 text-base font-mono text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                {t({ sv: `${parsed.objects.length} objekt`, en: `${parsed.objects.length} objects` })}
                {parsed.duplicates > 0 && t({ sv: ` · ${parsed.duplicates} dubbletter borttagna`, en: ` · ${parsed.duplicates} duplicates removed` })}
                {parsed.truncated > 0 && t({ sv: ` · ${parsed.truncated} över gränsen tas inte med`, en: ` · ${parsed.truncated} over the limit left out` })}
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setText(EXAMPLE_SV)} className="underline underline-offset-4 hover:text-primary min-h-9">
                  {t({ sv: "Fyll i exempel", en: "Fill in example" })}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" size="lg" disabled={parsed.objects.length < 2 || loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RouteIcon className="w-4 h-4" />}
              {loading ? t({ sv: "Tar fram karta och rutt…", en: "Creating map and route…" }) : t({ sv: "Visa på karta och föreslå rutt", en: "Show on map and suggest route" })}
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => fileRef.current?.click()}>
              <Upload className="w-4 h-4" />
              {t({ sv: "Ladda upp lista (.csv eller .txt)", en: "Upload list (.csv or .txt)" })}
            </Button>
            <input ref={fileRef} type="file" accept=".csv,.txt,text/csv,text/plain" className="hidden" onChange={handleFile} aria-label={t({ sv: "Välj fil med objekt", en: "Choose file with objects" })} />
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {t({
              sv: "Adresserna skickas till Google Maps för att hitta platserna och räkna ut rutten. Objekt, adresser och ruttförslag sparas inte hos Traivo och finns bara kvar på sidan under besöket.",
              en: "The addresses are sent to Google Maps to find the places and calculate the route. Objects, addresses and route suggestions are not stored at Traivo and remain on the page only during your visit.",
            })}
          </p>
        </form>

        {error && <div role="alert" className="mt-4 p-4 rounded-xl glass text-sm text-destructive">{error}</div>}

        {result && (
          <div className="mt-6 space-y-4" aria-live="polite">
            {(result.notFound.length > 0 || result.startNotFound) && (
              <div className="flex gap-2 rounded-xl border border-border bg-card/70 p-4 text-sm">
                <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">{t({ sv: "Dessa adresser hittades inte:", en: "These addresses were not found:" })}</p>
                  <ul className="mt-1 text-muted-foreground list-disc pl-5">
                    {result.startNotFound && <li>{t({ sv: "Startadressen", en: "The start address" })}: {start}</li>}
                    {result.notFound.map((o) => <li key={o.address}>{o.name !== o.address ? `${o.name}: ` : ""}{o.address}</li>)}
                  </ul>
                </div>
              </div>
            )}

            {stops.length > 0 && <RouteMap stops={stops} polyline={result.route?.polyline ?? null} lang={lang} />}

            {result.route && savings && (
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-border bg-card/70 p-4">
                  <p className="text-xs text-muted-foreground">{t({ sv: "Er ordning", en: "Your order" })}</p>
                  <p className="font-display text-xl font-bold text-foreground">{formatKm(result.route.own.distanceMeters)}</p>
                  <p className="text-sm text-muted-foreground">{formatDuration(result.route.own.durationSeconds, lang)}</p>
                </div>
                <div className="rounded-xl border border-primary/50 bg-primary/10 p-4">
                  <p className="text-xs text-muted-foreground">{t({ sv: "Föreslagen ordning", en: "Suggested order" })}</p>
                  <p className="font-display text-xl font-bold text-primary">{formatKm(result.route.suggested.distanceMeters)}</p>
                  <p className="text-sm text-muted-foreground">{formatDuration(result.route.suggested.durationSeconds, lang)}</p>
                </div>
                <div className="rounded-xl border border-border bg-card/70 p-4">
                  <p className="text-xs text-muted-foreground">{t({ sv: "Skillnad", en: "Difference" })}</p>
                  <p className="font-display text-xl font-bold text-foreground">{formatKm(savings.meters)}</p>
                  <p className="text-sm text-muted-foreground">{savings.percent} % {t({ sv: "kortare", en: "shorter" })}</p>
                </div>
              </div>
            )}

            {ordered.length > 0 && (
              <div className="rounded-xl border border-border bg-card/70 p-4">
                <p className="font-semibold text-foreground mb-2">{t({ sv: "Körordning", en: "Driving order" })}</p>
                <ol className="space-y-1.5 text-sm">
                  {result.start && (
                    <li className="flex gap-2"><span className="w-6 font-bold text-foreground">S</span><span><span className="font-medium text-foreground">{result.start.name}</span> <span className="text-muted-foreground">– {result.start.formattedAddress}</span></span></li>
                  )}
                  {ordered.map((p, i) => (
                    <li key={`${p.address}-${i}`} className="flex gap-2"><span className="w-6 font-bold text-primary">{i + 1}</span><span><span className="font-medium text-foreground">{p.name}</span> <span className="text-muted-foreground">– {p.formattedAddress}</span></span></li>
                  ))}
                </ol>
                {!result.route && (
                  <p className="mt-2 text-sm text-muted-foreground">{t({ sv: "Det behövs minst två hittade platser för ett ruttförslag.", en: "At least two found places are needed for a route suggestion." })}</p>
                )}
              </div>
            )}

            {result.route && (
              <div className="flex flex-wrap items-center gap-3">
                <Button type="button" onClick={askBrain}>
                  <Brain className="w-4 h-4" />
                  {t({ sv: "Låt Hjärnan bedöma rutten", en: "Let the Brain assess the route" })}
                </Button>
                <p className="text-xs text-muted-foreground">
                  {t({ sv: "Fyller i en fråga åt dig ovan – du väljer själv när den skickas.", en: "Fills in a question for you above – you choose when to send it." })}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default RoutePlanner;
