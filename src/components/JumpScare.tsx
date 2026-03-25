import { useEffect, useRef } from 'react';

interface JumpScareProps {
  active: boolean;
  onClose?: () => void;
}

export default function JumpScare({ active, onClose }: JumpScareProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  // Preload and unlock audio context on first user interaction
  // This prevents any delay when the jumpscare actually triggers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load(); // Force browser to fetch the audio file

    const unlockAudio = () => {
      if (audio.paused) {
        audio.volume = 0; // Mute during unlock
        audio.play().then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.volume = 1; // Restore volume
        }).catch(() => {
          audio.volume = 1;
        });
      }
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);

    return () => {
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };
  }, []);

  useEffect(() => {
    if (active && audioRef.current) {
      audioRef.current.volume = 1; // Ensure volume is max
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
  }, [active]);

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center bg-black overflow-hidden ${
        active ? 'z-[9999] opacity-100 visible' : 'z-[-1] opacity-0 invisible pointer-events-none'
      }`} 
      onClick={onClose}
    >
      <img 
        src="/gambar/horor.png" 
        alt="Kejutan Menakutkan" 
        className="w-full h-full object-cover"
        style={{ filter: 'contrast(150%) brightness(70%)' }}
        referrerPolicy="no-referrer"
      />
      {/* Loud alarm sound as placeholder for jumpscare */}
      <audio 
        ref={audioRef} 
        src="/sound/scream.mp3" 
        preload="auto" 
      />
    </div>
  );
}
