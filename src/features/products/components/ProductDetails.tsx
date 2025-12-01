"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit3, Heart, Trash2 } from "lucide-react";
import { ProductForm } from "./ProductForm";
import { useProductStore } from "../store/productStore";
import type { ProductInput } from "../types";

type Props = {
  productId: number;
};

export function ProductDetails({ productId }: Props) {
  const router = useRouter();
  const product = useProductStore((state) =>
    state.products.find((item) => item.id === productId),
  );
  const ensureProduct = useProductStore((state) => state.ensureProduct);
  const toggleLike = useProductStore((state) => state.toggleLike);
  const removeProduct = useProductStore((state) => state.removeProduct);
  const editProduct = useProductStore((state) => state.editProduct);
  const status = useProductStore((state) => state.status);
  const error = useProductStore((state) => state.error);
  const [isEditing, setIsEditing] = useState(false);
  const isLoading =
    !product && (status === "idle" || status === "loading");

  useEffect(() => {
    if (!product) {
      void ensureProduct(productId);
    }
  }, [productId, product, ensureProduct]);

  if (isLoading) {
    return (
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-500">
        Загружаем данные...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-500">
        <p>Карточка не найдена. Возможно, она была удалена.</p>
        <Link
          href="/products"
          className="mx-auto rounded-full bg-slate-900 px-4 py-2 text-white"
        >
          Вернуться к продуктам
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    const accepted = window.confirm("Удалить карточку?");
    if (!accepted) {
      return;
    }
    removeProduct(product.id);
    router.push("/products");
  };

  const handleEdit = async (values: ProductInput) => {
    editProduct(product.id, values);
    setIsEditing(false);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/products"
            className="text-sm text-slate-500 transition hover:text-slate-900"
          >
            ← Назад к списку
          </Link>
          <h1 className="text-3xl font-semibold text-slate-900">
            {product.title}
          </h1>
          <p className="text-sm text-slate-500">{product.category}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleLike(product.id)}
            className={`rounded-full p-2 ${
              product.liked ? "text-rose-500" : "text-slate-500"
            }`}
          >
            <Heart
              className={product.liked ? "fill-rose-500" : "fill-transparent"}
            />
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="rounded-full p-2 text-slate-500 transition hover:text-slate-900"
          >
            <Edit3 />
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-full p-2 text-slate-500 transition hover:text-rose-600"
          >
            <Trash2 />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-100">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-slate-500">Стоимость</span>
            <span className="text-3xl font-semibold text-slate-900">
              ${product.price}
            </span>
          </div>
          <dl className="grid gap-4 text-sm text-slate-600">
            <div>
              <dt className="font-medium text-slate-500">Описание</dt>
              <dd>{product.description}</dd>
            </div>
            {product.brand && (
              <div>
                <dt className="font-medium text-slate-500">Бренд</dt>
                <dd>{product.brand}</dd>
              </div>
            )}
            {product.rating !== undefined && (
              <div>
                <dt className="font-medium text-slate-500">Рейтинг</dt>
                <dd>{product.rating.toFixed(1)}</dd>
              </div>
            )}
            {product.stock !== undefined && (
              <div>
                <dt className="font-medium text-slate-500">Остаток на складе</dt>
                <dd>{product.stock} шт.</dd>
              </div>
            )}
            <div>
              <dt className="font-medium text-slate-500">Источник</dt>
              <dd>{product.source === "local" ? "Создано пользователем" : "API"}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Обновлено</dt>
              <dd>
                {new Date(product.createdAt).toLocaleString("ru-RU", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {status === "error" && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      )}

      {isEditing && (
        <div>
          <h2 className="mb-2 text-xl font-semibold text-slate-900">
            Редактирование
          </h2>
          <ProductForm
            submitLabel="Обновить продукт"
            defaultValues={{
              title: product.title,
              description: product.description,
              price: product.price,
              category: product.category,
              imageUrl: product.thumbnail,
              brand: product.brand,
            }}
            onSubmit={handleEdit}
          />
        </div>
      )}
    </div>
  );
}

