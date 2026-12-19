"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import type { Park } from "@/data/site";

const icon = (cat: Park["category"]) =>
  L.divIcon({ className: "", html: `<div class="map-pin" data-cat="${cat}"><span></span></div>`, iconSize: [18, 18], iconAnchor: [9, 9] });

export default function ParksMap({ parks }: { parks: Park[] }) {
  const bounds = L.latLngBounds(parks.map((p) => [p.lat, p.lng] as [number, number])).pad(0.15);
  return (
    <MapContainer bounds={bounds} scrollWheelZoom={false} className="map-luxe h-full w-full" attributionControl>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {parks.map((p) => (
        <Marker key={p.name} position={[p.lat, p.lng]} icon={icon(p.category)}>
          <Tooltip direction="top" offset={[0, -12]}>
            <strong>{p.name}</strong>
            <br />
            {p.area}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
