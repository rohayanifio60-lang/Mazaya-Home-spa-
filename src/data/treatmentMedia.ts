import heroBodyMassageImg from '../assets/images/hero_body_massage_1798690817735.jpg';
import serviceLulurScrubImg from '../assets/images/service_lulur_scrub_1798690818437.jpg';
import serviceTotokWajahImg from '../assets/images/service_totok_wajah_1798690817832.jpg';
import serviceDeepTissueImg from '../assets/images/service_deep_tissue_1798690818099.jpg';
import serviceSwedishMassageImg from '../assets/images/service_swedish_massage_1798690819364.jpg';
import serviceLoveMassageImg from '../assets/images/service_love_massage_1798690819325.jpg';
import type { TreatmentId } from './editorialContent';

export const HERO_IMAGE = heroBodyMassageImg;

export const TREATMENT_IMAGES: Record<TreatmentId, string> = {
  'body-massage': heroBodyMassageImg,
  'massage-lulur': serviceLulurScrubImg,
  'totok-wajah': serviceTotokWajahImg,
  'deep-tissue': serviceDeepTissueImg,
  'swedish-massage': serviceSwedishMassageImg,
  'love-massage': serviceLoveMassageImg,
};
