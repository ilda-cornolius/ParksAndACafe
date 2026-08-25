import type { Coords, NearbyPlace, SavedPlace } from "@/types";

export function googleMapsSearchUrl(place: Pick<NearbyPlace, "name" | "lat" | "lng">) {
  const query = `${place.name} @ ${place.lat},${place.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function osmEmbedUrl(coords: Coords, delta = 0.012) {
  const minLng = coords.lng - delta;
  const minLat = coords.lat - delta;
  const maxLng = coords.lng + delta;
  const maxLat = coords.lat + delta;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik&marker=${coords.lat}%2C${coords.lng}`;
}

export function googleMapsAppUrl() {
  return "https://maps.google.com/";
}

export function openInGoogleMaps(place: Pick<NearbyPlace, "name" | "lat" | "lng">) {
  const web = googleMapsSearchUrl(place);
  const native = `comgooglemaps://?q=${encodeURIComponent(place.name)}&center=${place.lat},${place.lng}`;
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    const fallback = window.setTimeout(() => {
      window.open(web, "_blank", "noopener,noreferrer");
    }, 700);
    window.location.href = native;
    window.setTimeout(() => window.clearTimeout(fallback), 1500);
    return web;
  }

  window.open(web, "_blank", "noopener,noreferrer");
  return web;
}

export function placesToKml(places: SavedPlace[]) {
  const placemarks = places
    .map((place) => {
      const desc = `${place.kind === "park" ? "Park" : "Cafe"} · saved ${new Date(place.savedAt).toLocaleString()}`;
      return `    <Placemark>
      <name>${escapeXml(place.name)}</name>
      <description>${escapeXml(desc)}</description>
      <Point><coordinates>${place.lng},${place.lat},0</coordinates></Point>
    </Placemark>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Parks &amp; Cafe</name>
    <description>Saved parks and cafes from Parks &amp; Cafe</description>
${placemarks}
  </Document>
</kml>`;
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
