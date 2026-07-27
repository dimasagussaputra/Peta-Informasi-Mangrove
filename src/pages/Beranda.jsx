import {
  QrCode,
  BookOpen,
  Compass,
  Sun,
  Moon,
} from "lucide-react";
import { useDarkMode } from "../context/DarkMode";

const features = [
  {
    icon: QrCode,
    label: "Scan QR Code",
    desc: "Scan di setiap titik lokasi kawasan mangrove.",
  },
  {
    icon: BookOpen,
    label: "Info Lengkap",
    desc: "Informasi lengkap tiap titik lokasi.",
  },
];

export default function Beranda() {
  const { dark, toggle } = useDarkMode();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-[url(/images/mangrove_home.png)] bg-cover bg-center before:absolute before:inset-0 before:bg-gradient-to-b before:from-black/60 before:to-black/40">
        <div className="relative z-10 px-5 pt-12 pb-8 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <img
                src="/images/logo pemerintah kota semarang.png"
                alt="Logo Pemerintah Kota Semarang"
                className="h-10 w-auto shrink-0"
              />
              <img
                src="/images/logo undip.png"
                alt="Logo Undip"
                className="h-10 w-auto shrink-0"
              />
              <div className="w-10 h-10 rounded-full border-[0.5px] border-emerald-500/80 overflow-hidden shadow-lg shrink-0">
                <img
                  src="/images/logo kkn tim 75.png"
                  alt="Logo KKN Tim 75"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <button
              onClick={toggle}
              className="w-10 h-10 bg-white/15 backdrop-blur rounded-xl flex items-center justify-center hover:bg-white/25 transition-all duration-200 cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Kawasan Konservasi Mangrove
          </h1>
          <p className="text-sm text-emerald-100 mt-1 font-medium">
            KKN-T Manggkang Circular Coast 75
          </p>
          <p className="text-xs text-emerald-100/80 mt-3 leading-relaxed max-w-xs">
            Sistem informasi digital berbasis QR Code. Temukan
            informasi setiap titik lokasi di kawasan konservasi mangrove cukup
            dengan scan.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10 translate-y-px">
          <svg
            viewBox="0 0 2880 48"
            preserveAspectRatio="none"
            className="w-[200%] h-[36px] text-white dark:text-gray-950 fill-current animate-wave"
          >
            <path d="M0,24 C160,44 320,4 480,24 C640,44 800,4 960,24 C1120,44 1280,4 1440,24 C1600,44 1760,4 1920,24 C2080,44 2240,4 2400,24 C2560,44 2720,4 2880,24 L2880,48 L0,48 Z" />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 mt-2 space-y-3">
        {/* Welcome Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 hover:shadow-md hover:shadow-emerald-200/50 dark:hover:shadow-emerald-900/50 active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 animate-scale-in-delay" style={{ animationDelay: "0ms" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
              <Compass size={18} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
                Selamat Datang
              </h2>
              <p className="text-xs text-gray-700 dark:text-gray-300 mt-0.5 leading-relaxed">
                Jelajahi keindahan kawasan mangrove melalui pengalaman digital
                interaktif.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 gap-3">
          {features.map((item, index) => (
            <div key={item.label} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 hover:shadow-md hover:shadow-emerald-200/50 dark:hover:shadow-emerald-900/50 active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 h-full animate-scale-in-delay" style={{ animationDelay: `${100 + index * 60}ms` }}>
              <div className="w-9 h-9 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-2.5">
                <item.icon
                  size={18}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              </div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
                {item.label}
              </h3>
              <p className="text-xs text-gray-700 dark:text-gray-300 mt-0.5">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="text-[11px] text-gray-600 dark:text-gray-400 text-center pb-4">
          Scan QR Code di setiap titik untuk melihat detail informasinya.
        </p>
      </div>
    </div>
  );
}
