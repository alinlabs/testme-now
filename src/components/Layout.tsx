import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex flex-col no-scrollbar overflow-y-auto bg-gray-50 font-sans">
      <Header />
      <main className="flex-grow flex flex-col relative w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}
