type Props = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, totalPages, onPageChange }: Props) {
  if (totalPages <= 1) {
    return null;
  }

  const goToPage = (value: number) => {
    if (value >= 1 && value <= totalPages) {
      onPageChange(value);
    }
  };

  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm shadow-slate-100">
      <button
        type="button"
        onClick={() => goToPage(page - 1)}
        disabled={page === 1}
        className="rounded-full px-4 py-2 font-medium text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100"
      >
        Назад
      </button>
      <span className="text-slate-500">
        Страница {page} из {totalPages}
      </span>
      <button
        type="button"
        onClick={() => goToPage(page + 1)}
        disabled={page === totalPages}
        className="rounded-full px-4 py-2 font-medium text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100"
      >
        Далее
      </button>
    </div>
  );
}

