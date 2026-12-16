import { useEffect, useRef, useState } from "react";
import { decodePolyline } from "@/lib/route-objects";

type Stop = { label: string; title: string; lat: number; lng: number; isStart?: boolean };

declare global {
  interface Window {
    google?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
    __traivoMapsReady?: () => void;
  }
}

let mapsPromise: Promise<void> | null = null;

function loadMaps(lang: string): Promise<void> {
  if (window.google?.maps?.Map) return Promise.resolve();
  if (mapsPromise) return mapsPromise;
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
  const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];
  if (!key) return Promise.reject(new Error("Map key missing"));
  mapsPromise = new Promise<void>((resolve, reject) => {
    window.__traivoMapsReady = () => resolve();
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__traivoMapsReady&channel=${channel ?? ""}&language=${lang}&region=SE`;
    s.async = true;
    s.onerror = () => {
      mapsPromise = null;
      reject(new Error("Could not load map"));
    };
    document.head.appendChild(s);
  });
  return mapsPromise;
}

const RouteMap = ({ stops, polyline, lang }: { stops: Stop[]; polyline: string | null; lang: "sv" | "en" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const overlays: { setMap: (m: unknown) => void }[] = [];
    loadMaps(lang)
      .then(() => {
        if (cancelled || !ref.current) return;
        const g = window.google.maps;
        const map = new g.Map(ref.current, {
          clickableIcons: false,
          streetViewControl: false,
          mapTypeControl: false,
          styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
        });
        const bounds = new g.LatLngBounds();
        stops.forEach((s) => {
          const pos = { lat: s.lat, lng: s.lng };
          bounds.extend(pos);
          overlays.push(
            new g.Marker({
              map,
              position: pos,
              title: s.title,
              label: { text: s.label, color: "#ffffff", fontWeight: "700", fontSize: "12px" },
              icon: {
                path: g.SymbolPath.CIRCLE,
                scale: s.isStart ? 14 : 12,
                fillColor: s.isStart ? "#2b2b2b" : "#1f8a85",
                fillOpacity: 1,
                strokeColor: "#ffffff",
                strokeWeight: 2,
              },
            }),
          );
        });
        if (polyline) {
          overlays.push(
            new g.Polyline({
              map,
              path: decodePolyline(polyline),
              strokeColor: "#1f8a85",
              strokeOpacity: 0.85,
              strokeWeight: 4,
            }),
          );
        }
        if (stops.length === 1) {
          map.setCenter({ lat: stops[0].lat, lng: stops[0].lng });
          map.setZoom(13);
        } else if (stops.length > 1) {
          map.fitBounds(bounds, 48);
        }
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      overlays.forEach((o) => o.setMap(null));
    };
  }, [stops, polyline, lang]);

  if (failed) {
    return (
      <div className="h-[420px] rounded-xl border border-border bg-muted/40 flex items-center justify-center p-6 text-center text-sm text-muted-foreground">
        {lang === "en" ? "The map could not be loaded. The route list below still applies." : "Kartan kunde inte laddas. Ruttlistan nedan gäller fortfarande."}
      </div>
    );
  }
  return <div ref={ref} className="h-[420px] w-full rounded-xl border border-border bg-muted/40" aria-label={lang === "en" ? "Map of your objects and route" : "Karta med era objekt och rutt"} role="region" />;
};

export default RouteMap;
