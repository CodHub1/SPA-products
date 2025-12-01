import type { ProductFilter } from "../types";

type Props = {
  searchQuery: string;
  onSearch: (value: string) => void;
  filter: ProductFilter;
  onFilterChange: (filter: ProductFilter) => void;
  categories: string[];
  categoryFilter: string;
  onCategoryChange: (category: string) => void;
};

const filterOptions: { value: ProductFilter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "favorites", label: "Избранное" },
];

export function ProductFilters({
  searchQuery,
  onSearch,
  filter,
  onFilterChange,
  categories,
  categoryFilter,
  onCategoryChange,
}: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100 lg:flex-row lg:items-center">
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor="search" className="text-sm font-medium text-slate-600">
          Поиск
        </label>
        <input
          id="search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Найти продукт..."
          className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <span className="text-sm font-medium text-slate-600">Фильтры</span>
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === option.value
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
              onClick={() => onFilterChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor="category" className="text-sm font-medium text-slate-600">
          Категория
        </label>
        <select
          id="category"
          value={categoryFilter}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        >
          <option value="all">Все категории</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

