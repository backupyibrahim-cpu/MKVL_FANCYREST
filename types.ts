
export interface Product {
  id: string;
  name: string;
  flavor: string;
  price: number;
  protein: number;
  calories: number;
  description: string;
  image: string;
  benefits: string[];
  isPopular?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  price: number;
  savings: string;
  itemCount: number;
  image: string;
  tag?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface RecommendationRequest {
  goal: 'muscle' | 'weight-loss' | 'energy' | 'recovery';
  flavorProfile: 'sweet' | 'salty' | 'fruity' | 'chocolate';
}

export interface RecommendationResponse {
  recommendedId: string;
  reason: string;
  tips: string[];
}

export type Page = 'home' | 'products' | 'bundles' | 'contact';
