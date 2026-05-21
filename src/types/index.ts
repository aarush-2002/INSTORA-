export type Screen = 'landing' | 'auth' | 'location' | 'home' | 'talk-and-find' | 'scan-and-search' | 'ai-entry' | 'checkout' | 'order-tracking' | 'product-detail' | 'account' | 'categories' | 'search-results';

export interface Message {
  role: 'user' | 'model';
  content: string;
  items?: Product[];
}

export interface Product {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  image: string;
  discount?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}
