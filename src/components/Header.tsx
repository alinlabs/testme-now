import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Wifi, Brain, Eye } from 'lucide-react';

export default function Header() {
  const location = useLocation();
  const path = location.pathname;

  let title = "CognitiveLabs";
  let Icon = BrainCircuit;

  if (path.startsWith('/wifi')) {
    title = "WiFi Me";
    Icon = Wifi;
  } else if (path.startsWith('/memories')) {
    title = "Memory Test";
    Icon = Brain;
  } else if (path.startsWith('/ilussiontest')) {
    title = "Ilusi Optik";
    Icon = Eye;
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center md:justify-start h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Icon className="w-8 h-8 text-indigo-600" />
            <span className="font-bold text-xl text-gray-900 tracking-tight">{title}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
