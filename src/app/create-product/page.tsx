"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductForm } from "@/features/products/components/ProductForm";
import { useProductStore } from "@/features/products/store/productStore";
import type { ProductInput } from "@/features/products/types";

export default function CreateProductPage() {
  const router = useRouter();
  const addProduct = useProductStore((state) => state.addProduct);

  const handleSubmit = async (values: ProductInput) => {
    addProduct(values);
    router.push("/products");
  };

  return (
    <section className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/products"
          className="w-fit text-sm text-slate-500 transition hover:text-slate-900"
        >
          ← Вернуться к списку
        </Link>
        <h1 className="text-2xl font-semibold text-slate-900">
          Создание продукта
        </h1>
        <p className="text-sm text-slate-500">
          Все данные сохраняются во внутреннем store и сразу появляются в списке
          продуктов.
        </p>
      </div>
      <ProductForm submitLabel="Сохранить продукт" onSubmit={handleSubmit} />
    </section>
  );
}

