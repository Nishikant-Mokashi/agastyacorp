"use client";

import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import { mapView, type Park } from "@/data/site";

export default function ParksMap({ parks, active }: { parks: Park[]; active?: string | null }) {
  return (
    <MapContainer
      center={mapView.center}
      zoom={mapView.zoom}
      scrollWheelZoom={false}
      className="h-full w-full"
      attributionControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {parks.map((p) => {
        const on = !active || active === p.state;
        return (
          <CircleMarker
            key={p.name}
            center={[p.lat, p.lng]}
            radius={on ? 10 : 6}
            pathOptions={{
              color: "#fff",
              weight: 2,
              fillColor: on ? "#0a3aa0" : "#8da2cf",
              fillOpacity: 0.95,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]}>
              <strong>{p.name}</strong>
              <br />
              {p.area} · {p.status}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
