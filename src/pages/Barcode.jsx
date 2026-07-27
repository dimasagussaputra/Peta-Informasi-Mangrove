import { QRCodeSVG } from "qrcode.react";
import { dataMangrove } from "../data/dataMangrove";
import { Copy, Check, FileText } from "lucide-react";
import { useState } from "react";

function CardLokasi({ id, data, baseUrl }) {
  const url = `${baseUrl}/lokasi/${id}`;
  const [copied, setCopied] = useState(false);

  const salinLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 flex flex-col items-center text-center hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-700 p-2 rounded-lg">
        <QRCodeSVG value={url} size={120} level="M" />
      </div>
      <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mt-3">
        {data.judul}
      </h3>
      <p className="text-xs text-gray-700 dark:text-gray-400 mt-0.5">{data.letak}</p>
      <button
        onClick={salinLink}
        className="mt-3 text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-500 hover:bg-gray-50 active:bg-gray-50 dark:hover:bg-gray-700 dark:active:bg-gray-700 text-gray-800 dark:text-gray-300 hover:text-emerald-600 active:text-emerald-600 dark:hover:text-emerald-400 dark:active:text-emerald-400 transition-all duration-200 cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={13} className="text-emerald-600 dark:text-emerald-400" /> Tersalin
          </>
        ) : (
          <>
            <Copy size={13} /> Salin Link
          </>
        )}
      </button>
    </div>
  );
}

function CardPdf({ title, filename, baseUrl }) {
  const url = `${baseUrl}/pdf/${filename}`;
  const [copied, setCopied] = useState(false);

  const salinLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 flex flex-col items-center text-center hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-700 p-2 rounded-lg">
        <QRCodeSVG value={url} size={120} level="M" />
      </div>
      <div className="w-8 h-8 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mt-2">
        <FileText size={15} className="text-emerald-600 dark:text-emerald-400" />
      </div>
      <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mt-1">{title}</h3>
      <p className="text-xs text-gray-700 dark:text-gray-400 mt-0.5">Peta Kerapatan</p>
      <button
        onClick={salinLink}
        className="mt-3 text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-500 hover:bg-gray-50 active:bg-gray-50 dark:hover:bg-gray-700 dark:active:bg-gray-700 text-gray-800 dark:text-gray-300 hover:text-emerald-600 active:text-emerald-600 dark:hover:text-emerald-400 dark:active:text-emerald-400 transition-all duration-200 cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={13} className="text-emerald-600 dark:text-emerald-400" /> Tersalin
          </>
        ) : (
          <>
            <Copy size={13} /> Salin Link
          </>
        )}
      </button>
    </div>
  );
}

export default function Barcode() {
  const baseUrl = window.location.origin;

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 px-5 pt-10 pb-6 text-white">
        <h1 className="text-lg font-bold">QR Code Lokasi</h1>
        <p className="text-sm text-emerald-100 mt-1">
          Scan atau cetak QR Code untuk ditempel di setiap titik lokasi
        </p>
      </div>

      <div className="flex-1 px-4 py-4 -mt-3 space-y-4">
        <div>
          <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Titik Lokasi
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(dataMangrove).map(([id, data]) => (
              <CardLokasi key={id} id={id} data={data} baseUrl={baseUrl} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Peta
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <CardPdf title="Peta Kerapatan Mangrove" filename="peta-kerapatan-mangrove" baseUrl={baseUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
