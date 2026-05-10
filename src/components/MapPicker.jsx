import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

const MapPicker = ({ onLocationSelect, initialLocation }) => {
  const [position, setPosition] = useState(initialLocation || { lat: -6.200000, lng: 106.816666 });

  const simulatePick = () => {
    // In a real app, this would be an interactive map like Leaflet or Google Maps.
    // For this demonstration, we provide a UI that simulates picking a point.
    const newPos = { 
      lat: (Math.random() * ( -6.1 - (-6.3) ) + (-6.3)).toFixed(6),
      lng: (Math.random() * ( 106.9 - 106.7 ) + 106.7).toFixed(6)
    };
    setPosition(newPos);
    onLocationSelect(newPos);
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full h-48 bg-delyraa-cream-100 rounded-[2rem] overflow-hidden border-2 border-dashed border-delyraa-pink-200 flex flex-col items-center justify-center group cursor-pointer" onClick={simulatePick}>
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-20 grayscale bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/106.816666,-6.200000,12/800x400?access_token=none')] bg-cover"></div>
        
        <div className="z-10 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-soft flex flex-col items-center space-y-2 group-hover:scale-105 transition-all">
          <MapPin size={32} className="text-delyraa-pink-400" />
          <p className="text-xs font-bold text-gray-500 uppercase">Click to pick location</p>
        </div>

        <div className="absolute bottom-4 right-4 bg-delyraa-pink-400 text-white p-2 rounded-full shadow-lg">
          <Navigation size={16} />
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 bg-white p-3 rounded-xl border border-gray-100">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Latitude</p>
          <p className="text-sm font-mono text-gray-700">{position.lat}</p>
        </div>
        <div className="flex-1 bg-white p-3 rounded-xl border border-gray-100">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Longitude</p>
          <p className="text-sm font-mono text-gray-700">{position.lng}</p>
        </div>
      </div>
    </div>
  );
};

export default MapPicker;
