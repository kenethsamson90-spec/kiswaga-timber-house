import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Phone, MessageCircle, Copy, Check, Clock, Truck, Building2 } from 'lucide-react';

interface DepotLocation {
  id: string;
  name: string;
  swahiliName: string;
  type: string;
  city: string;
  address: string;
  landmark: string;
  coordinates: {
    lat: number;
    lng: number;
    formatted: string;
  };
  phone: string;
  phoneRaw: string;
  hours: string;
  logisticsInfo: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  directionsUrl: string;
  appleMapsUrl: string;
}

export const DepotMap: React.FC = () => {
  const [activeDepotId, setActiveDepotId] = useState<string>('dar');
  const [copiedCoords, setCopiedCoords] = useState<boolean>(false);

  const depots: DepotLocation[] = [
    {
      id: 'dar',
      name: 'Dar es Salaam Distribution & Finishing Yard',
      swahiliName: 'Kituo Kikuu cha Usambazaji Dar es Salaam',
      type: 'Distribution Hub & Fine Workshop',
      city: 'Dar es Salaam, Tanzania',
      address: 'Plot 42, Nyerere Road / Industrial Area, Dar es Salaam',
      landmark: 'Near Quality Center & TAZARA Junction, accessible via Nyerere Road',
      coordinates: {
        lat: -6.8235,
        lng: 39.2695,
        formatted: '6°49\'24.6"S 39°16\'10.2"E'
      },
      phone: '+255 748 090 376',
      phoneRaw: '+255748090376',
      hours: 'Mon - Fri: 7:30 AM - 5:30 PM | Sat: 8:00 AM - 2:00 PM',
      logisticsInfo: 'Heavy 40ft flatbed trucks & hydraulic crane offloading access available.',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Dar%20es%20Salaam%20Industrial%20Area%2C%20Tanzania&t=&z=15&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dar+es+Salaam+Industrial+Area+Tanzania',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-6.8235,39.2695',
      appleMapsUrl: 'https://maps.apple.com/?daddr=-6.8235,39.2695&q=Kiswaga+Timber+House+Dar'
    },
    {
      id: 'iringa',
      name: 'Iringa Highland Sawmill & Steam Kiln Facility',
      swahiliName: 'Kiwanda Kikuu cha Mbao na Kiln Iringa',
      type: 'Primary Sawmill & 120m³ Kiln Chambers',
      city: 'Iringa, Tanzania',
      address: 'Industrial Zone, Tanangozi / Iringa Corridor, Iringa Region',
      landmark: 'Southern Highlands Timber Corridor, near Tanzania Forest Services (TFS) Station',
      coordinates: {
        lat: -7.7694,
        lng: 35.6888,
        formatted: '7°46\'09.8"S 35°41\'19.7"E'
      },
      phone: '+255 748 090 376',
      phoneRaw: '+255748090376',
      hours: 'Mon - Fri: 7:00 AM - 6:00 PM | Sat: 7:30 AM - 3:00 PM',
      logisticsInfo: 'Direct log landing yard, railway siding & containerized loading ramps.',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Iringa%20Tanzania&t=&z=14&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Iringa+Tanzania',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-7.7694,35.6888',
      appleMapsUrl: 'https://maps.apple.com/?daddr=-7.7694,35.6888&q=Kiswaga+Timber+House+Iringa'
    }
  ];

  const activeDepot = depots.find(d => d.id === activeDepotId) || depots[0];

  const handleCopyCoords = () => {
    navigator.clipboard.writeText(`${activeDepot.coordinates.lat}, ${activeDepot.coordinates.lng}`);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2500);
  };

  return (
    <div className="space-y-8">
      
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-charcoal-200 dark:border-charcoal-800 pb-6">
        <div className="space-y-2">
          <span className="badge-swahili">Ramani na Mahali Tulipo (Live GPS Location)</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Interactive Live Location & Depot Directions
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-600 dark:text-cream-300 font-light max-w-2xl">
            Track our sawmill and distribution yards live on Google Maps. Get turn-by-turn navigation or share GPS coordinates directly with your logistics team.
          </p>
        </div>

        {/* Depot Selector Tabs */}
        <div className="flex bg-cream-200 dark:bg-charcoal-800 p-1.5 gap-1.5 shrink-0">
          {depots.map(d => (
            <button
              key={d.id}
              onClick={() => setActiveDepotId(d.id)}
              className={`px-4 py-2.5 text-xs uppercase font-bold tracking-wider transition-all flex items-center gap-2 ${
                activeDepotId === d.id
                  ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-md'
                  : 'text-charcoal-700 dark:text-cream-300 hover:text-amber-600 dark:hover:text-amber-400'
              }`}
            >
              <Building2 size={14} />
              <span>{d.id === 'dar' ? 'Dar es Salaam Yard' : 'Iringa Sawmill'}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Map Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left / Top: Interactive Google Map Embed (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between glass-card overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-2xl relative min-h-[420px]">
          
          {/* Map Overlay Badge */}
          <div className="absolute top-4 left-4 z-10 bg-charcoal-950/90 backdrop-blur-md px-3.5 py-1.5 text-xs text-cream-50 border border-wood-500/40 flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono font-bold text-amber-400">LIVE GPS:</span>
            <span className="text-[11px] font-sans">{activeDepot.city}</span>
          </div>

          {/* Google Maps Iframe */}
          <div className="w-full h-full min-h-[380px] lg:min-h-[460px] relative bg-charcoal-900">
            <iframe
              title={`Map of ${activeDepot.name}`}
              src={activeDepot.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter contrast-[1.05] opacity-95 hover:opacity-100 transition-opacity"
            />
          </div>

          {/* Map Bottom Quick Bar */}
          <div className="bg-charcoal-950 p-4 border-t border-charcoal-800 flex flex-wrap items-center justify-between gap-3 text-xs text-cream-200">
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <MapPin size={14} className="text-amber-400" />
              <span>{activeDepot.coordinates.formatted}</span>
            </div>

            <button
              onClick={handleCopyCoords}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-charcoal-800 hover:bg-charcoal-700 text-cream-100 text-[11px] font-mono transition-colors border border-charcoal-700"
              title="Copy GPS coordinates"
            >
              {copiedCoords ? (
                <>
                  <Check size={12} className="text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Coordinates</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right: Depot Details & Navigation Actions (5 cols) */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 space-y-6 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl flex flex-col justify-between">
          
          <div className="space-y-4">
            
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 font-mono tracking-wider block">
                {activeDepot.type}
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50 leading-tight">
                {activeDepot.name}
              </h3>
              <p className="text-xs text-wood-700 dark:text-wood-400 font-medium">
                {activeDepot.swahiliName}
              </p>
            </div>

            <div className="space-y-3.5 pt-2 text-xs text-charcoal-700 dark:text-cream-200 font-light">
              
              <div className="flex items-start gap-3">
                <div className="p-2 bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 shrink-0 mt-0.5 border border-forest-600/30">
                  <MapPin size={16} />
                </div>
                <div>
                  <strong className="block text-charcoal-900 dark:text-cream-50 font-semibold mb-0.5">Physical Address:</strong>
                  <span>{activeDepot.address}</span>
                  <span className="block text-[11px] text-charcoal-500 dark:text-charcoal-400 mt-0.5">
                    Landmark: {activeDepot.landmark}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 shrink-0 mt-0.5 border border-amber-500/30">
                  <Clock size={16} />
                </div>
                <div>
                  <strong className="block text-charcoal-900 dark:text-cream-50 font-semibold mb-0.5">Operating Hours:</strong>
                  <span>{activeDepot.hours}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-cream-200 dark:bg-charcoal-800 text-charcoal-900 dark:text-cream-100 shrink-0 mt-0.5">
                  <Truck size={16} />
                </div>
                <div>
                  <strong className="block text-charcoal-900 dark:text-cream-50 font-semibold mb-0.5">Logistics & Heavy Transport:</strong>
                  <span>{activeDepot.logisticsInfo}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 shrink-0 mt-0.5">
                  <Phone size={16} />
                </div>
                <div>
                  <strong className="block text-charcoal-900 dark:text-cream-50 font-semibold mb-0.5">Direct Line & WhatsApp:</strong>
                  <a
                    href={`tel:${activeDepot.phoneRaw}`}
                    className="font-mono font-bold text-charcoal-900 dark:text-amber-400 hover:underline block"
                  >
                    {activeDepot.phone}
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Navigation Action Buttons */}
          <div className="space-y-2.5 pt-4 border-t border-charcoal-200 dark:border-charcoal-800">
            
            {/* Live Navigation Route Button */}
            <a
              href={activeDepot.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full text-xs py-3.5 flex items-center justify-center gap-2 shadow-lg"
            >
              <Navigation size={16} />
              <span>Get Live Directions (Pata Maelekezo ya Njia)</span>
            </a>

            {/* Google Maps & WhatsApp Row */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={activeDepot.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2.5 bg-cream-200 dark:bg-charcoal-800 hover:bg-cream-300 dark:hover:bg-charcoal-700 text-charcoal-900 dark:text-cream-100 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-charcoal-300 dark:border-charcoal-700"
              >
                <ExternalLink size={13} />
                <span>Google Maps</span>
              </a>

              <a
                href={`https://wa.me/255748090376?text=${encodeURIComponent(`Habari Kiswaga Timber House, nahitaji maelekezo ya kufika kituo chenu cha ${activeDepot.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle size={13} />
                <span>WhatsApp Depot</span>
              </a>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
