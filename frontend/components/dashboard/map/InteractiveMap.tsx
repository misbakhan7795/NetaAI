"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const hotspots = [
  {
    name: "Ward 14 - School Infrastructure",
    position: [12.9716, 77.5946] as [number, number],
  },
  {
    name: "Ward 8 - Water Supply",
    position: [12.964, 77.61] as [number, number],
  },
];

export default function InteractiveMap() {
  return (
    <MapContainer
      center={[12.9716, 77.5946]}
      zoom={12}
      className="h-[420px] w-full rounded-xl"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {hotspots.map((spot, index) => (
        <Marker
          key={index}
          position={spot.position}
          icon={icon}
        >
          <Popup>{spot.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}