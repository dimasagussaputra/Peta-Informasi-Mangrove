import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";
import { Camera, CameraOff, Loader2, RefreshCw, CheckCircle } from "lucide-react";

export default function Scan() {
  const navigate = useNavigate();
  const scannerRef = useRef(null);
  const scannedRef = useRef(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [scanned, setScanned] = useState(false);

  const stopScanner = useCallback(() => {
    if (scannerRef.current) {
      try {
        scannerRef.current.stop().catch(() => {});
      } catch {}
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let confirmTimer = null;
    const scannerId = "qr-scanner";

    const initScanner = async () => {
      try {
        const el = document.getElementById(scannerId);
        if (!el) {
          throw new Error("Elemen scanner tidak ditemukan");
        }

        const html5QrCode = new Html5Qrcode(scannerId);
        scannerRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            if (scannedRef.current) return;
            try {
              const url = new URL(decodedText);
              const pathname = url.pathname;

              scannedRef.current = true;

              confirmTimer = setTimeout(() => {
                stopScanner();
                setScanned(true);
                setTimeout(() => navigate(pathname), 1200);
              }, 2000);
            } catch {
              setError("QR Code tidak valid. Silakan scan QR Code yang tersedia di lokasi.");
            }
          },
          () => {}
        );

        if (mounted) setLoading(false);
      } catch (err) {
        if (!mounted) return;
        setLoading(false);
        const msg = err.toString();
        if (msg.includes("NotAllowedError") || msg.includes("Permission denied")) {
          setError("Izin kamera ditolak. Pastikan Anda mengakses via HTTPS atau localhost, lalu izinkan akses kamera.");
        } else if (msg.includes("NotFoundError")) {
          setError("Kamera tidak ditemukan pada perangkat ini.");
        } else {
          setError("Gagal mengakses kamera. Akses via HTTPS/localhost diperlukan untuk kamera di HP.");
        }
      }
    };

    initScanner();

    return () => {
      mounted = false;
      if (confirmTimer) clearTimeout(confirmTimer);
      stopScanner();
    };
  }, [navigate, stopScanner]);

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 px-5 pt-10 pb-6 text-white shrink-0">
        <h1 className="text-lg font-bold">Scan QR Code</h1>
        <p className="text-sm text-emerald-100 mt-1">
          Arahkan kamera ke QR Code yang tersedia
        </p>
      </div>

      <div className="flex-1 flex flex-col items-center p-5 pt-20 min-h-0 overflow-hidden">
        {scanned && (
          <div className="absolute inset-0 z-20 bg-white dark:bg-gray-900 flex flex-col items-center justify-center animate-fade-in">
            <div className="animate-scale-in">
              <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center">
                <CheckCircle size={56} className="text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-100 mt-5">
              Berhasil!
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-400 mt-1">
              Mengalihkan...
            </p>
            <div className="mt-6 flex gap-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}

        {loading && !scanned && (
          <div className="flex flex-col items-center gap-3 text-gray-700 dark:text-gray-400">
            <Loader2 size={32} className="animate-spin" />
            <p className="text-sm">Mengakses kamera...</p>
          </div>
        )}

        {error && (
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
              <CameraOff size={28} className="text-red-500" />
            </div>
            <div>
              <p className="text-red-600 dark:text-red-400 font-medium text-sm">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-5 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2 mx-auto"
              >
                <RefreshCw size={16} />
                Coba Lagi
              </button>
            </div>
          </div>
        )}

        <div
          className={`relative w-full max-w-xs ${error || scanned ? "hidden" : ""}`}
          style={{ aspectRatio: "1 / 1" }}
        >
          <div
            id="qr-scanner"
            className="w-full h-full overflow-hidden rounded-xl [&_video]:w-full [&_video]:h-full [&_video]:object-cover"
          />
          <div className="absolute inset-0 rounded-xl pointer-events-none">
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-emerald-300 rounded-tl-lg" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-emerald-300 rounded-tr-lg" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-emerald-300 rounded-bl-lg" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-emerald-300 rounded-br-lg" />
            <div className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-scan rounded-full" />
          </div>
        </div>

        {!error && !loading && !scanned && (
          <div className="flex items-center gap-2 mt-4 text-xs text-gray-600 dark:text-gray-500 shrink-0">
            <Camera size={14} />
            Kamera aktif
          </div>
        )}
      </div>
    </div>
  );
}
