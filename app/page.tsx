'use client';

import React, { useState, useEffect } from 'react';
import { 
  Activity, Radio, Map as MapIcon, Cpu, Settings, 
  Wifi, Target, Database, Download, AlertTriangle
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import dynamic from 'next/dynamic';

// Dynamically load the map to avoid SSR issues with Leaflet
const MapWidget = dynamic(() => import('../components/MapWidget'), { ssr: false });

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isConnected, setIsConnected] = useState(true);
  const [centerFreq, setCenterFreq] = useState(144.300); // MHz

  // Mock FFT Data
  const [fftData, setFftData] = useState<any[]>([]);

  useEffect(() => {
    // Generate realistic looking mock FFT data
    const generateData = () => {
      const data = [];
      const baseNoise = -90;
      for (let i = 0; i < 200; i++) {
        let val = baseNoise + Math.random() * 10;
        // Add some artificial signal peaks
        if (i > 45 && i < 55) val += 40 * Math.exp(-Math.pow(i - 50, 2) / 10);
        if (i > 120 && i < 125) val += 30 * Math.exp(-Math.pow(i - 122.5, 2) / 5);
        if (i > 160 && i < 170) val += 50 * Math.exp(-Math.pow(i - 165, 2) / 15);
        
        data.push({
          freq: (centerFreq - 1 + (i / 100)).toFixed(3),
          power: val
        });
      }
      setFftData(data);
    };

    generateData();
    const interval = setInterval(generateData, 500); // Update every 500ms
    return () => clearInterval(interval);
  }, [centerFreq]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            {/* Top Stats */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex flex-col gap-2">
              <span className="text-neutral-400 text-sm font-medium">Active Device</span>
              <div className="flex items-center gap-3">
                <Radio className="w-8 h-8 text-emerald-500" />
                <div>
                  <h3 className="text-xl font-bold">HackRF One</h3>
                  <p className="text-xs text-neutral-500">USB 2.0 • 20 MSPS</p>
                </div>
              </div>
            </div>
            
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex flex-col gap-2">
              <span className="text-neutral-400 text-sm font-medium">Center Frequency</span>
              <div className="flex items-center gap-3">
                <Activity className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="text-xl font-bold">{centerFreq.toFixed(3)} MHz</h3>
                  <p className="text-xs text-neutral-500">VHF Band • Span: 2.0 MHz</p>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex flex-col gap-2">
              <span className="text-neutral-400 text-sm font-medium">AI Classification</span>
              <div className="flex items-center gap-3">
                <Cpu className="w-8 h-8 text-purple-500" />
                <div>
                  <h3 className="text-xl font-bold">Amateur Radio (APRS)</h3>
                  <p className="text-xs text-emerald-500">Confidence: 94.2%</p>
                </div>
              </div>
            </div>

            {/* Spectrum Preview */}
            <div className="md:col-span-3 bg-neutral-900 border border-neutral-800 rounded-xl p-4 h-80">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-neutral-200">Live Spectrum Analyzer</h3>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-neutral-800 text-xs rounded text-neutral-400">Peak: -40dBm</span>
                  <span className="px-2 py-1 bg-neutral-800 text-xs rounded text-neutral-400">Noise: -85dBm</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={fftData}>
                  <defs>
                    <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis 
                    dataKey="freq" 
                    stroke="#666" 
                    tick={{fill: '#666', fontSize: 12}}
                    minTickGap={30}
                  />
                  <YAxis 
                    domain={[-100, -20]} 
                    stroke="#666" 
                    tick={{fill: '#666', fontSize: 12}}
                    tickFormatter={(val) => `${val} dB`}
                  />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#171717', borderColor: '#333'}}
                    itemStyle={{color: '#fff'}}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="power" 
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorPower)" 
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Map Preview */}
            <div className="md:col-span-2 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden h-80 relative">
              <div className="absolute top-4 left-4 z-[1000] bg-neutral-950/80 backdrop-blur border border-neutral-800 p-2 rounded-lg pointer-events-none">
                <h3 className="font-semibold text-sm">RF Localization Map</h3>
                <p className="text-xs text-neutral-400">Tracking 3 signals</p>
              </div>
              <MapWidget />
            </div>

            {/* Signal List */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 h-80 overflow-y-auto">
              <h3 className="font-semibold text-neutral-200 mb-4">Detected Signals</h3>
              <div className="flex flex-col gap-2">
                {[
                  { f: '144.390 MHz', t: 'APRS', s: '-42 dBm' },
                  { f: '145.800 MHz', t: 'ISS Downlink', s: '-78 dBm' },
                  { f: '156.800 MHz', t: 'Marine Ch 16', s: '-65 dBm' },
                  { f: '1090.000 MHz', t: 'ADS-B', s: '-55 dBm' },
                ].map((sig, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                    <div>
                      <div className="font-mono text-sm text-blue-400">{sig.f}</div>
                      <div className="text-xs text-neutral-500">{sig.t}</div>
                    </div>
                    <div className="text-sm font-medium">{sig.s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'map':
        return (
          <div className="flex-1 relative">
             <MapWidget />
             <div className="absolute top-6 left-6 z-[1000] bg-neutral-950 border border-neutral-800 p-4 rounded-xl shadow-2xl w-80">
                <h2 className="text-lg font-bold mb-4">GPS & Localization</h2>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between">
                    <span className="text-neutral-400 text-sm">Status</span>
                    <span className="text-emerald-500 text-sm font-medium">3D Fix (8 Sats)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400 text-sm">Lat</span>
                    <span className="font-mono text-sm">-6.200000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400 text-sm">Lon</span>
                    <span className="font-mono text-sm">106.816666</span>
                  </div>
                </div>
             </div>
          </div>
        );

      case 'settings':
        return (
          <div className="p-6 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8">System Configuration</h1>
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Device Manager (SoapySDR)</h2>
              <div className="flex gap-4 mb-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
                  Scan for Devices
                </button>
              </div>
              <div className="p-4 bg-neutral-950 rounded-lg border border-neutral-800 font-mono text-sm text-neutral-400">
                Found 1 device(s):<br/>
                [0] HackRF One (Serial: 0000000000000000)
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4">Database (PostgreSQL / SQLite)</h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">Connection String</label>
                  <input type="text" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2 text-neutral-200" defaultValue="sqlite:///rf_intelligence.db" />
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return <div className="p-6">Content for {activeTab} coming soon...</div>;
    }
  };

  return (
    <div className="flex h-screen bg-neutral-950 text-neutral-50 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-20 lg:w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col transition-all duration-300">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-neutral-800">
          <Target className="w-8 h-8 text-blue-500" />
          <span className="hidden lg:block ml-3 font-bold text-lg tracking-tight">RF Intel<br/>Platform</span>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
          <NavItem icon={<Activity />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Wifi />} label="Spectrum" active={activeTab === 'spectrum'} onClick={() => setActiveTab('spectrum')} />
          <NavItem icon={<MapIcon />} label="Localization Map" active={activeTab === 'map'} onClick={() => setActiveTab('map')} />
          <NavItem icon={<Cpu />} label="AI Classifier" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
          <NavItem icon={<Database />} label="Data Logs" active={activeTab === 'logs'} onClick={() => setActiveTab('logs')} />
        </nav>

        <div className="p-3 border-t border-neutral-800">
          <NavItem icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-neutral-900/50 backdrop-blur border-b border-neutral-800 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold capitalize">{activeTab}</h2>
            {isConnected ? (
              <span className="flex items-center gap-2 text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Backend Online
              </span>
            ) : (
              <span className="flex items-center gap-2 text-xs font-medium text-red-500 bg-red-500/10 px-2 py-1 rounded-full border border-red-500/20">
                <AlertTriangle className="w-3 h-3" />
                Backend Offline
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
             <button className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition">
               <Download className="w-4 h-4" />
               Export IQ
             </button>
             <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">
               K
             </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-auto bg-neutral-950 relative">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${active ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'}`}
      title={label}
    >
      <div className="shrink-0">{icon}</div>
      <span className="hidden lg:block font-medium text-sm whitespace-nowrap">{label}</span>
    </button>
  );
}