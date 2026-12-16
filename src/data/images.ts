import type { ImageMetadata } from 'astro';

import heroFormaSuit from '../assets/images/hero-forma-suit.jpg';
import heroSuitCollarTie from '../assets/images/hero-suit-collar-tie.jpg';
import sewingMachineCloseup from '../assets/images/sewing-machine-closeup.jpg';
import fabricSwatches from '../assets/images/fabric-swatches.jpg';
import uniformSchool from '../assets/images/uniform-school.jpg';
import schoolChuridar from '../assets/images/school-churidar.jpg';
import schoolShirts from '../assets/images/school-shirts.jpg';
import schoolTrousers from '../assets/images/school-trousers.jpg';
import schoolSkirts from '../assets/images/school-skirts.jpg';
import uniformCorporate from '../assets/images/uniform-corporate.jpg';
import uniformHypermarket from '../assets/images/uniform-hypermarket.jpg';
import uniformHospital from '../assets/images/uniform-hospital.jpg';
import uniformNurse from '../assets/images/uniform-nurse.jpg';
import uniformIndustrial from '../assets/images/uniform-industrial.jpg';
import uniformCoverall from '../assets/images/uniform-coverall.jpg';
import uniformHospitality from '../assets/images/uniform-hospitality.jpg';
import uniformDressCodes from '../assets/images/uniform-dress-codes.jpg';

export const IMAGE_MAP: Record<string, ImageMetadata> = {
  'hero-forma-suit': heroFormaSuit,
  'hero-suit-collar-tie': heroSuitCollarTie,
  'sewing-machine-closeup': sewingMachineCloseup,
  'fabric-swatches': fabricSwatches,
  'uniform-school': uniformSchool,
  'school-churidar': schoolChuridar,
  'school-shirts': schoolShirts,
  'school-trousers': schoolTrousers,
  'school-skirts': schoolSkirts,
  'uniform-corporate': uniformCorporate,
  'uniform-hypermarket': uniformHypermarket,
  'uniform-hospital': uniformHospital,
  'uniform-nurse': uniformNurse,
  'uniform-industrial': uniformIndustrial,
  'uniform-coverall': uniformCoverall,
  'uniform-hospitality': uniformHospitality,
  'uniform-dress-codes': uniformDressCodes,
};

export function getImageAsset(key: string): ImageMetadata {
  return IMAGE_MAP[key] || heroSuitCollarTie;
}
