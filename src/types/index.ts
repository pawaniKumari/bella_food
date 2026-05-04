export type Category = "Pasta" | "Sauces" | "Cheeses" | "Kits";

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  features?: string[];
  inventory: number;
  origin: string;
  dietary?: string[];
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: "Pending" | "Shipped" | "Delivered";
  items: number;
}
