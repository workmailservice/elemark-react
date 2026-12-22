import type { ReactNode } from 'react';
import { BeakerIcon, BeamIcon, BuildingIcon, FactoryIcon, FurnaceIcon, MixerIcon } from '../components/Icons';

export interface Industry {
  name: string;
  description: string;
  icon: ReactNode;
}

export const INDUSTRIES: Industry[] = [
  {
    name: 'Construction & Infrastructure',
    description: 'Highways, bridges, metros, dams and high-rise projects.',
    icon: <BuildingIcon size={30} strokeWidth={1.4} />,
  },
  {
    name: 'Concrete Admixture Manufacturers',
    description: 'Raw materials for admixture formulation and blending.',
    icon: <BeakerIcon size={30} strokeWidth={1.4} />,
  },
  {
    name: 'Ready-Mix Concrete (RMC)',
    description: 'Workability, slump retention and setting control.',
    icon: <MixerIcon size={30} strokeWidth={1.4} />,
  },
  {
    name: 'Ferro Alloy Industry',
    description: 'Manganese feed for ferro-manganese and silico-manganese.',
    icon: <FurnaceIcon size={30} strokeWidth={1.4} />,
  },
  {
    name: 'Steel Industry',
    description: 'Manganese units for alloying and deoxidation.',
    icon: <BeamIcon size={30} strokeWidth={1.4} />,
  },
  {
    name: 'Chemical & Mineral Processing',
    description: 'Feedstock for manganese chemicals and industrial processes.',
    icon: <FactoryIcon size={30} strokeWidth={1.4} />,
  },
];
