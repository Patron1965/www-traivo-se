export const MAX_ROUTE_OBJECTS = 25;

export type RouteObjectInput = { name: string; address: string };

export type ParsedObjectList = {
  objects: RouteObjectInput[];
  duplicates: number;
  truncated: number;
};

const HEADER = /^(namn|name|objekt|object)\s*[;\t|]\s*(adress|address)/i;

/**
 * One object per line: "Namn; Adress", "Namn<TAB>Adress", "Namn | Adress" or just an address.
 * Duplicate addresses are dropped and only the first MAX_ROUTE_OBJECTS are kept.
 */
export function parseObjectList(text: string): ParsedObjectList {
  const seen = new Set<string>();
  const objects: RouteObjectInput[] = [];
  let duplicates = 0;
  let truncated = 0;
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  lines.forEach((line, i) => {
    if (i === 0 && HEADER.test(line)) return;
    const parts = line.split(/\s*[;\t|]\s*/).map((p) => p.trim()).filter(Boolean);
    if (parts.length === 0) return;
    const address = (parts.length > 1 ? parts.slice(1).join(", ") : parts[0]).slice(0, 200);
    const name = (parts.length > 1 ? parts[0] : parts[0]).slice(0, 120);
    if (address.length < 3) return;
    const key = address.toLowerCase().replace(/\s+/g, " ");
    if (seen.has(key)) {
      duplicates++;
      return;
    }
    seen.add(key);
    if (objects.length >= MAX_ROUTE_OBJECTS) {
      truncated++;
      return;
    }
    objects.push({ name, address });
  });
  return { objects, duplicates, truncated };
}

/** Decodes a Google encoded polyline into coordinates. */
export function decodePolyline(encoded: string): { lat: number; lng: number }[] {
  const points: { lat: number; lng: number }[] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  while (index < encoded.length) {
    for (const axis of ["lat", "lng"] as const) {
      let result = 0;
      let shift = 0;
      let b: number;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20 && index < encoded.length + 1);
      const delta = result & 1 ? ~(result >> 1) : result >> 1;
      if (axis === "lat") lat += delta;
      else lng += delta;
    }
    points.push({ lat: lat / 1e5, lng: lng / 1e5 });
  }
  return points;
}

/** Distance saved by the suggested order compared with the visitor's own order. */
export function routeSavings(ownMeters: number, suggestedMeters: number) {
  const meters = Math.max(0, ownMeters - suggestedMeters);
  const percent = ownMeters > 0 ? Math.round((meters / ownMeters) * 100) : 0;
  return { meters, percent };
}

export function formatKm(meters: number): string {
  const km = meters / 1000;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} km`.replace(".", ",");
}

export function formatDuration(seconds: number, lang: "sv" | "en"): string {
  const total = Math.round(seconds / 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  return lang === "en" ? `${h} h ${m} min` : `${h} tim ${m} min`;
}
