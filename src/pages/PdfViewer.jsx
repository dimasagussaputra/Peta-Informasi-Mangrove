import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

export default function PdfViewer() {
  const { filename } = useParams();
  const navigate = useNavigate();
  const imageUrl = `/images/${filename}.png`;

  return (
    <div className="flex flex-col h-dvh">
      <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 px-5 pt-10 pb-4 text-white flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 bg-white/15 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/25 transition-all duration-200 cursor-pointer shrink-0"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-sm font-bold truncate">Peta Kerapatan Mangrove</h1>
          <p className="text-[11px] text-emerald-100/80 mt-0.5">Gambar Peta</p>
        </div>
        <a
          href={imageUrl}
          download
          className="w-8 h-8 bg-white/15 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/25 transition-all duration-200 cursor-pointer shrink-0"
        >
          <Download size={18} />
        </a>
      </div>

      <div className="flex-1 bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 animate-scale-in-delay" style={{ animationDelay: "0ms" }}>
        <img
          src={imageUrl}
          alt="Peta Kerapatan Mangrove"
          className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
