import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Wifi, ShieldCheck, Lock, Info } from 'lucide-react';
import JumpScare from '../components/JumpScare';

export default function WifiPrank() {
  const { name } = useParams();
  // Format name: capitalize first letter + " WiFi", default to "Guest Network"
  const wifiName = name 
    ? name.charAt(0).toUpperCase() + name.slice(1) + ' WiFi' 
    : 'Jaringan Tamu';

  const [scare, setScare] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    setConnecting(true);
    // Fake connecting delay before jumpscare
    setTimeout(() => {
      setScare(true);
    }, 3500);
  };

  return (
    <div className="flex-grow bg-[#f2f2f7] flex flex-col items-center pt-16 px-4 relative font-sans">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 max-w-sm w-full">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <Wifi className="w-8 h-8 text-blue-500" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">{wifiName}</h1>
          <p className="text-sm text-gray-500 flex items-center mt-1">
            <Lock className="w-3 h-3 mr-1" /> WPA2/WPA3 Personal
          </p>
        </div>
        
        <form onSubmit={handleConnect} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kata Sandi</label>
            <input 
              type="password" 
              value="••••••••••••"
              readOnly
              disabled
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed outline-none select-none"
            />
          </div>

          <div className="bg-gray-50 p-3 rounded-lg flex items-start space-x-3 text-sm text-gray-600">
            <Info className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
            <p>Jaringan ini aman. Lalu lintas data Anda akan dienkripsi secara end-to-end.</p>
          </div>
          
          <button 
            type="submit"
            disabled={connecting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center mt-2"
          >
            {connecting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Menghubungkan...
              </>
            ) : (
              'Hubungkan'
            )}
          </button>
        </form>
      </div>
      
      <JumpScare active={scare} />
    </div>
  );
}
