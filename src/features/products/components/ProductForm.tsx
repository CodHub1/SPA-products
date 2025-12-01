"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ProductInput } from "../types";

export const productFormSchema = z.object({
  title: z.string().trim().min(3, "Минимум 3 символа"),
  description: z.string().trim().min(10, "Добавьте описание длиннее"),
  price: z.number().positive("Цена должна быть больше 0"),
  category: z.string().trim().min(2, "Категория обязательна"),
  imageUrl: z
    .string()
    .trim()
    .url("Введите корректную ссылку на изображение"),
  brand: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || undefined),
});

type Props = {
  defaultValues?: Partial<ProductInput>;
  onSubmit: (values: ProductInput) => Promise<void> | void;
  submitLabel: string;
};

export function ProductForm({ defaultValues, onSubmit, submitLabel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProductInput>({
    resolver: zodResolver(productFormSchema),
    mode: "onBlur",
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      price: defaultValues?.price ?? 0,
      category: defaultValues?.category ?? "",
      imageUrl: defaultValues?.imageUrl ?? "",
      brand: defaultValues?.brand ?? "",
    },
  });

  const submitHandler = handleSubmit(async (values) => {
    await onSubmit(values);
    if (!defaultValues) {
      reset();
    }
  });

  const renderFieldError = (field?: { message?: string }) =>
    field?.message ? (
      <p className="text-xs text-rose-600">{field.message}</p>
    ) : null;

  return (
    <form
      onSubmit={submitHandler}
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-100"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="text-sm font-medium text-slate-600">
            Название
          </label>
          <input
            id="title"
            type="text"
            placeholder="Например, iPhone 15"
            {...register("title")}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
          {renderFieldError(errors.title)}
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="category"
            className="text-sm font-medium text-slate-600"
          >
            Категория
          </label>
          <input
            id="category"
            type="text"
            placeholder="electronics"
            {...register("category")}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
          {renderFieldError(errors.category)}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="price"
            className="text-sm font-medium text-slate-600"
          >
            Цена, $
          </label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            {...register("price", { valueAsNumber: true })}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
          {renderFieldError(errors.price)}
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="brand"
            className="text-sm font-medium text-slate-600"
          >
            Бренд
          </label>
          <input
            id="brand"
            type="text"
            placeholder="Apple"
            {...register("brand")}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
          {renderFieldError(errors.brand)}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="imageUrl"
          className="text-sm font-medium text-slate-600"
        >
          Ссылка на изображение
        </label>
        <input
          id="imageUrl"
          type="url"
          placeholder="https://..."
          {...register("imageUrl")}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        />
        {renderFieldError(errors.imageUrl)}
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="description"
          className="text-sm font-medium text-slate-600"
        >
          Описание
        </label>
        <textarea
          id="description"
          rows={4}
          placeholder="Коротко расскажите о продукте"
          {...register("description")}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        />
        {renderFieldError(errors.description)}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
      >
        {isSubmitting ? "Сохраняем..." : submitLabel}
      </button>
    </form>
  );
}

