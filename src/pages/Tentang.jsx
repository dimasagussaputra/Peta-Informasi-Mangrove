import {
  TreePine, Users, MapPin, QrCode, Smartphone, CheckCircle, Sun, Moon
} from "lucide-react";
import { useDarkMode } from "../context/DarkMode";

const steps = [
  {
    icon: MapPin,
    label: "Lihat Peta Signage",
    desc: "Temukan peta signage yang terpasang di kawasan konservasi mangrove.",
  },
  {
    icon: QrCode,
    label: "Scan QR Code",
    desc: "Scan QR Code pada peta untuk melihat detail titik lokasi.",
  },
  {
    icon: Smartphone,
    label: "Dapatkan Informasi",
    desc: "Lihat informasi dan aktivitas tiap titik lokasi.",
  },
  {
    icon: CheckCircle,
    label: "Nikmati Informasi",
    desc: "Jelajahi seluruh titik dan nikmati informasi setiap titik lokasi.",
  },
];

export default function Tentang() {
  const { dark, toggle } = useDarkMode();

  return (
    <div className="flex flex-col min-h-screen">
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
          <h1 className="text-2xl font-bold tracking-tight">Tentang</h1>
          <p className="text-sm text-emerald-100 mt-1">
            Informasi aplikasi dan kawasan konservasi mangrove
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none z-10 translate-y-px">
          <svg viewBox="0 0 2880 48" preserveAspectRatio="none" className="w-[200%] h-[36px] text-white dark:text-gray-950 fill-current animate-wave">
            <path d="M0,24 C160,44 320,4 480,24 C640,44 800,4 960,24 C1120,44 1280,4 1440,24 C1600,44 1760,4 1920,24 C2080,44 2240,4 2400,24 C2560,44 2720,4 2880,24 L2880,48 L0,48 Z" />
          </svg>
        </div>
      </div>

      <div className="flex-1 px-4 mt-2 space-y-3">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 flex items-center gap-3 hover:shadow-md active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 animate-scale-in-delay" style={{ animationDelay: "0ms" }}>
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
            <TreePine size={18} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 dark:text-gray-100 text-sm">Kawasan Konservasi Mangrove</h2>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5 leading-relaxed">
              Sistem informasi digital kawasan konservasi mangrove di Pantai Mangunharjo, Kelurahan Mangunharjo, Kecamatan Tugu, Kota Semarang.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 hover:shadow-md active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 animate-scale-in-delay" style={{ animationDelay: "100ms" }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
              <Users size={16} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm leading-snug">Tentang Kami</h3>
              <h4 className="font-bold text-gray-800 dark:text-gray-100 text-sm">Tim KKN-T Mangkang Circular Coast 75</h4>
              <p className="text-xs text-gray-700 dark:text-gray-300 mt-0.5 leading-relaxed">
               Mahasiswa Kuliah Kerja Nyata Tematik 75 Batch 3 yang berdedikasi mengembangkan sistem informasi digital berbasis QR Code untuk kawasan konservasi mangrove Kelurahan Mangunharjo, Kecamatan Tugu, Kota Semarang.
              </p>
            </div>
           </div>
                   </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 hover:shadow-md active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 animate-scale-in-delay" style={{ animationDelay: "680ms" }}>
          <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm mb-4 flex items-center gap-2">
            <Smartphone size={16} className="text-emerald-600 dark:text-emerald-400" />
            Cara Menggunakan
          </h3>
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-3 animate-scale-in-delay" style={{ animationDelay: `${320 + i * 80}ms` }}>
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {i + 1}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 bg-emerald-200 dark:bg-emerald-800 my-1" />
                  )}
                </div>
                <div className="pb-4 flex-1">
                  <div className="flex items-center gap-1.5">
                    <step.icon size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h4 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
                      {step.label}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-700 dark:text-gray-300 mt-0.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-3 hover:shadow-md hover:shadow-emerald-200/50 dark:hover:shadow-emerald-900/50 active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 cursor-pointer animate-scale-in-delay" style={{ animationDelay: "600ms" }}>
          <div className="flex justify-center gap-2 text-center">
            <div className="w-1/3 shrink-0 px-0.5">
              <p className="font-semibold text-gray-800 dark:text-gray-100 text-xs leading-tight whitespace-nowrap">Resgia Naibaho</p>
              <p className="text-[10px] text-gray-600 dark:text-gray-300 leading-tight whitespace-nowrap">Keperawatan / FK</p>
            </div>
            <div className="w-1/3 shrink-0 px-0.5">
              <p className="font-semibold text-gray-800 dark:text-gray-100 text-xs leading-tight whitespace-nowrap">Dimas Agus Saputra</p>
              <p className="text-[10px] text-gray-600 dark:text-gray-300 leading-tight whitespace-nowrap">Teknik Komputer / FT</p>
            </div>
            <div className="w-1/3 shrink-0 px-0.5">
              <p className="font-semibold text-gray-800 dark:text-gray-100 text-xs leading-tight whitespace-nowrap">Halid Mohammad</p>
              <p className="text-[10px] text-gray-600 dark:text-gray-300 leading-tight whitespace-nowrap">Manajemen / FEB</p>
            </div>
          </div>
        </div>

        <p className="text-[10px] text-gray-600 dark:text-gray-400 text-center pb-3 animate-scale-in-delay" style={{ animationDelay: "680ms" }}>
          &copy; 2026 KKN-T 75 Batch 3. All rights reserved.
        </p>
      </div>
    </div>
  );
}
