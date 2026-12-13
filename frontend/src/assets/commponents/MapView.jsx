import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
// Without this CSS the map tiles show broken / scattered
import "leaflet/dist/leaflet.css";
// Without these imports the marker pins are invisible in Vite
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Leaflet tries to guess the image folder and gets it wrong in Vite,
// so we remove the guess and give the full image paths ourselves
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Center of India, used when we have no location
const INDIA_CENTER = [22.5, 78.9];

const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

// true if lat and lng are real numbers
export function hasLocation(lat, lng) {
  return lat !== undefined && lat !== null && lng !== undefined && lng !== null && !isNaN(lat) && !isNaN(lng);
}

// MapContainer does not move when "center" changes, so we move it ourselves
function MoveMap({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center[0], center[1], zoom]);
  return null;
}

// Calls onPick(lat, lng) when the user clicks on the map
function ClickToPick({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

// 1) Map for signup: click on the map or use GPS to choose your location
export function LocationPicker({ lat, lng, onChange }) {
  const picked = hasLocation(lat, lng);
  const center = picked ? [lat, lng] : INDIA_CENTER;

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Your browser does not support location");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => onChange(pos.coords.latitude, pos.coords.longitude),
      () => alert("Could not get your location. Please click on the map instead.")
    );
  };

  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-black">Your Location (click on map)</span>
        <button
          type="button"
          onClick={useMyLocation}
          className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Use my location
        </button>
      </div>
      <MapContainer center={center} zoom={picked ? 13 : 4} style={{ height: "250px", width: "100%" }} className="rounded-lg z-0">
        <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
        <MoveMap center={center} zoom={picked ? 13 : 4} />
        <ClickToPick onPick={onChange} />
        {picked && <Marker position={[lat, lng]} />}
      </MapContainer>
      <p className="text-xs text-gray-500 mt-1">
        {picked ? `Selected: ${Number(lat).toFixed(4)}, ${Number(lng).toFixed(4)}` : "No location selected yet"}
      </p>
    </div>
  );
}

// 2) Map with many pins. points = [{ id, lat, lng, title, text }]
export function PointsMap({ points, height = "350px" }) {
  const valid = points.filter((p) => hasLocation(p.lat, p.lng));
  const center = valid.length > 0 ? [valid[0].lat, valid[0].lng] : INDIA_CENTER;
  const zoom = valid.length === 1 ? 13 : valid.length > 1 ? 6 : 4;

  return (
    <MapContainer center={center} zoom={zoom} style={{ height, width: "100%" }} className="rounded-lg z-0">
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <MoveMap center={center} zoom={zoom} />
      {valid.map((p) => (
        <Marker key={p.id} position={[p.lat, p.lng]}>
          <Popup>
            <b>{p.title}</b>
            <br />
            {p.text}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
