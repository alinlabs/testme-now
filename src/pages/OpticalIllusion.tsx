import { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import JumpScare from '../components/JumpScare';

export default function OpticalIllusion() {
  const [scare, setScare] = useState(false);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  
  const [showIntro, setShowIntro] = useState(true);
  const bgmRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!started || scare) return;

    if (timeLeft <= 0) {
      setScare(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, scare, timeLeft]);

  const handleStartIntro = () => {
    setShowIntro(false);
    setStarted(true);
    if (bgmRef.current) {
      bgmRef.current.volume = 0.3;
      bgmRef.current.play().catch(e => console.log("Audio play failed", e));
    }
  };

  return (
    <div className="h-screen w-full bg-black text-white flex flex-col relative font-sans overflow-hidden">
      <audio ref={bgmRef} src="https://actions.google.com/sounds/v1/ambiences/outdoor_summer_ambience.ogg" loop preload="auto" />

      {showIntro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl text-center animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-gray-100 text-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              👁️
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Analisis Persepsi Visual</h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-sm">
              Tes ini mengevaluasi ketajaman visual, fokus, dan perhatian Anda terhadap detail-detail halus. 
              <br/><br/>
              Pastikan Anda berada di lingkungan yang tenang. Audio latar yang menenangkan akan diputar untuk membantu Anda mempertahankan fokus mendalam selama periode observasi.
            </p>
            <button 
              onClick={handleStartIntro}
              className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              Saya Mengerti, Lanjutkan
            </button>
          </div>
        </div>
      )}

      {!showIntro && started && (
        <div className="absolute inset-0 w-full h-full animate-in fade-in duration-1000">
          {/* Zoomable Image */}
          <div className="absolute inset-0 w-full h-full">
            <TransformWrapper
              initialScale={1}
              minScale={1}
              maxScale={5}
              centerOnInit={true}
              wheel={{ step: 0.1 }}
              className="w-full h-full"
            >
              <TransformComponent 
                wrapperStyle={{ width: "100%", height: "100%" }} 
                contentStyle={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <img 
                  src="/gambar/ilusi.jpg" 
                  alt="Ilusi Optik" 
                  className="h-full w-auto max-w-none md:w-full md:h-full md:object-contain"
                  draggable={false}
                />
              </TransformComponent>
            </TransformWrapper>
          </div>

          {/* Overlay Text (Moved to bottom) */}
          <div className="absolute bottom-0 left-0 w-full z-10 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent pointer-events-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow-md">
                Cari Dan Temukan
              </h2>
              <p className="text-gray-200 text-sm mb-1 drop-shadow-md">
                Perhatikan gambar di atas ini dan Apa yang kamu temukan?
              </p>
              <p className="text-yellow-400 font-semibold text-sm mb-4 drop-shadow-md">
                Clue: Hewan
              </p>
              
              {/* Progress Bar */}
              <div className="w-full max-w-md mx-auto h-1.5 bg-gray-700/50 rounded-full overflow-hidden mb-2 backdrop-blur-sm">
                <div 
                  className="h-full bg-white transition-all duration-1000 ease-linear"
                  style={{ width: `${(timeLeft / 30) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-300 drop-shadow-md">Waktu observasi: {timeLeft} detik</p>
            </div>
          </div>
        </div>
      )}

      <JumpScare active={scare} />
    </div>
  );
}
