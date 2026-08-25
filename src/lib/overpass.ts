import type { Coords, NearbyPlace, PlaceKind } from "@/types";
import { haversineMeters } from "@/lib/geo";

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];

export async function findNearbyPlaces(kind: PlaceKind, coords: Coords): Promise<NearbyPlace[]> {
  const searches = [nominatimNearby, overpassNearby, photonNearby];
  let lastError: Error | null = null;

  for (const search of searches) {
    try {
      const results = await search(kind, coords);
      if (results.length) return results;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error("Scan failed.");
    }
  }

  if (lastError) throw lastError;
  return [];
}

async function nominatimNearby(kind: PlaceKind, coords: Coords): Promise<NearbyPlace[]> {
  const q = kind === "park" ? "park" : "cafe";
  const deltas = [0.008, 0.02, 0.045];

  for (const delta of deltas) {
    const viewbox = `${coords.lng - delta},${coords.lat + delta},${coords.lng + delta},${coords.lat - delta}`;
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("q", q);
    url.searchParams.set("limit", "12");
    url.searchParams.set("viewbox", viewbox);
    url.searchParams.set("bounded", "1");
    url.searchParams.set("addressdetails", "1");

    const response = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Map search is busy. Try again.");
    const rows = (await response.json()) as Array<{
      place_id: number;
      display_name: string;
      name?: string;
      type?: string;
      class?: string;
      lat: string;
      lon: string;
    }>;

    const mapped = rows
      .filter((row) => isLikelyMatch(kind, row.type, row.class, row.name || row.display_name))
      .map((row) => toPlace(kind, coords, {
        id: `nom-${row.place_id}`,
        name: row.name || row.display_name.split(",")[0],
        lat: Number(row.lat),
        lng: Number(row.lon),
        address: row.display_name,
      }))
      .sort((a, b) => a.distanceMeters - b.distanceMeters);

    if (mapped.length) return uniquePlaces(mapped);
  }
  return [];
}

function queryFor(kind: PlaceKind, coords: Coords, radiusMeters: number) {
  const around = `(around:${radiusMeters},${coords.lat},${coords.lng})`;
  if (kind === "park") {
    return `[out:json][timeout:12];
(
  node["leisure"="park"]${around};
  way["leisure"="park"]${around};
  relation["leisure"="park"]${around};
  node["leisure"="garden"]${around};
  way["leisure"="garden"]${around};
);
out center 12;`;
  }
  return `[out:json][timeout:12];
(
  node["amenity"="cafe"]${around};
  way["amenity"="cafe"]${around};
  node["shop"="coffee"]${around};
  way["shop"="coffee"]${around};
);
out center 12;`;
}

type OverpassElement = {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

async function overpassNearby(kind: PlaceKind, coords: Coords): Promise<NearbyPlace[]> {
  const radii = [500, 1600];
  for (const radius of radii) {
    const data = await fetchOverpass(queryFor(kind, coords, radius));
    const mapped = (data.elements ?? [])
      .map((el) => {
        const lat = el.lat ?? el.center?.lat;
        const lng = el.lon ?? el.center?.lon;
        if (lat == null || lng == null) return null;
        const name = el.tags?.name || el.tags?.["name:en"] || (kind === "park" ? "Unnamed park" : "Unnamed cafe");
        const address = [el.tags?.["addr:housenumber"], el.tags?.["addr:street"], el.tags?.["addr:city"]]
          .filter(Boolean)
          .join(" ");
        return toPlace(kind, coords, {
          id: `osm-${el.type}-${el.id}`,
          name,
          lat,
          lng,
          address: address || undefined,
        });
      })
      .filter((place): place is NearbyPlace => Boolean(place));
    if (mapped.length) return uniquePlaces(mapped);
  }
  return [];
}

async function fetchOverpass(query: string) {
  let lastError: Error | null = null;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 8000);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      window.clearTimeout(timer);
      if (!response.ok) {
        lastError = new Error(`Overpass ${response.status}`);
        continue;
      }
      return (await response.json()) as { elements?: OverpassElement[] };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error("Overpass failed");
    }
  }
  throw lastError ?? new Error("Could not reach the map scan service.");
}

async function photonNearby(kind: PlaceKind, coords: Coords): Promise<NearbyPlace[]> {
  const q = kind === "park" ? "park" : "cafe";
  const osmTag = kind === "park" ? "leisure:park" : "amenity:cafe";
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&lat=${coords.lat}&lon=${coords.lng}&limit=12&osm_tag=${encodeURIComponent(osmTag)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Backup search failed.");
  const data = (await response.json()) as {
    features?: Array<{
      geometry: { coordinates: [number, number] };
      properties: { osm_id?: number; name?: string; city?: string; street?: string };
    }>;
  };

  return uniquePlaces(
    (data.features ?? [])
      .map((feature) => {
        const [lng, lat] = feature.geometry.coordinates;
        return toPlace(kind, coords, {
          id: `photon-${feature.properties.osm_id ?? `${lat},${lng}`}`,
          name: feature.properties.name || (kind === "park" ? "Park" : "Cafe"),
          lat,
          lng,
          address: [feature.properties.street, feature.properties.city].filter(Boolean).join(", "),
        });
      })
      .sort((a, b) => a.distanceMeters - b.distanceMeters)
  );
}

function toPlace(
  kind: PlaceKind,
  origin: Coords,
  place: { id: string; name: string; lat: number; lng: number; address?: string }
): NearbyPlace {
  return {
    id: place.id,
    kind,
    name: place.name,
    lat: place.lat,
    lng: place.lng,
    address: place.address,
    distanceMeters: haversineMeters(origin, { lat: place.lat, lng: place.lng }),
  };
}

function uniquePlaces(places: NearbyPlace[]) {
  const unique = new Map<string, NearbyPlace>();
  for (const place of places) {
    const key = `${place.name.toLowerCase()}|${place.lat.toFixed(4)}|${place.lng.toFixed(4)}`;
    if (!unique.has(key)) unique.set(key, place);
  }
  return [...unique.values()].sort((a, b) => a.distanceMeters - b.distanceMeters);
}

function isLikelyMatch(kind: PlaceKind, type?: string, osmClass?: string, name?: string) {
  const hay = `${type || ""} ${osmClass || ""} ${name || ""}`.toLowerCase();
  if (kind === "cafe") {
    return /cafe|café|coffee|espresso/.test(hay);
  }
  if (/avenue|street|road|highway/.test(hay) && !/park$/.test((name || "").toLowerCase())) {
    return false;
  }
  return /park|garden|playground|nature|recreation/.test(hay);
}
