export default function SearchBar({ query, setQuery, handleSearch, suggested }) {
  return (
    <div className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 mb-14 border border-white/10">
      <div className="flex gap-4 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search images..."
          className="flex-1 px-5 py-3 rounded-xl bg-slate-900 border border-white/10 focus:outline-none"
        />
       <button
  onClick={handleSearch}
  className="px-6 py-3 rounded-2xl bg-emerald-400 text-black font-semibold flex items-center gap-2 
             hover:bg-emerald-500 transition shadow-lg hover:shadow-[0_0_15px_rgba(0,123,255,0.7)]"
>
  🔍 Search
</button>

      </div>

      <div className="flex flex-wrap gap-3">
        {suggested.map((item) => (
          <button
            key={item}
            onClick={() => setQuery(item)}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-emerald-400 hover:text-black transition text-sm"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
