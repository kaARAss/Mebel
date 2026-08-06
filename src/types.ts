export type PageView = 'home' | 'collections' | 'wardrobe' | 'kitchens' | 'about' | 'contacts';

export type KitchenMaterialCategory = 'all' | 'marble' | 'wood' | 'steel';

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: 'kitchen' | 'wardrobe' | 'cabinet' | 'living';
  materialTag: 'marble' | 'wood' | 'steel';
  startingPriceUsd: number;
  image: string;
  gallery: string[];
  description: string;
  specifications: {
    materials: string;
    hardware: string;
    lighting: string;
    dimensions: string;
    productionTime: string;
  };
}

export interface Hotspot {
  id: string;
  title: string;
  description: string;
  xPercent: number; // 0 to 100
  yPercent: number; // 0 to 100
  materialType: string;
}

export interface ConsultationForm {
  category: string;
  roomDimensions: string;
  materialPreferences: string;
  hardware: string;
  lighting: string;
  userNotes: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
}

export interface ConsultationResponse {
  architecturalConcept: string;
  recommendedMaterials: string[];
  layoutHighlights: string[];
  estimatedPriceRange: string;
  nextSteps: string;
}
