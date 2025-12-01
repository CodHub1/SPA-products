export type ProductSource = "api" | "local";

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  images: string[];
  rating?: number;
  stock?: number;
  brand?: string;
  source: ProductSource;
  liked: boolean;
  createdAt: string;
};

export type ProductInput = {
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  brand?: string;
};

export type ProductFilter = "all" | "favorites";

