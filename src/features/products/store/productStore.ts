import { create } from "zustand";
import type { Product, ProductFilter, ProductInput } from "../types";

type ApiProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail?: string;
  images?: string[];
  rating?: number;
  stock?: number;
  brand?: string;
};

type ProductsResponse = {
  products: ApiProduct[];
};

type ProductState = {
  products: Product[];
  status: "idle" | "loading" | "ready" | "error";
  error: string | null;
  filter: ProductFilter;
  searchQuery: string;
  categoryFilter: string;
  page: number;
  pageSize: number;
  nextLocalId: number;
  fetchProducts: () => Promise<void>;
  ensureProduct: (id: number) => Promise<Product | undefined>;
  toggleLike: (id: number) => void;
  removeProduct: (id: number) => void;
  addProduct: (payload: ProductInput) => Product;
  editProduct: (id: number, payload: ProductInput) => void;
  setFilter: (filter: ProductFilter) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setPage: (page: number) => void;
  getProductById: (id: number) => Product | undefined;
};

const API_URL = "https://dummyjson.com/products";
const FALLBACK_IMAGE = "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg";

const normalizeProduct = (product: ApiProduct): Product => ({
  id: product.id,
  title: product.title,
  description: product.description,
  price: product.price,
  category: product.category,
  thumbnail: product.thumbnail ?? product.images?.[0] ?? FALLBACK_IMAGE,
  images: product.images ?? [],
  rating: product.rating,
  stock: product.stock,
  brand: product.brand,
  source: "api",
  liked: false,
  createdAt: new Date().toISOString(),
});

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  status: "idle",
  error: null,
  filter: "all",
  searchQuery: "",
  categoryFilter: "all",
  page: 1,
  pageSize: 12,
  nextLocalId: -1,
  async fetchProducts() {
    const { status } = get();
    if (status === "loading") {
      return;
    }

    set({ status: "loading", error: null });
    try {
      const response = await fetch(`${API_URL}?limit=100`);
      if (!response.ok) {
        throw new Error("Не удалось получить список продуктов.");
      }
      const data: ProductsResponse = await response.json();
      const incoming = data.products.map(normalizeProduct);

      set((state) => {
        const localProducts = state.products.filter(
          (product) => product.source === "local",
        );
        const merged = incoming.map((product) => {
          const existing = state.products.find((item) => item.id === product.id);
          return existing ? { ...product, liked: existing.liked } : product;
        });

        return {
          products: [...localProducts, ...merged],
          status: "ready",
        };
      });
    } catch (error) {
      set({
        status: "error",
        error:
          error instanceof Error
            ? error.message
            : "Произошла непредвиденная ошибка.",
      });
    }
  },
  async ensureProduct(id) {
    const existing = get().products.find((product) => product.id === id);
    if (existing) {
      return existing;
    }

    set({ status: "loading", error: null });
    try {
      const response = await fetch(`${API_URL}/${id}`);
      if (!response.ok) {
        throw new Error("Карточка не найдена.");
      }
      const data: ApiProduct = await response.json();
      const product = normalizeProduct(data);
      set((state) => ({
        products: [...state.products, product],
        status: "ready",
      }));
      return product;
    } catch (error) {
      set({
        status: "error",
        error:
          error instanceof Error ? error.message : "Не удалось загрузить продукт.",
      });
      return undefined;
    }
  },
  toggleLike(id) {
    set((state) => ({
      products: state.products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product,
      ),
    }));
  },
  removeProduct(id) {
    set((state) => ({
      products: state.products.filter((product) => product.id !== id),
    }));
  },
  addProduct(payload) {
    let newProduct: Product | null = null;
    set((state) => {
      const id = state.nextLocalId;
      newProduct = {
        id,
        title: payload.title,
        description: payload.description,
        price: payload.price,
        category: payload.category,
        thumbnail: payload.imageUrl,
        images: [payload.imageUrl],
        brand: payload.brand,
        source: "local",
        liked: false,
        createdAt: new Date().toISOString(),
      };

      return {
        products: [newProduct!, ...state.products],
        nextLocalId: id - 1,
      };
    });

    return newProduct!;
  },
  editProduct(id, payload) {
    set((state) => ({
      products: state.products.map((product) =>
        product.id === id
          ? {
              ...product,
              title: payload.title,
              description: payload.description,
              price: payload.price,
              category: payload.category,
              thumbnail: payload.imageUrl,
              images: [payload.imageUrl],
              brand: payload.brand,
              source: product.source,
            }
          : product,
      ),
    }));
  },
  setFilter(filter) {
    set({ filter, page: 1 });
  },
  setSearchQuery(query) {
    set({ searchQuery: query, page: 1 });
  },
  setCategoryFilter(category) {
    set({ categoryFilter: category, page: 1 });
  },
  setPage(page) {
    set(() => ({ page }));
  },
  getProductById(id) {
    return get().products.find((product) => product.id === id);
  },
}));

