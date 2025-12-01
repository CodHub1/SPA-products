"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useProductStore } from "../store/productStore";
import { ProductCard } from "./ProductCard";
import { ProductFilters } from "./ProductFilters";
import { Pagination } from "./Pagination";
import { ProductSkeleton } from "./ProductSkeleton";

export function ProductsPageContent() {
  const router = useRouter();
  const products = useProductStore((state) => state.products);
  const status = useProductStore((state) => state.status);
  const error = useProductStore((state) => state.error);
  const filter = useProductStore((state) => state.filter);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const categoryFilter = useProductStore((state) => state.categoryFilter);
  const page = useProductStore((state) => state.page);
  const pageSize = useProductStore((state) => state.pageSize);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const toggleLike = useProductStore((state) => state.toggleLike);
  const removeProduct = useProductStore((state) => state.removeProduct);
  const setFilter = useProductStore((state) => state.setFilter);
  const setSearchQuery = useProductStore((state) => state.setSearchQuery);
  const setCategoryFilter = useProductStore((state) => state.setCategoryFilter);
  const setPage = useProductStore((state) => state.setPage);

  useEffect(() => {
    if (!products.length) {
      void fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const categories = useMemo(() => {
    const unique = new Set(
      products
        .filter((product) => product.category)
        .map((product) => product.category),
    );
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let dataset = [...products];
    if (filter === "favorites") {
      dataset = dataset.filter((product) => product.liked);
    }
    if (categoryFilter !== "all") {
      dataset = dataset.filter((product) => product.category === categoryFilter);
    }
    if (searchQuery.trim()) {
      const normalized = searchQuery.trim().toLowerCase();
      dataset = dataset.filter(
        (product) =>
          product.title.toLowerCase().includes(normalized) ||
          product.description.toLowerCase().includes(normalized) ||
          product.category.toLowerCase().includes(normalized),
      );
    }
    return dataset;
  }, [products, filter, searchQuery, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  useEffect(() => {
    if (page !== currentPage) {
      setPage(currentPage);
    }
  }, [currentPage, page, setPage]);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const showEmptyState = status === "ready" && filteredProducts.length === 0;

  return (
    <section className="flex w-full flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Каталог продуктов
        </h1>
        <p className="text-sm text-slate-500">
          Лайкайте, удаляйте, создавайте новые карточки и работайте с избранным.
        </p>
      </div>

      <ProductFilters
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        filter={filter}
        onFilterChange={setFilter}
        categories={categories}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
      />

      {status === "error" && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      )}

      {status === "loading" && !products.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      ) : null}

      {showEmptyState ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
          Ничего не найдено. Попробуйте изменить фильтры или создайте продукт.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleLike={toggleLike}
              onDelete={removeProduct}
              onOpen={(id) => router.push(`/products/${id}`)}
            />
          ))}
        </div>
      )}

      {!showEmptyState && (
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </section>
  );
}

