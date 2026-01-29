export default function CuratedCollections({ collections }) {
  return (
    <div className="max-w-6xl mx-auto mt-16">
      <h2 className="text-2xl font-semibold mb-1">Collections</h2>
      <p className="opacity-60 mb-8">Curated starting point</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {collections.map((col) => (
          <div
  key={col.title}
  className="relative overflow-hidden rounded-3xl shadow-lg group cursor-pointer transform transition 
             hover:scale-105 hover:shadow-[0_0_25px_rgba(0,123,255,0.6)]"
>
  <img src={col.image} alt={col.title} className="w-full h-44 object-cover" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4 transition-opacity group-hover:opacity-100">
    <p className="text-white font-semibold">{col.title}</p>
  </div>
</div>

        ))}
      </div>
    </div>
  );
}
