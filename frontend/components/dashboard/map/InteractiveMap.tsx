"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

import { useComplaints } from "@/hooks/useComplaints";

const defaultIcon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const highPriorityIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const mediumPriorityIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const lowPriorityIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function InteractiveMap() {
  const { complaints } = useComplaints();

  const validComplaints = complaints.filter(
    (complaint) =>
      complaint.latitude !== undefined &&
      complaint.longitude !== undefined
  );

  const center: [number, number] =
    validComplaints.length > 0
      ? [
          validComplaints[0].latitude!,
          validComplaints[0].longitude!,
        ]
      : [12.9716, 77.5946];

  return (
    <MapContainer
      center={center}
      zoom={13}
      className="h-[420px] w-full rounded-xl"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {validComplaints.map((complaint) => {
        let icon = defaultIcon;

        if (complaint.priority === "High") {
          icon = highPriorityIcon;
        } else if (complaint.priority === "Medium") {
          icon = mediumPriorityIcon;
        } else if (complaint.priority === "Low") {
          icon = lowPriorityIcon;
        }

        return (
          <Marker
            key={complaint.id}
            position={[
              complaint.latitude!,
              complaint.longitude!,
            ]}
            icon={icon}
          >
            <Popup>
              <div className="space-y-2 min-w-[220px]">
                <h3 className="font-semibold text-base">
                  {complaint.category}
                </h3>

                <p className="text-sm">
                   {complaint.location}
                </p>

                <p className="text-sm">
                   Priority: {complaint.priority}
                </p>

                <p className="text-sm">
                   {complaint.department}
                </p>

                <hr />

                <p className="text-sm">
                  {complaint.summary}
                </p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}