export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="flex justify-center items-center gap-4 mt-14">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 rounded-full bg-slate-700 hover:bg-slate-600 disabled:opacity-40 shadow-[0_0_10px_rgba(0,123,255,0.5)] transition"
      >
        Prev
      </button>

      <span className="opacity-70">{page} / {totalPages}</span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 rounded-full bg-slate-700 hover:bg-slate-600 disabled:opacity-40 shadow-[0_0_10px_rgba(0,123,255,0.5)] transition"
      >
        Next
      </button>
    </div>
  );
}
