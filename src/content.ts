// Single source of truth for every word, number and option on the site.
// Designs import from here and never retype content.

export const company = {
  name: 'Pramodya Group',
  tagline: 'DGPS Land Survey & Drone Aerial Mapping',
  city: 'Raniganj',
  district: 'Paschim Bardhaman',
  state: 'West Bengal',
  address: 'Raniganj, Paschim Bardhaman, West Bengal 713347, India',
  addressNote: 'Strategic hub serving Asansol, Durgapur, Kolkata & Pan-India',
  phoneDisplay: '+91 94751 17744',
  phoneTel: '+919475117744',
  whatsapp: '919475117744',
  email: 'support@pramodyagroup.com',
  hours: 'Monday – Saturday: 8:00 AM – 7:30 PM',
  hoursNote: '24x7 Emergency Field Mobilization',
  years: '10+',
  since: '2014',
  logo: '/pramodya.png',
  serving: 'Raniganj, Asansol, Durgapur, Kolkata, Sikkim, Assam & Pan-India',
  credentials: ['Govt. Approved Contractor', 'DGCA Certified UAV Pilots', 'BLRO / DLRO Compliant'],
};

export const positioning = {
  headline: 'Precision Land Surveying & Aerial Drone Intelligence',
  sub: 'Sub-centimeter RTK DGPS accuracy, drone photogrammetry & LiDAR surveys. Trusted for Sikkim Airport, Guwahati Airport and extensive forest mapping.',
  mission:
    "We built Pramodya Group with a single purpose: to eliminate geospatial uncertainty and deliver millimeter precision to India's critical infrastructure.",
  signature: 'S.P.D',
  story1:
    'From complex geodetic mountain surveys at Sikkim Airport and runway alignments at Guwahati Airport, to dense forest canopy mapping and West Bengal cadastral demarcation, we deliver uncompromising quality.',
  story2:
    'Your projects demand rock-solid precision, not approximation. Let our DGPS fleet and autonomous aerial drones handle the terrain, so you build with complete confidence.',
};

export const stats = [
  { value: '10+', label: 'Years as Govt. contractor' },
  { value: '± 8 mm', label: 'RTK horizontal accuracy' },
  { value: '1.2 cm', label: 'Drone GSD per pixel' },
  { value: '24 h', label: 'Field team mobilisation' },
];

export const milestones = [
  { title: 'Sikkim Airport', detail: 'Geodetic survey in mountain terrain' },
  { title: 'Guwahati Airport', detail: 'Runway & OLS survey' },
  { title: 'Forest Mapping', detail: 'Extensive canopy LiDAR' },
  { title: 'Raniganj HQ', detail: '10+ years Govt. contractor' },
];

export type ServiceCategory = 'dgps' | 'drone' | 'airport' | 'cadastral';

export const serviceCategories: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'dgps', label: 'DGPS & Topo' },
  { id: 'drone', label: 'Drone & Forestry' },
  { id: 'airport', label: 'Airports & Infra' },
  { id: 'cadastral', label: 'Cadastral / BLRO' },
];

export const services = [
  {
    id: 'dgps',
    category: 'dgps' as ServiceCategory,
    title: 'DGPS & RTK Geodetic Survey',
    short: 'Sub-centimeter ground control, boundary pillars and geo-referencing.',
    description:
      'Multi-constellation RTK GNSS surveying providing sub-centimeter geodetic ground control points (GCPs), boundary pillars, and geo-referencing for government & private lands.',
    deliverables: ['UTM/WGS84 Coordinates', 'GCP Benchmark Reports', 'AutoCAD DWG Grid', 'BLRO Geo-tags'],
    accuracy: '± 8 mm + 1 ppm RTK',
    badge: 'Core Specialty',
  },
  {
    id: 'drone',
    category: 'drone' as ServiceCategory,
    title: 'Drone Aerial Mapping & Photogrammetry',
    short: 'DGCA-compliant UAV flights, orthomosaics, DEM/DSM and 3D models.',
    description:
      'DGCA-compliant UAV flights capturing ultra-high resolution aerial imagery, 3D digital elevation models (DEM), digital surface models (DSM), and orthomosaics with 1.2 cm/pixel GSD.',
    deliverables: ['4K Orthomosaic GeoTIFF', '3D Point Cloud (.LAS)', 'DEM / DTM Elevation', 'Video Flythrough'],
    accuracy: '1.2 cm/pixel GSD',
    badge: 'Advanced UAV',
  },
  {
    id: 'forest',
    category: 'drone' as ServiceCategory,
    title: 'Forest Mapping & Canopy LiDAR',
    short: 'LiDAR through dense canopy for reserve boundaries and corridors.',
    description:
      'Advanced LiDAR and aerial multispectral mapping through dense jungle canopies to establish reserve forest boundaries, environmental corridors, and topographical profiles.',
    deliverables: ['Ground Classification DTM', 'Forest Boundary Cadastre', 'Canopy Height Model', 'GIS GeoJSON Layers'],
    accuracy: 'Dense Canopy Penetration',
    badge: 'Forestry Approved',
  },
  {
    id: 'airport',
    category: 'airport' as ServiceCategory,
    title: 'Airport Runway & Geodetic Alignment',
    short: 'Runway profiling and OLS mapping proven at Sikkim and Guwahati.',
    description:
      'High-precision runway profiling, Obstacle Limitation Surface (OLS) mapping, and geodetic network fixing proven in major aviation hubs like Sikkim & Guwahati Airports.',
    deliverables: ['OLS Clearance Profiles', 'Runway Longitudinal Gradients', 'Pavement Spot Levels', 'ICAO/DGCA Compliance'],
    accuracy: 'Aviation Standard ±3mm',
    badge: 'Aviation Landmark',
  },
  {
    id: 'contour',
    category: 'dgps' as ServiceCategory,
    title: 'Topographical & Contour Survey',
    short: '3D terrain with 0.25 / 0.5 / 1.0 m contours for civil master plans.',
    description:
      'Comprehensive 3D terrain mapping with custom contour intervals (0.25m / 0.5m / 1.0m), spot levels, structural features, and slope analysis for civil engineering master plans.',
    deliverables: ['AutoCAD Civil 3D Contours', 'Spot Level Matrix', 'Cross-Sections & Profiles', 'Slope Analysis'],
    accuracy: '± 10 mm Elevation',
    badge: 'Civil Design',
  },
  {
    id: 'cadastral',
    category: 'cadastral' as ServiceCategory,
    title: 'Cadastral & Land Demarcation',
    short: 'Mouza RS/LR maps over live DGPS boundaries for BLRO/DLRO mutation.',
    description:
      'Superimposition of West Bengal Mouza RS/LR maps over live DGPS field boundaries. Full verification and demarcation for DLRO/BLRO mutation, partition, and court compliance.',
    deliverables: ['Mouza Superimposed Map', 'Khatian & Dag Boundary', 'Demarcation Pillar Plan', 'Certified Legal Report'],
    accuracy: 'Govt. BLRO Standard',
    badge: 'Govt. Compliance',
  },
  {
    id: 'alignment',
    category: 'airport' as ServiceCategory,
    title: 'Highway, Rail & Pipeline Alignment',
    short: 'Route corridors for NHAI roads, rail sidings, pipelines and conveyors.',
    description:
      'Route corridor surveying for NHAI roads, railway sidings, transmission lines, water supply pipelines, and industrial conveyor belts across Eastern India.',
    deliverables: ['Centerline Alignment Plan', 'Longitudinal Profiles', 'Right-of-Way (RoW) Maps', 'Bridge / Culvert Levels'],
    accuracy: 'Total Station + DGPS',
    badge: 'Infrastructure',
  },
  {
    id: 'gis',
    category: 'cadastral' as ServiceCategory,
    title: 'GIS Mapping & Spatial Database',
    short: 'CAD to GIS layers, geodatabases and web-GIS portals.',
    description:
      'Conversion of raw survey CAD data into structured GIS layers, enterprise geodatabases, and web-GIS portals with attributed land records and satellite imagery integration.',
    deliverables: ['ESRI Shapefiles / GeoJSON', 'Geo-Database (.gdb)', 'Web GIS Dashboard', 'Land Parcel Attribute DB'],
    accuracy: 'GIS Level of Detail (LOD)',
    badge: 'Smart City & GIS',
  },
];

export const fleet = [
  {
    name: 'Trimble & CHCNAV RTK DGPS Receivers',
    category: 'Geodetic GNSS',
    specs: '800+ Tracking Channels • GPS, GLONASS, Galileo, BeiDou, NavIC • 8mm Horizontal RTK Accuracy',
    desc: 'Dual-frequency geodetic RTK receivers for high-order control networks, cadastral pillars, and centimeter-perfect boundary baselines.',
    features: ['Real-Time Kinematic (RTK)', 'Long-range UHF & 4G Base/Rover', 'Sub-cm Repeatability'],
    tag: 'Millimeter Precision',
  },
  {
    name: 'DJI Matrice & Mavic 3 Enterprise RTK UAVs',
    category: 'Aerial Drone Fleet',
    specs: '4/3 CMOS Mechanical Shutter • Centimeter-level RTK Positioning • 45-min Flight Endurance',
    desc: 'DGCA-compliant enterprise survey drones with photogrammetric sensors and LiDAR payloads for rapid large-scale topographical mapping.',
    features: ['1.2 cm/pixel GSD', 'Thermal & Multispectral capable', 'Automated Grid Missions'],
    tag: 'DGCA Certified UAV',
  },
  {
    name: 'Leica & Topcon 1" Precision Total Stations',
    category: 'Optical Surveying',
    specs: '1-Second Angular Accuracy • 5000m Prism Range • Dual Axis Electronic Compensator',
    desc: 'For dense built-up zones, bridge alignments, railway track profiling, and steep quarry high-walls where line-of-sight precision is critical.',
    features: ['Reflectorless EDM 1000m', 'Laser Plummet & Auto-target', 'Cadastral Pinpoint Spot'],
    tag: '1-Second Angle Standard',
  },
  {
    name: 'GIS & Photogrammetry Processing Lab',
    category: 'Software & Cloud',
    specs: 'Pix4Dmapper • Agisoft Metashape • AutoCAD Civil 3D • ArcGIS Pro • Global Mapper',
    desc: 'In-house GPU workstations processing raw drone point clouds into contours, Mouza geo-overlays, and 3D terrain meshes.',
    features: ['Full West Bengal Mouza Database', 'AutoCAD DWG/DXF Ready', 'Automated Volumetric Cut/Fill'],
    tag: 'Govt. Format Ready',
  },
];

export const whyUs = [
  {
    title: 'Govt. Approved Contractor',
    desc: 'Officially registered government survey contractor with 10+ years of unblemished performance across West Bengal state departments and municipal bodies.',
  },
  {
    title: 'Aviation & Airport Expertise',
    desc: 'Proven credentials executing high-precision geodetic and obstacle limitation surveys for landmark projects like Sikkim Airport and Guwahati Airport.',
  },
  {
    title: 'Forest & LiDAR Specialization',
    desc: 'Deep capabilities in dense canopy penetration, forest department boundary demarcations, environmental impact zones, and GIS spatial data generation.',
  },
  {
    title: 'Rapid 24-Hour Deployment',
    desc: 'Headquartered in Raniganj, our field survey teams mobilize to any site across Paschim Bardhaman, Durgapur, Asansol, and pan-Bengal within 24 hours.',
  },
  {
    title: '100% BLRO / DLRO Approval',
    desc: 'Our land demarcation drawings, Khatian/Dag reports, and boundary pillar layouts comply 100% with West Bengal Land & Land Reforms guidelines.',
  },
  {
    title: 'DGCA Certified UAV Pilots',
    desc: 'Aerial drone operations are conducted by licensed, DGCA-certified remote pilots adhering strictly to civil aviation safety regulations.',
  },
];

export const samplePrompts = [
  { label: '50-Acre DGPS Topo', text: 'I need a 50-acre DGPS topographical survey in Raniganj with 0.5m contour CAD drawings and drone orthomosaic by next week.' },
  { label: 'Airport Spec', text: 'Need geodetic DGPS runway & boundary survey similar to Sikkim Airport & Guwahati Airport standards.' },
  { label: 'Forest LiDAR', text: 'Require high-density drone LiDAR aerial photogrammetry and forest mapping / mining volume calculations.' },
  { label: 'BLRO Cadastral', text: 'Looking for cadastral land boundary demarcation with BLRO approved georeferenced RTK coordinates in Paschim Bardhaman.' },
];

export const contactSurveyTypes = [
  'DGPS Topographical Survey',
  'Drone Aerial Mapping',
  'Forest Mapping & LiDAR',
  'Airport & Runway Survey',
  'Cadastral Land Demarcation',
  'Mining Volumetric Survey',
  'Hydrographic & Canal',
];

export const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Estimator', href: '#estimator' },
  { name: 'Fleet', href: '#technology' },
  { name: 'Projects', href: '#vision' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Contact', href: '#contact' },
];

export const sectors = ['Airports Authority', 'Forest Dept.', 'NHAI Corridors', 'Mining Estates', 'Municipal Bodies', 'Railways', 'Smart City GIS', 'BLRO / DLRO'];

// Royalty-free photography (Unsplash) used across designs.
const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const photos = {
  droneDark: u('1508614589041-895b88991e3e'),
  droneForest: u('1473968512647-3e447244af8f'),
  aerialSite: u('1541888946425-d81bb19240f5'),
  siteTopDown: u('1504307651254-35680f356dfd'),
  solarAerial: u('1497435334941-8c899ee9e8e9'),
  sunriseField: u('1500382017468-9049fed747ef'),
  mountains: u('1506905925346-21bda4d32df4'),
  valley: u('1464822759023-fed622ff2c3b'),
  blueprint: u('1542621334-a254cf47733d'),
  drafting: u('1503387762-592deb58ef4e'),
  airport: u('1569154941061-e231b4725ef1'),
  forestFloor: u('1577495508048-b635879837f1'),
  powerLines: u('1473341304170-971dccb5ac1e'),
  map: u('1524661135-423995f22d0b'),
};
