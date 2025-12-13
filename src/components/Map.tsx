import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { useState } from "react";
import type { LatLngExpression } from "leaflet";

function Map() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mapPosition] = useState<LatLngExpression>([40, 0]);

  const lat: string | null = searchParams.get("lat");
  const lng: string | null = searchParams.get("lng");

  // Use lat/lng from URL params if available
  const center: LatLngExpression =
    lat && lng ? [parseFloat(lat), parseFloat(lng)] : mapPosition;

  return (
    <div className={styles.mapContainer} onClick={() => navigate("form")}>
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        <Marker position={center}>
          <Popup>
            A pretty CSS3 popup. <br /> Easily customizable.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Map;
