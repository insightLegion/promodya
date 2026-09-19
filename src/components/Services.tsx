import React, { useState } from 'react';
import {
  Satellite,
  Plane,
  Compass,
  Layers,
  Trees,
  Waves,
  Route,
  Database,
  ArrowRight,
  CheckCircle2,
  FileCode,
  ShieldCheck,
} from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'dgps' | 'drone' | 'cadastral' | 'airport'>('all');

  const services = [
    {
      id: 'dgps',
      category: 'dgps',
      icon: Satellite,
      title: 'DGPS & RTK Geodetic Survey',
      description:
        'Multi-constellation RTK GNSS surveying providing sub-centimeter geodetic ground control points (GCPs), boundary pillars, and geo-referencing for government & private lands.',
      deliverables: ['UTM/WGS84 Coordinates', 'GCP Benchmark Reports', 'AutoCAD DWG Grid', 'BLRO Geo-tags'],
      accuracy: '± 8 mm + 1 ppm RTK',
      badge: 'Core Specialty',
    },
    {
      id: 'drone',
      category: 'drone',
      icon: Plane,
      title: 'Drone Aerial Mapping & Photogrammetry',
      description:
        'DGCA-compliant UAV flights capturing ultra-high resolution aerial imagery, 3D digital elevation models (DEM), digital surface models (DSM), and orthomosaics with 1.2 cm/pixel GSD.',
      deliverables: ['4K Orthomosaic GeoTIFF', '3D Point Cloud (.LAS)', 'DEM / DTM Elevation', 'Video Flythrough'],
      accuracy: '1.2 cm/pixel GSD',
      badge: 'Advanced UAV',
    },
    {
      id: 'forest',
      category: 'drone',
      icon: Trees,
      title: 'Forest Mapping & Canopy LiDAR',
      description:
        'Advanced LiDAR and aerial multispectral mapping through dense jungle canopies to establish reserve forest boundaries, environmental corridors, and topographical profiles.',
      deliverables: ['Ground Classification DTM', 'Forest Boundary Cadastre', 'Canopy Height Model', 'GIS GeoJSON Layers'],
      accuracy: 'Dense Canopy Penetration',
      badge: 'Forestry Approved',
    },
    {
      id: 'airport',
      category: 'airport',
      icon: Plane,
      title: 'Airport Runway & Geodetic Alignment',
      description:
        'High-precision runway profiling, Obstacle Limitation Surface (OLS) mapping, and geodetic network fixing proven in major aviation hubs like Sikkim & Guwahati Airports.',
      deliverables: ['OLS Clearance Profiles', 'Runway Longitudinal Gradients', 'Pavement Spot Levels', 'ICAO/DGCA Compliance'],
      accuracy: 'Aviation Standard ±3mm',
      badge: 'Aviation Landmark',
    },
    {
      id: 'contour',
      category: 'dgps',
      icon: Layers,
      title: 'Topographical & Contour Survey',
      description:
        'Comprehensive 3D terrain mapping with custom contour intervals (0.25m / 0.5m / 1.0m), spot levels, structural features, and slope analysis for civil engineering master plans.',
      deliverables: ['AutoCAD Civil 3D Contours', 'Spot Level Matrix', 'Cross-Sections & Profiles', 'Slope Analysis'],
      accuracy: '± 10 mm Elevation',
      badge: 'Civil Design',
    },
    {
      id: 'cadastral',
      category: 'cadastral',
      icon: Compass,
      title: 'Cadastral & Land Demarcation',
      description:
        'Superimposition of West Bengal Mouza RS/LR maps over live DGPS field boundaries. Full verification and demarcation for DLRO/BLRO mutation, partition, and court compliance.',
      deliverables: ['Mouza Superimposed Map', 'Khatian & Dag Boundary', 'Demarcation Pillar Plan', 'Certified Legal Report'],
      accuracy: 'Govt. BLRO Standard',
      badge: 'Govt. Compliance',
    },
    {
      id: 'alignment',
      category: 'airport',
      icon: Route,
      title: 'Highway, Rail & Pipeline Alignment',
      description:
        'Route corridor surveying for NHAI roads, railway sidings, transmission lines, water supply pipelines, and industrial conveyor belts across Eastern India.',
      deliverables: ['Centerline Alignment Plan', 'Longitudinal Profiles', 'Right-of-Way (RoW) Maps', 'Bridge / Culvert Levels'],
      accuracy: 'Total Station + DGPS',
      badge: 'Infrastructure',
    },
    {
      id: 'gis',
      category: 'cadastral',
      icon: Database,
      title: 'GIS Mapping & Spatial Database',
      description:
        'Conversion of raw survey CAD data into structured GIS layers, enterprise geodatabases, and web-GIS portals with attributed land records and satellite imagery integration.',
      deliverables: ['ESRI Shapefiles / GeoJSON', 'Geo-Database (.gdb)', 'Web GIS Dashboard', 'Land Parcel Attribute DB'],
      accuracy: 'GIS Level of Detail (LOD)',
      badge: 'Smart City & GIS',
    },
  ];

  const filteredServices = services.filter((s) => {
    if (activeCategory === 'all') return true;
    return s.category === activeCategory;
  });

  return (
    <section id="services" className="py-24 bg-[#070f1e] relative font-manrope">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Certified Engineering Services
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Comprehensive Land & Aerial Survey Solutions
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg">
              Over 10+ years of geodetic survey leadership in Raniganj, West Bengal. Proven execution in challenging terrains from Sikkim & Guwahati Airports to dense forest canopies and industrial master plans.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'dgps', label: 'DGPS & Topo' },
              { id: 'drone', label: 'Drone & Forestry' },
              { id: 'airport', label: 'Airports & Infra' },
              { id: 'cadastral', label: 'Cadastral / BLRO' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-cyan-400/50 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-xl hover:shadow-cyan-500/10"
              >
                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/30 to-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:text-white transition-all shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-xs leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="border-t border-white/10 pt-4 mb-4">
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <FileCode className="w-3.5 h-3.5 text-blue-400" />
                      Key Deliverables:
                    </p>
                    <ul className="space-y-1.5">
                      {service.deliverables.map((deliv, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Accuracy & Action Button */}
                <div className="border-t border-white/10 pt-4 mt-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Precision Standard</span>
                    <span className="text-xs font-mono font-bold text-amber-300">
                      {service.accuracy}
                    </span>
                  </div>
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-cyan-500 text-slate-300 hover:text-white transition-colors cursor-pointer group-hover:bg-cyan-500 group-hover:text-white"
                    title={`Inquire about ${service.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
