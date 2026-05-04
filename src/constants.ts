import { Product, Order } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Tagliatelle al Limone",
    description: "Hand-rolled egg pasta infused with organic Amalfi lemons.",
    price: 12.50,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
    features: ["Organic Flour", "Free-range Eggs", "Hand-cut"],
    inventory: 45,
    origin: "Amalfi",
    dietary: ["Vegetarian"],
    reviews: [
      { id: "r1", userName: "Sophia L.", rating: 5, comment: "Absolutely divine! The lemon scent is refreshing.", date: "2024-03-10" },
      { id: "r2", userName: "James M.", rating: 4, comment: "Great texture, authentic taste.", date: "2024-02-28" }
    ]
  },
  {
    id: "p2",
    name: "Salsa di Pomodoro Ciliegino",
    description: "Sweet cherry tomato sauce with fresh basil and cold-pressed olive oil.",
    price: 8.90,
    category: "Sauces",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&q=80&w=800",
    features: ["Sun-ripened", "Small batch"],
    inventory: 120,
    origin: "Sicily",
    dietary: ["Vegan", "Gluten-free"],
    reviews: [
      { id: "r3", userName: "Marco P.", rating: 5, comment: "The sweetest tomatoes I've ever tasted.", date: "2024-03-15" }
    ]
  },
  {
    id: "p3",
    name: "Pecorino Romano DOP",
    description: "Aged 24 months, sharp and salty sheep's milk cheese.",
    price: 18.00,
    category: "Cheeses",
    image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&q=80&w=800",
    features: ["DOP Certified", "Aged 24m"],
    inventory: 12,
    origin: "Lazio",
    dietary: ["Gluten-free"],
  },
  {
    id: "p4",
    name: "Gluten-Free Penne Rigate",
    description: "Corn and rice blend pasta with the perfect 'al dente' texture.",
    price: 11.00,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1612966809572-7754f1abc4a9?auto=format&fit=crop&q=80&w=800",
    inventory: 50,
    origin: "Tuscany",
    dietary: ["Vegan", "Gluten-free"],
  },
  {
    id: "p5",
    name: "Puglian Truffle Oil",
    description: "Cold-pressed extra virgin olive oil infused with black summer truffles.",
    price: 24.00,
    category: "Sauces",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800",
    inventory: 15,
    origin: "Puglia",
    dietary: ["Vegan", "Gluten-free"],
  },
  {
    id: "p6",
    name: "The Amalfi Coast Kit",
    description: "Limoncello pasta, Lemon sauce, and artisanal sea salt.",
    price: 38.00,
    category: "Kits",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=800",
    inventory: 8,
    origin: "Amalfi",
    dietary: ["Vegetarian"],
  },
];

export const CATEGORIES = ["Pasta", "Sauces", "Cheeses", "Kits", "Sweets"];

export const MOCK_ORDERS: Order[] = [
  { id: "ORD-001", customerName: "Giuseppe Verdi", date: "2024-03-25", total: 68.40, status: "Delivered", items: 3 },
  { id: "ORD-002", customerName: "Giuseppe Verdi", date: "2024-03-27", total: 124.00, status: "Shipped", items: 5 },
];
