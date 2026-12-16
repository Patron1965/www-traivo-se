import { createClient } from "npm:@supabase/supabase-js@2.49.4";
import { z } from "npm:zod@3.25.76";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

const BodySchema = z.object({
  language: z.enum(["sv", "en"]).default("sv"),
  start: z.string().trim().max(200).optional(),
  objects: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(120),
        address: z.string().trim().min(3).max(200),
      }),
    )
    .min(2)
    .max(25),
});

type LatLng = { latitude: number; longitude: number };
type Point = { name: string; address: string; formattedAddress: string; location: LatLng };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

class GatewayError extends Error {
  constructor(public status: number, public details: string) {
    super(`Google Maps [${status}]: ${details}`);
  }
}

function gatewayHeaders() {
  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  const mapsKey = Deno.env.get("GOOGLE_MAPS_API_KEY");
  if (!lovableKey || !mapsKey) throw new Error("Google Maps connector credentials are missing");
  return { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": mapsKey };
}

async function geocode(address: string, lang: string): Promise<{ formatted: string; location: LatLng } | null> {
  const url = `${GATEWAY_URL}/maps/api/geocode/json?address=${encodeURIComponent(address)}&region=se&language=${lang}`;
  const res = await fetch(url, { headers: gatewayHeaders() });
  if (!res.ok) throw new GatewayError(res.status, await res.text());
  const data = await res.json();
  if (data.status === "ZERO_RESULTS") return null;
  if (data.status !== "OK") throw new GatewayError(502, `${data.status}: ${data.error_message ?? ""}`);
  const r = data.results[0];
  return {
    formatted: r.formatted_address,
    location: { latitude: r.geometry.location.lat, longitude: r.geometry.location.lng },
  };
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    }),
  );
  return out;
}

const parseSeconds = (d: string | undefined) => (d ? parseFloat(d.replace("s", "")) : NaN);

async function computeRoute(origin: LatLng, stops: LatLng[], optimize: boolean, lang: string) {
  const wp = (l: LatLng) => ({ location: { latLng: l } });
  const res = await fetch(`${GATEWAY_URL}/routes/directions/v2:computeRoutes`, {
    method: "POST",
    headers: {
      ...gatewayHeaders(),
      "Content-Type": "application/json",
      "X-Goog-FieldMask": optimize
        ? "routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline,routes.optimizedIntermediateWaypointIndex"
        : "routes.distanceMeters,routes.duration",
    },
    body: JSON.stringify({
      origin: wp(origin),
      destination: wp(origin),
      intermediates: stops.map(wp),
      travelMode: "DRIVE",
      optimizeWaypointOrder: optimize,
      languageCode: lang,
      regionCode: "SE",
    }),
  });
  if (!res.ok) throw new GatewayError(res.status, await res.text());
  const data = await res.json();
  const route = data.routes?.[0];
  if (!route) return null;
  const duration = parseSeconds(route.duration);
  if (!Number.isFinite(duration)) throw new GatewayError(502, "Route without duration");
  return {
    distanceMeters: route.distanceMeters ?? 0,
    durationSeconds: duration,
    polyline: route.polyline?.encodedPolyline as string | undefined,
    order: (route.optimizedIntermediateWaypointIndex as number[] | undefined) ?? stops.map((_, i) => i),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    // Requires a browser session (an anonymous session is enough) so the Maps endpoint is not an open proxy.
    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const authClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY")!);
    const { data: userData, error: userError } = await authClient.auth.getUser(token);
    if (userError || !userData?.user) return json({ error: "Unauthorized" }, 401);

    const parsed = BodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, 400);
    const { language, start, objects } = parsed.data;

    const startResult = start ? await geocode(start, language) : null;
    const geo = await mapLimit(objects, 5, (o) => geocode(o.address, language));

    const points: Point[] = [];
    const notFound: { name: string; address: string }[] = [];
    objects.forEach((o, i) => {
      const g = geo[i];
      if (g) points.push({ ...o, formattedAddress: g.formatted, location: g.location });
      else notFound.push(o);
    });

    let startPoint: Point | null = startResult
      ? { name: language === "en" ? "Start" : "Start", address: start!, formattedAddress: startResult.formatted, location: startResult.location }
      : null;
    const startNotFound = Boolean(start && !startResult);
    if (!startPoint && points.length > 0) startPoint = points.shift()!;

    let result: Record<string, unknown> = { start: startPoint, startNotFound, points, notFound, route: null };

    if (startPoint && points.length >= 1) {
      const stops = points.map((p) => p.location);
      const [suggested, own] = await Promise.all([
        computeRoute(startPoint.location, stops, true, language),
        computeRoute(startPoint.location, stops, false, language),
      ]);
      if (suggested && own) {
        result = {
          ...result,
          route: {
            order: suggested.order,
            suggested: { distanceMeters: suggested.distanceMeters, durationSeconds: suggested.durationSeconds },
            own: { distanceMeters: own.distanceMeters, durationSeconds: own.durationSeconds },
            polyline: suggested.polyline ?? null,
          },
        };
      }
    }

    const admin = createClient(supabaseUrl, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { error: saveError } = await admin.from("brain_route_requests").insert({
      visitor_id: userData.user.id,
      language,
      start_address: start ?? null,
      objects,
      result,
    });
    if (saveError) console.error("save brain_route_requests failed", saveError);

    return json(result);
  } catch (e) {
    if (e instanceof GatewayError) {
      console.error(e.message);
      return json({ error: "Google Maps request failed", status: e.status, details: e.details }, e.status >= 400 && e.status < 600 ? e.status : 502);
    }
    console.error("brain-route error", e);
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
