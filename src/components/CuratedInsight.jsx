export default function CuratedInsight({ curatedTitle, curatedDesc, insightText }) {
  return (
    <div className="max-w-6xl mx-auto flex gap-4 mb-10">
      <div className="flex-1 bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-3xl shadow-lg border border-white/10">
        <h1 className="text-2xl font-bold mb-1">{curatedTitle}</h1>
        <p className="opacity-60 text-sm">{curatedDesc}</p>
      </div>
      <div className="w-36 bg-white/10 text-black px-3 py-2 rounded-xl text-xs font-medium border border-white/20 flex items-center justify-center
                      transition-all duration-200 hover:bg-white/20 hover:shadow-xl hover:scale-105">
        {insightText}
      </div>
    </div>
  );
}
