import Image from "next/image";
import { Heart, Trash2 } from "lucide-react";
import type { Product } from "../types";

type Props = {
  product: Product;
  onToggleLike: (id: number) => void;
  onDelete: (id: number) => void;
  onOpen: (id: number) => void;
};

export function ProductCard({
  product,
  onToggleLike,
  onDelete,
  onOpen,
}: Props) {
  return (
    <article
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-100 transition hover:-translate-y-1 hover:shadow-lg"
      onClick={() => onOpen(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(product.id);
        }
      }}
    >
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-slate-100">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700">
          {product.category}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {product.title}
            </h3>
            {product.brand && (
              <p className="text-xs text-slate-500">Бренд: {product.brand}</p>
            )}
          </div>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-medium text-white">
            ${product.price}
          </span>
        </div>
        <p className="card-text-clamp text-sm text-slate-600">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            {product.source === "local" && (
              <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-600">
                Пользовательский
              </span>
            )}
            <span>
              {new Date(product.createdAt).toLocaleDateString("ru-RU", {
                day: "2-digit",
                month: "short",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Переключить избранное"
              className={`rounded-full p-2 transition ${
                product.liked ? "text-rose-500" : "text-slate-500 hover:text-rose-400"
              }`}
              onClick={(event) => {
                event.stopPropagation();
                onToggleLike(product.id);
              }}
            >
              <Heart
                className={product.liked ? "fill-rose-500" : "fill-transparent"}
              />
            </button>
            <button
              type="button"
              aria-label="Удалить карточку"
              className="rounded-full p-2 text-slate-500 transition hover:text-rose-600"
              onClick={(event) => {
                event.stopPropagation();
                onDelete(product.id);
              }}
            >
              <Trash2 />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

