export default function ImageGrid({ images }) {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((img) => (
       <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-[0_0_20px_rgba(0,123,255,0.5)] transition-transform transform hover:scale-105">
  <img src={img.urls.small} alt={img.alt_description} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-end p-4 transition">
    <p className="text-sm">{img.user.name}</p>
  </div>
</div>

      ))}
    </div>
  );
}
