export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  unit: string;
  brand: string;
  description: string;
  inStock: boolean;
  isPopular?: boolean;
}

export interface EstimateItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface DayHours {
  day: string;
  open: string;  // e.g., "08:30"
  close: string; // e.g., "20:30"
  label: string; // e.g., "8:30 AM – 8:30 PM"
  isClosed: boolean;
}
