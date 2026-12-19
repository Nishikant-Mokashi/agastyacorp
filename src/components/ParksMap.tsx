"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import { mapView, type Park } from "@/data/site";

const pin = L.divIcon({ className: "", html: '<div class="map-pin"><span></span></div>', iconSize: [18, 18], iconAnchor: [9, 9] });

export default function ParksMap({ parks }: { parks: Park[]; active?: string | null }) {
  return (
    <MapContainer center={mapView.center} zoom={mapView.zoom} scrollWheelZoom={false} className="map-luxe h-full w-full" attributionControl>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {parks.map((p) => (
        <Marker key={p.name} position={[p.lat, p.lng]} icon={pin}>
          <Tooltip direction="top" offset={[0, -12]} permanent>
            <strong>{p.name}</strong>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
