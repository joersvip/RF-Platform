'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icon for RF sources
const rfIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapWidget() {
  const position: [number, number] = [-6.200000, 106.816666]; // Jakarta example
  
  return (
    <MapContainer 
      center={position} 
      zoom={13} 
      className="w-full h-full z-0"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        className="map-tiles-dark"
      />
      
      {/* Our GPS Position */}
      <Marker position={position}>
        <Popup>
          <div className="text-neutral-900">
            <strong>Receiver Node 1</strong><br/>
            Lat: {position[0]}<br/>
            Lon: {position[1]}
          </div>
        </Popup>
      </Marker>

      {/* Detected Signal Source */}
      <Marker position={[-6.210000, 106.820000]} icon={rfIcon}>
        <Popup>
          <div className="text-neutral-900">
            <strong>Unknown RF Emitter</strong><br/>
            Freq: 144.390 MHz<br/>
            Est. RSSI: -42 dBm
          </div>
        </Popup>
      </Marker>
      
      {/* Estimation Area */}
      <Circle 
        center={[-6.210000, 106.820000]}
        pathOptions={{ fillColor: 'red', color: 'red', fillOpacity: 0.2 }}
        radius={500}
      />
    </MapContainer>
  );
}
