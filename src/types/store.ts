export type PageRoute =
  | 'home'
  | 'catalog'
  | 'men'
  | 'women'
  | 'kids'
  | 'new'
  | 'sale'
  | 'favorites'
  | 'cart'
  | 'about'
  | 'contact';

export type AudienceCategory = 'Erkaklar' | 'Ayollar' | 'Bolalar';

export type StyleInspiration =
  | 'AeroStride'
  | 'CourtLab'
  | 'UrbanForm'
  | 'TrailApex'
  | 'VelvetRun';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'discount';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  secondaryHex: string;
  accentHex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brandStyle: StyleInspiration;
  inspiredNote: string;
  category: AudienceCategory;
  isNew: boolean;
  isFeatured?: boolean;
  price: number;
  oldPrice?: number;
  sizes: number[];
  colors: ColorOption[];
  imageUrl?: string;
  vectorSilhouette?: 'runner' | 'court' | 'junior';
  shortDesc: string;
  fullDesc: string;
  specs: {
    upper: string;
    sole: string;
    weight: string;
    purpose: string;
  };
}

export interface CartItem {
  key: string;
  productId: string;
  selectedSize: number;
  selectedColorId: string;
  quantity: number;
}

export interface OrderFormValues {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  deliveryMethod: 'courier' | 'pickup';
  paymentMethod: 'cash_on_delivery' | 'card_on_delivery';
  note: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliveryMethod: 'courier' | 'pickup';
  paymentMethod: 'cash_on_delivery' | 'card_on_delivery';
  items: Array<{
    productId: string;
    name: string;
    sku: string;
    size: number;
    colorName: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  statusText: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
