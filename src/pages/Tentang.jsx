import { useState } from "react";
import {
  TreePine, Users, MapPin, QrCode, Smartphone, CheckCircle, Info, Sun, Moon,
  History, HeartHandshake, List, ShieldAlert, Leaf, ChevronRight, X, Image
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

const infoSections = [
  {
    icon: History,
    title: "Awal Mula Kawasan Mangrove Mangunharjo",
    image: "/images/Awal Mula Kawasan Mangrove Mangunharjo.png",
    excerpt:
      "Kawasan pesisir Kelurahan Mangunharjo pada tahun 1990-an mengalami abrasi pantai yang parah, garis pantai mundur hingga 3,5 km.",
    content: (
      <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
        Kawasan pesisir Kelurahan Mangunharjo Kecamatan Tugu, Kota Semarang,
        pada tahun 1990-an mengalami abrasi pantai yang cukup parah. Abrasi
        menyebabkan garis pantai mundur hingga sekitar 3,5 km dari garis pantai
        semula sehingga mengancam tambak, lahan pertanian, dan permukiman
        masyarakat. Kondisi tersebut diperparah oleh alih fungsi kawasan mangrove
        menjadi tambak yang menyebabkan berkurangnya perlindungan alami kawasan
        pesisir.
        <br />
        <br />
        Melihat kondisi tersebut, pada tahun 1997 masyarakat bersama tokoh
        pelestari mangrove, Bapak Sururi, mulai melakukan pembibitan dan
        penanaman mangrove secara mandiri sebagai upaya mengurangi abrasi. Sejak
        saat itu, Sururi telah menanam jutaan pohon yang kini berdiri kokoh
        membentuk barikade hijau seluas lebih dari 85 hektar. Dampaknya, ia
        berhasil mendorong mundur garis laut yang semula kritis menjadi
        berjarak sekitar 1,3 hingga 1,4 kilometer dari permukiman. Hasil
        rehabilitasi tersebut menunjukkan perkembangan yang signifikan.
        Berdasarkan penelitian terbaru, luas kawasan mangrove meningkat sekitar
        704%, yaitu dari 7,5 hektar pada tahun 2002 menjadi sekitar 60,3 hektar
        pada tahun 2021. Vegetasi mangrove di kawasan ini didominasi oleh
        spesies Avicennia marina dengan tutupan kanopi rata-rata sebesar
        83,37%, yang menunjukkan kondisi vegetasi mangrove tergolong baik.
      </p>
    ),
  },
  {
    icon: Info,
    title: "Apa itu Mangrove",
    image: "/images/Apa itu mangrove.png",
    excerpt:
      "Mangrove adalah sekumpulan tumbuhan yang hidup di daerah pesisir dan dipengaruhi oleh pasang surut air laut.",
    content: (
      <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
        Pengertian Mangrove adalah sekumpulan tumbuhan atau pohon yang hidup di
        daerah pesisir, muara sungai, dan kawasan yang dipengaruhi oleh pasang
        surut air laut. Mangrove mampu hidup di air yang memiliki kadar garam
        tinggi karena memiliki kemampuan beradaptasi dengan lingkungan pesisir.
        Mangrove membentuk ekosistem yang menjadi tempat hidup berbagai jenis
        tumbuhan dan hewan.
      </p>
    ),
  },
  {
    icon: HeartHandshake,
    title: "Manfaat Mangrove",
    image: "/images/manfaat mangrove.png",
    excerpt:
      "Dari mencegah abrasi hingga menjadi lokasi konservasi dan edukasi, berikut 12 manfaat mangrove bagi kehidupan.",
    content: (
      <div className="space-y-4 text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            1. Mencegah Erosi dan Abrasi di Pantai
          </p>
          <p className="mt-0.5">
            Akar-akar pohon mangrove yang kokoh membantu menahan gelombang
            laut sehingga mampu mencegah erosi dan abrasi pantai. Ini adalah
            manfaat utama yang membuat ekosistem ini sangat vital bagi wilayah
            pesisir.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            2. Mengurangi Intrusi Air Laut ke Daratan
          </p>
          <p className="mt-0.5">
            Salah satu manfaat kawasan mangrove adalah kemampuannya mengurangi
            intrusi air laut yang bisa menurunkan kesuburan tanah dan mencemari
            air tanah di wilayah pertanian.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            3. Menumbuhkan Garis Pantai secara Perlahan
          </p>
          <p className="mt-0.5">
            Akar mangrove menjebak sedimen dari sungai dan laut, sehingga
            membantu pembentukan daratan baru dan memperluas garis pantai
            secara alami.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            4. Habitat flora dan fauna
          </p>
          <p className="mt-0.5">
            Manfaat ekosistem mangrove menyediakan tempat tinggal bagi beragam
            spesies, mulai dari ikan, udang, kepiting, burung, hingga reptil.
            Kawasan ini merupakan wilayah pengasuhan (nursery ground) yang
            penting bagi hewan-hewan laut.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            5. Mengurai Limbah Organik Secara Alami
          </p>
          <p className="mt-0.5">
            Ekosistem mangrove juga berperan dalam penguraian limbah
            organik dan limbah rumah tangga yang terbawa hingga ke pantai.
            Beberapa jenis kepiting dan akar pohon mangrove bisa berperan penting
            dalam proses ini.             Sayangnya, manfaat mangrove ini sering
            diabaikan orang.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            6. Menjadi Daerah Sumber Penghasilan Nelayan
          </p>
          <p className="mt-0.5">
            Salah satu manfaat kawasan mangrove yang paling jelas adalah sebagai
            sumber penghasilan bagi masyarakat sekitar.             Nelayan lokal sangat
            bergantung pada ekosistem mangrove untuk menangkap ikan, udang,
            dan kepiting.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            7. Menjernihkan Air Laut dari Lumpur Daratan
          </p>
          <p className="mt-0.5">
            Akar pohon mangrove juga berperan penting dalam menjaga ekosistem
            laut. Akar-akar ini mampu menyaring lumpur dan sedimen yang
            terbawa dari daratan. Proses ini membantu menjaga kejernihan air
            laut di sekitarnya.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            8. Sumber Bahan Baku dan Pangan
          </p>
          <p className="mt-0.5">
            Beberapa jenis pohon mangrove menghasilkan kayu, daun, dan buah
            yang bisa dimanfaatkan. Misalnya, daun Avicennia mengandung
            antioksidan tinggi, dan buah pedada kaya vitamin C.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            9. Menyerap Karbon dan Kurangi Dampak Perubahan Iklim
          </p>
          <p className="mt-0.5">
            Salah satu fungsi kawasan mangrove yang sangat penting adalah
            menyerap karbon dioksida dan menyimpannya dalam tanah berlumpur.
            Ini menjadikan mangrove sebagai ekosistem penyerap karbon (carbon
            sink) yang efektif.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            10. Menyerap Karbon Dioksida di Udara
          </p>
          <p className="mt-0.5">
            Salah satu fungsi kawasan mangrove yang paling terkenal adalah
            kemampuannya menyerap emisi karbon. Selain dapat menyerap karbon
            dioksida di udara, pohon mangrove juga memerangkap karbon dalam
            lumpur alami di sekitar akar-akarnya.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            11. Sebagai Lokasi Penelitian
          </p>
          <p className="mt-0.5">
            Salah satu manfaat ekosistem mangrove untuk ilmu pengetahuan
            adalah untuk dijadikan objek penelitian. Para ilmuwan dari
            berbagai universitas bisa mempelajari aspek-aspek unik yang tidak
            terdapat di ekosistem lainnya.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            12. Menjadi Lokasi Konservasi dan Edukasi
          </p>
          <p className="mt-0.5">
            Manfaat kawasan mangrove yang terakhir adalah untuk dijadikan lokasi konservasi
            dan edukasi. Kamu bisa berjalan menyusuri area kawasan mangrove dengan
            jembatan kayu. Kamu juga bisa belajar akan pentingnya menjaga
            ekosistem mangrove dan kelestarian lingkungan secara umum.
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: List,
    title: "Jenis-jenis Mangrove",
    image: "/images/jenis-jenis mangrove.png",
    excerpt:
      "Avicennia marina, Bruguiera cylindrica, Nypa fruticans, dan tiga spesies lainnya yang tumbuh di kawasan ini.",
    content: (
      <div className="space-y-5 text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
        <div className="flex gap-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <img
            src="/images/Avicennia marina.png"
            alt="Avicennia marina"
            className="w-20 h-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Avicennia marina
            </p>
            <p className="mt-0.5">
              Jenis mangrove kategori mayor yang banyak ditemukan di setiap
              ekosistem mangrove. Dikenal masyarakat sebagai pohon api-api
              putih.
            </p>
          </div>
        </div>
        <div className="flex gap-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <img
            src="/images/Bruguiera Cylindrica.png"
            alt="Bruguiera Cylindrica"
            className="w-20 h-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Bruguiera Cylindrica
            </p>
            <p className="mt-0.5">
              Kerabat Rhizoporaceae, dikenal sebagai tanjang. Memiliki akar
              papan dan kulit batang abu-abu dengan lentisel kecil.
            </p>
          </div>
        </div>
        <div className="flex gap-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <img
            src="/images/Nypa Fruticans.png"
            alt="Nypa Fruticans"
            className="w-20 h-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Nypa Fruticans
            </p>
            <p className="mt-0.5">
              Nipah dari suku palmae, tumbuh di sepanjang sungai berair payau.
              Berfungsi sebagai pelindung bibir pantai dari abrasi.
            </p>
          </div>
        </div>
        <div className="flex gap-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <img
            src="/images/Avicennia Lanata.png"
            alt="Avicennia Lanata"
            className="w-20 h-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Avicennia Lanata
            </p>
            <p className="mt-0.5">
              Tumbuh subur di substrat berlumpur. Batang bertekstur halus,
              keputihan, dan mengeluarkan getah coklat kemerahan.
            </p>
          </div>
        </div>
        <div className="flex gap-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <img
            src="/images/Acrostichum Speciosum.png"
            alt="Acrostichum Speciosum"
            className="w-20 h-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Acrostichum Speciosum
            </p>
            <p className="mt-0.5">
              Paku laut dari famili Pteridaceae. Tumbuh di daerah mangrove
              yang tergenang air laut, menghasilkan spora.
            </p>
          </div>
        </div>
        <div className="flex gap-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-600 p-4">
          <img
            src="/images/Rhizophora Stylosa.png"
            alt="Rhizophora Stylosa"
            className="w-20 h-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Rhizophora Stylosa
            </p>
            <p className="mt-0.5">
              Toleran terhadap kadar garam tinggi. Habitat di tepian mangrove
              substrat berpasir atau berkarang, tinggi mencapai 15 m.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: ShieldAlert,
    title: "Bagaimana Mangrove Melindungi Masyarakat Pesisir",
    image: "/images/mangrove di pesisir.png",
    excerpt:
      "Akar mangrove yang tebal menjadi penyangga alami terhadap gelombang badai dan naiknya permukaan air laut.",
    content: (
      <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
        Jalinan akarnya yang tebal, yang biasanya menjorok keluar dari
        perairan pantai yang dangkal sangat penting bagi masyarakat pesisir
        sebagai penyangga alami terhadap gelombang badai, ancaman yang semakin
        meningkat akibat naiknya permukaan air laut.
      </p>
    ),
  },
  {
    icon: Leaf,
    title: "Cara Menjaga Kelestarian Mangrove",
    image: "/images/menjaga mangrove.png",
    excerpt:
      "Berpartisipasi dalam reboisasi, tidak membuang sampah, dan mendukung kampanye konservasi mangrove.",
    content: (
      <div className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
        <p className="mb-3">Berikut tindakan sederhana yang bisa dilakukan:</p>
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">&#10003;</span>
            Berpartisipasi dalam program penanaman kembali (reboisasi mangrove)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">&#10003;</span>
            Tidak membuang sampah ke pesisir atau laut
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">&#10003;</span>
            Terlibat dalam komunitas lokal yang fokus pada konservasi
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 mt-0.5">&#10003;</span>
            Mendukung kampanye dan edukasi pelestarian mangrove
          </li>
        </ul>
      </div>
    ),
  },
];

export default function Tentang() {
  const { dark, toggle } = useDarkMode();
  const [selectedSection, setSelectedSection] = useState(null);

  const openModal = (section) => {
    setSelectedSection(section);
  };

  const closeModal = () => {
    setSelectedSection(null);
  };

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

        {/* Info Section Cards */}
        <div className="space-y-2">
          {infoSections.map((section, index) => {
            const Icon = section.icon;

            return (
              <button
                key={section.title}
                onClick={() => openModal(section)}
                className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-300 dark:border-gray-600 p-4 hover:shadow-md hover:shadow-emerald-200/50 dark:hover:shadow-emerald-900/50 active:shadow-md hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-[0.98] hover:border-emerald-300 active:border-emerald-300 dark:hover:border-emerald-600 dark:active:border-emerald-600 transition-all duration-200 text-left cursor-pointer animate-scale-in-delay" style={{ animationDelay: `${200 + index * 80}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Icon
                      size={16}
                      className="text-emerald-600 dark:text-emerald-400"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm leading-snug">
                      {section.title}
                    </h3>
                    <p className="text-xs text-gray-700 dark:text-gray-300 mt-1 leading-relaxed line-clamp-2">
                      {section.excerpt}
                    </p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-gray-500 dark:text-gray-600 shrink-0 mt-1.5"
                  />
                </div>
              </button>
            );
          })}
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

      {/* Detail Modal */}
      {selectedSection && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-md animate-fade-in"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-sm mx-4 mt-16 mb-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedSection.image ? (
              <img
                src={selectedSection.image}
                alt={selectedSection.title}
                className="w-full h-44 object-cover"
              />
            ) : (
              <div className="h-44 bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-white/80">
                  <Image size={40} />
                  <span className="text-xs font-medium tracking-wide uppercase opacity-70">
                    Gambar
                  </span>
                </div>
              </div>
            )}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 w-8 h-8 bg-black/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors duration-200 cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="px-5 pt-5 pb-6 overflow-y-auto max-h-[55vh]">
              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-4">
                {selectedSection.title}
              </h3>
              {selectedSection.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
