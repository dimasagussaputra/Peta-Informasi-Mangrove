import { useParams, useNavigate, useLocation } from "react-router-dom";
import { dataMangrove } from "../data/dataMangrove";
import {
  ArrowLeft,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Ban,
  Camera,
  TreePine,
  Eye,
  BookOpen,
  Users,
  Leaf,
  ShieldBan,
} from "lucide-react";

const aktivitasIcons = [Camera, TreePine, Eye, BookOpen, Users, Leaf];

export default function DetailLokasi() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const data = dataMangrove[id];

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate("/scan");
    }
  };

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in">
        <div className="w-16 h-16 bg-red-50 dark:bg-red-900/30 rounded-xl flex items-center justify-center mb-4 animate-scale-in">
          <AlertTriangle size={28} className="text-red-500" />
        </div>
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
          Lokasi Tidak Ditemukan
        </h2>
        <p className="text-sm text-gray-700 dark:text-gray-400 mt-2 text-center leading-relaxed">
          QR Code yang Anda scan tidak sesuai dengan data lokasi yang tersedia.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-6 rounded-xl transition-all duration-200 cursor-pointer"
        >
          Kembali ke Scan
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative">
        {data.gambar && (
          <div className="w-full aspect-[4/3] overflow-hidden">
            <img
              src={data.gambar}
              alt={data.judul}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-900/20 to-transparent" />
          </div>
        )}
        <div className="absolute top-0 left-0 right-0 px-5 pt-10">
          <button
            onClick={handleBack}
            className="w-8 h-8 bg-black/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-black/30 transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft size={18} className="text-white" />
          </button>
        </div>
        <div className="absolute bottom-10 left-0 right-0 px-5">
          <h1 className="text-xl font-bold text-white leading-tight drop-shadow-sm">
            {data.judul}
          </h1>
          <div className="flex items-center gap-1.5 mt-2">
            <MapPin size={15} className="text-emerald-300" />
            <p className="text-sm text-emerald-100">{data.letak}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 -mt-6 space-y-3">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-300 dark:border-gray-600 p-4 relative z-10 animate-slide-up">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mb-2">
            Tentang Lokasi Ini
          </h3>
          <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
            {data.deskripsi}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-emerald-300 dark:border-emerald-700 p-4 hover:shadow-md active:shadow-md transition-all duration-200 animate-slide-up">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mb-3 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
            Aktivitas yang Dianjurkan
          </h3>
          <div className="space-y-2.5">
            {data.aktivitas.map((item, index) => {
              const Icon = aktivitasIcons[index % aktivitasIcons.length];
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 animate-fade-in"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-7 h-7 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{item}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-red-300 dark:border-red-800 p-4 hover:shadow-md active:shadow-md transition-all duration-200 animate-slide-up mb-3">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mb-3 flex items-center gap-2">
            <ShieldBan size={16} className="text-red-500 dark:text-red-400" />
            Aktivitas yang Dilarang
          </h3>
          <div className="space-y-2.5">
            {data.dilarang.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 animate-fade-in"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-7 h-7 bg-red-50 dark:bg-red-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <Ban size={14} className="text-red-400 dark:text-red-400" />
                  </div>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{item}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}