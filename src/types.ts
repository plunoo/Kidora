export interface Product {
  id: string;
  model: string;
  storage: string;
  price: number;
  deposit: number;
  weekly: number;
  monthly: number;
  category: 'Budget' | 'Mid-Range' | 'Flagship' | 'Accessories';
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}
