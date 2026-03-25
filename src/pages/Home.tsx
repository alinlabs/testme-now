import { Link } from 'react-router-dom';
import { Wifi, Brain, Eye } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center py-16 px-6 bg-gray-50 flex-grow">
      <div className="max-w-3xl text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Pusat Evaluasi Kognitif & Analisis
        </h1>
        <p className="text-lg text-gray-600">
          Pilih salah satu modul pengujian di bawah ini untuk memulai evaluasi. Pastikan Anda berada di lingkungan yang tenang untuk hasil yang maksimal.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        <Link to="/wifi" className="group bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
            <Wifi className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Uji Konektivitas</h2>
          <p className="text-sm text-gray-500">
            Modul evaluasi stabilitas jaringan dan responsivitas perangkat terhadap koneksi eksternal.
          </p>
        </Link>
        
        <Link to="/memories" className="group bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
            <Brain className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Tes Memori Jangka Pendek</h2>
          <p className="text-sm text-gray-500">
            Evaluasi kapasitas retensi memori visual dan kecepatan pemrosesan kognitif Anda.
          </p>
        </Link>
        
        <Link to="/ilussiontest" className="group bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
            <Eye className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Analisis Ilusi Optik</h2>
          <p className="text-sm text-gray-500">
            Pengujian persepsi visual dan ketajaman fokus melalui observasi pola gambar kompleks.
          </p>
        </Link>
      </div>
    </div>
  );
}
