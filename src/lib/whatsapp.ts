import { company } from '../content';
import type { EstimatorState } from './estimate';
import { inr } from './estimate';

let currentVariant = '';
export const setVariantTag = (id: string) => { currentVariant = id; };

const open = (body: string) => {
  const text = encodeURIComponent(`${body}\n\n[Design ${currentVariant.toUpperCase()}]`);
  window.open(`https://wa.me/${company.whatsapp}?text=${text}`, '_blank', 'noopener');
};

export const sendEstimateToWhatsApp = (e: EstimatorState) =>
  open(
    `Hello Pramodya Group Raniganj!\n\nI calculated a survey estimate on your website:\n` +
      `• Survey Type: ${e.survey.name}\n• Area: ${e.acres} Acres\n• Terrain: ${e.terrainInfo.name}\n` +
      `• Location: ${e.location}\n• Deliverables: ${e.deliverables.join(', ')}\n` +
      `• Estimated Duration: ~${e.days} Days\n• Estimated Range: ${inr(e.total)}\n\n` +
      `Please let me know when your survey team can visit the site for inspection.`
  );

export const estimateSummary = (e: EstimatorState) =>
  `Survey Type: ${e.survey.name}, Land Area: ${e.acres} Acres, Approx Estimate: ${inr(e.total)}`;

export const sendQuoteToWhatsApp = (q: { name: string; phone: string; location: string; prompt: string }) =>
  open(
    `Hello Pramodya Group Raniganj!\n\nI am requesting a rapid survey quote:\n` +
      `• Name: ${q.name || 'Client'}\n• Phone: ${q.phone || 'N/A'}\n• Location: ${q.location}\n` +
      `• Requirements: ${q.prompt || 'DGPS / Drone Survey in Raniganj'}\n\n` +
      `Please provide estimated cost & site inspection availability.`
  );

export const sendContactToWhatsApp = (f: { name: string; phone: string; location: string; surveyType: string; area: string; message: string }) =>
  open(
    `Hello Pramodya Group Raniganj!\n\nMy Name: ${f.name || 'Client'}\nPhone: ${f.phone || 'N/A'}\n` +
      `Project Location: ${f.location || 'Raniganj / West Bengal'}\nSurvey Type: ${f.surveyType}\n` +
      `Area: ${f.area || 'Not specified'}\nMessage: ${f.message || 'I would like to request a survey quotation.'}`
  );
