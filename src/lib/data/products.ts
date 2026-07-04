import type { Product } from "@/lib/types";

export const CATEGORIES = [
  "Chicken",
  "Mutton",
  "Fish",
  "Rice",
  "Beverages",
  "Breakfast",
] as const;

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Chicken Biryani", category: "Chicken", price: 240, unit: "plate" },
  { id: "p2", name: "Butter Chicken", category: "Chicken", price: 280, unit: "plate" },
  { id: "p3", name: "Chicken 65", category: "Chicken", price: 220, unit: "plate" },
  { id: "p4", name: "Chicken Curry", category: "Chicken", price: 210, unit: "plate" },
  { id: "p5", name: "Chicken Fry", category: "Chicken", price: 230, unit: "plate" },
  { id: "p6", name: "Chicken Lollipop", category: "Chicken", price: 250, unit: "plate" },
  { id: "p7", name: "Mutton Biryani", category: "Mutton", price: 320, unit: "plate" },
  { id: "p8", name: "Mutton Curry", category: "Mutton", price: 300, unit: "plate" },
  { id: "p9", name: "Mutton Fry", category: "Mutton", price: 310, unit: "plate" },
  { id: "p10", name: "Mutton Kheema", category: "Mutton", price: 290, unit: "plate" },
  { id: "p11", name: "Fish Fry", category: "Fish", price: 260, unit: "plate" },
  { id: "p12", name: "Fish Curry", category: "Fish", price: 250, unit: "plate" },
  { id: "p13", name: "Prawns Fry", category: "Fish", price: 340, unit: "plate" },
  { id: "p14", name: "Fish Biryani", category: "Fish", price: 280, unit: "plate" },
  { id: "p15", name: "Steamed Rice", category: "Rice", price: 90, unit: "bowl" },
  { id: "p16", name: "Jeera Rice", category: "Rice", price: 130, unit: "bowl" },
  { id: "p17", name: "Veg Fried Rice", category: "Rice", price: 150, unit: "plate" },
  { id: "p18", name: "Curd Rice", category: "Rice", price: 110, unit: "bowl" },
  { id: "p19", name: "Sweet Lassi", category: "Beverages", price: 80, unit: "glass" },
  { id: "p20", name: "Buttermilk", category: "Beverages", price: 40, unit: "glass" },
  { id: "p21", name: "Fresh Lime Soda", category: "Beverages", price: 60, unit: "glass" },
  { id: "p22", name: "Masala Chai", category: "Beverages", price: 30, unit: "cup" },
  { id: "p23", name: "Soft Drink", category: "Beverages", price: 50, unit: "bottle" },
  { id: "p24", name: "Idli (2 pc)", category: "Breakfast", price: 60, unit: "plate" },
  { id: "p25", name: "Masala Dosa", category: "Breakfast", price: 90, unit: "plate" },
  { id: "p26", name: "Medu Vada (2 pc)", category: "Breakfast", price: 60, unit: "plate" },
  { id: "p27", name: "Poori (2 pc)", category: "Breakfast", price: 70, unit: "plate" },
  { id: "p28", name: "Upma", category: "Breakfast", price: 55, unit: "plate" },
];

export function productsByCategory(category: string) {
  return PRODUCTS.filter((p) => p.category === category);
}
