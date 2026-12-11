import { useMemo, useState } from 'react';

export const surveyTypeOptions = [
  { id: 'dgps_topo', name: 'DGPS Topographical & Contour Survey', basePerAcre: 450, minDays: 2 },
  { id: 'drone_uav', name: 'Drone Aerial Mapping & 3D Photogrammetry', basePerAcre: 550, minDays: 1 },
  { id: 'forest_lidar', name: 'Forest Mapping & Canopy LiDAR Survey', basePerAcre: 650, minDays: 3 },
  { id: 'cadastral', name: 'Cadastral & BLRO Boundary Demarcation', basePerAcre: 600, minDays: 2 },
];

export const terrainOptions = [
  { id: 'plain', name: 'Plain Open / Agricultural Land', multiplier: 1.0 },
  { id: 'undulated', name: 'Undulated / Semi-Hilly Terrain', multiplier: 1.2 },
  { id: 'dense', name: 'Dense Forest / Hill Slope', multiplier: 1.4 },
  { id: 'mining', name: 'Active Mining / Airport Runway', multiplier: 1.3 },
];

export const deliverableOptions = [
  { id: 'dwg', name: 'AutoCAD 2D/3D (.DWG & .DXF)', cost: 1500 },
  { id: 'contour', name: '0.5m Contour Topo Maps', cost: 2000 },
  { id: 'ortho', name: '4K Drone Orthomosaic GeoTIFF', cost: 3500 },
  { id: 'dem', name: 'Digital Elevation Model (DEM/DTM)', cost: 2500 },
  { id: 'report', name: 'Certified Report with Surveyor Seal', cost: 1500 },
  { id: 'blro', name: 'BLRO/DLRO Georeferencing Sheet', cost: 3000 },
];

export const MIN_FEE = 12000;

export function computeEstimate(surveyType: string, acres: number, terrain: string, deliverables: string[]) {
  const survey = surveyTypeOptions.find((s) => s.id === surveyType) ?? surveyTypeOptions[0];
  const terr = terrainOptions.find((t) => t.id === terrain) ?? terrainOptions[0];
  const base = acres * survey.basePerAcre * terr.multiplier;
  const extras = deliverables.reduce((sum, id) => sum + (deliverableOptions.find((d) => d.id === id)?.cost ?? 0), 0);
  const total = Math.max(MIN_FEE, Math.round((base + extras) / 500) * 500);
  const days = Math.max(survey.minDays, Math.ceil(acres / (surveyType === 'drone_uav' ? 80 : 25)) + 1);
  return { survey, terrainInfo: terr, total, days, bigha: +(acres * 3.025).toFixed(1) };
}

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

/** All estimator state + derived numbers. Designs render it however they like. */
export function useEstimator() {
  const [surveyType, setSurveyType] = useState(surveyTypeOptions[0].id);
  const [acres, setAcresRaw] = useState(25);
  const [terrain, setTerrain] = useState(terrainOptions[0].id);
  const [deliverables, setDeliverables] = useState<string[]>(['dwg', 'contour', 'report']);
  const [location, setLocation] = useState('Raniganj / Paschim Bardhaman');
  const setAcres = (n: number) => setAcresRaw(Math.min(1000, Math.max(1, Math.round(n) || 1)));
  const toggleDeliverable = (id: string) =>
    setDeliverables((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const result = useMemo(() => computeEstimate(surveyType, acres, terrain, deliverables), [surveyType, acres, terrain, deliverables]);
  return { surveyType, setSurveyType, acres, setAcres, terrain, setTerrain, deliverables, toggleDeliverable, location, setLocation, ...result };
}

export type EstimatorState = ReturnType<typeof useEstimator>;
