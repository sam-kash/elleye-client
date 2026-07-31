import { FaTimes } from "react-icons/fa";

export default function TrailerModal({ isOpen, onClose, videoId, title }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#171717] shadow-2xl shadow-black">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#F4DB25]">
            Official Trailer — {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-zinc-800 text-zinc-400 transition hover:bg-[#D12B2B] hover:text-white"
          >
            <FaTimes />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId || "dQw4w9WgXcQ"}?autoplay=1`}
            title={`${title} Official Trailer`}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
