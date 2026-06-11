export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  images: string[];
  rating: number;
  reviewCount: number;
  materials: string[];
  availableSizes?: string[];
  availableColors: string[];
  productionDays: number;
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  customizable: boolean;
  tags: string[];
}

export type ProductCategory =
  | "vestuario"
  | "decoracao"
  | "amigurumi"
  | "acessorios"
  | "bebe"
  | "personalizados";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  customNote?: string;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  address?: Address;
  paymentMethod?: string;
}

export type OrderStatus =
  | "pendente"
  | "confirmado"
  | "em_producao"
  | "enviado"
  | "entregue"
  | "cancelado";

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  isAdmin?: boolean;
  avatar?: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Category {
  id: ProductCategory;
  name: string;
  icon: string;
  sfSymbol: string;
}

export const CATEGORIES: Category[] = [
  { id: "vestuario", name: "Vestuário", icon: "scissors", sfSymbol: "tshirt" },
  { id: "decoracao", name: "Decoração", icon: "home", sfSymbol: "house" },
  { id: "amigurumi", name: "Amigurumi", icon: "star", sfSymbol: "star" },
  { id: "acessorios", name: "Acessórios", icon: "tag", sfSymbol: "tag" },
  { id: "bebe", name: "Bebé", icon: "heart", sfSymbol: "heart" },
  { id: "personalizados", name: "Personalizados", icon: "edit-2", sfSymbol: "pencil" },
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pendente: "Pendente",
  confirmado: "Confirmado",
  em_producao: "Em Produção",
  enviado: "Enviado",
  entregue: "Entregue",
  cancelado: "Cancelado",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pendente: "#F39C12",
  confirmado: "#2980B9",
  em_producao: "#8E44AD",
  enviado: "#27AE60",
  entregue: "#2ECC71",
  cancelado: "#E74C3C",
};
