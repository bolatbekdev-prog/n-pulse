import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { mockClubs } from "../data/mockData";
import { Link } from "react-router-dom";
import { MapPin, Navigation } from "lucide-react";
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix for default marker icon in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

export default function Map() {
  // Nukus coordinates
  const position: [number, number] = [42.4602, 59.6171];

  return (
    <div className="h-[calc(100vh-80px)] w-full relative flex flex-col md:flex-row bg-transparent">
      <div className="w-full md:w-1/3 bg-white/5 backdrop-blur-md border-r border-white/5 overflow-y-auto p-6 flex flex-col h-full z-10">
        <h2 className="text-sm tracking-widest uppercase font-bold text-white mb-6">Yaqin atrofdagi klublar</h2>
        <div className="space-y-4">
          {mockClubs.map(club => (
            <div key={club.id} className="bg-black/40 rounded-xl p-4 border border-white/5 hover:border-[#FF6B35]/30 transition-colors">
              <h3 className="font-bold tracking-widest uppercase text-white">{club.name}</h3>
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-2 flex items-start space-x-1">
                <MapPin className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                <span>{club.location}</span>
              </p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-yellow-400 font-bold tracking-widest">★ {club.rating}</span>
                <Link to={`/clubs/${club.id}`} className="text-[10px] tracking-widest uppercase text-[#FF6B35] hover:underline font-bold">
                  Ko'rish →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="w-full md:w-2/3 h-full relative z-0">
        <MapContainer center={position} zoom={13} className="w-full h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {mockClubs.map(club => (
            <Marker key={club.id} position={[club.coordinates.lat, club.coordinates.lng]}>
              <Popup className="custom-popup">
                <div className="font-sans">
                  <h3 className="font-bold text-gray-900 mb-1">{club.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{club.location}</p>
                  <Link 
                    to={`/clubs/${club.id}`}
                    className="block w-full text-center bg-[#FF6B35] text-white py-1.5 rounded text-sm font-medium"
                  >
                    Batafsil
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
