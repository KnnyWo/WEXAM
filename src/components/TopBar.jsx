export default function TopBar() {
  return (
    <div className="max-w-6xl mx-auto flex justify-between items-center mb-10">
      <div className="flex items-center gap-2">
        <img
          src="https://i.pravatar.cc/36"
          alt="Profile"
          className="w-9 h-9 rounded-full border border-white/20"
        />
        <div>
          <p className="font-semibold text-sm leading-tight">Ken</p>
          <p className="text-[10px] opacity-50">Curated Gallery</p>
        </div>
      </div>
      <button className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition text-sm">
        Collection
      </button>
    </div>
  );
}
