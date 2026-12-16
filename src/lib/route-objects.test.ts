import { describe, expect, it } from "vitest";
import { decodePolyline, parseObjectList, routeSavings, MAX_ROUTE_OBJECTS } from "./route-objects";

describe("parseObjectList", () => {
  it("reads name and address per line and skips a header row", () => {
    const r = parseObjectList("Namn;Adress\nBRF Ekbacken; Storgatan 1, Västerås\nKungsgatan 5, Uppsala");
    expect(r.objects).toEqual([
      { name: "BRF Ekbacken", address: "Storgatan 1, Västerås" },
      { name: "Kungsgatan 5, Uppsala", address: "Kungsgatan 5, Uppsala" },
    ]);
  });

  it("drops duplicate addresses", () => {
    const r = parseObjectList("A; Storgatan 1\nB; storgatan  1");
    expect(r.objects).toHaveLength(1);
    expect(r.duplicates).toBe(1);
  });

  it("keeps at most 25 objects", () => {
    const text = Array.from({ length: 30 }, (_, i) => `Obj ${i}; Gatan ${i + 1}`).join("\n");
    const r = parseObjectList(text);
    expect(r.objects).toHaveLength(MAX_ROUTE_OBJECTS);
    expect(r.truncated).toBe(5);
  });
});

describe("decodePolyline", () => {
  it("decodes Google's reference polyline", () => {
    const pts = decodePolyline("_p~iF~ps|U_ulLnnqC_mqNvxq`@");
    expect(pts).toEqual([
      { lat: 38.5, lng: -120.2 },
      { lat: 40.7, lng: -120.95 },
      { lat: 43.252, lng: -126.453 },
    ]);
  });
});

describe("routeSavings", () => {
  it("reports saved distance and percent, never negative", () => {
    expect(routeSavings(100_000, 80_000)).toEqual({ meters: 20_000, percent: 20 });
    expect(routeSavings(50_000, 60_000)).toEqual({ meters: 0, percent: 0 });
  });
});
