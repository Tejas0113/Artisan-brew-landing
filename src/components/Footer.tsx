import { Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-50/70 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-bold text-xl text-amber-50">
          <Coffee className="w-6 h-6" />
          <span>Artisan Brew</span>
        </div>
        <p className="text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} Artisan Brew Coffee Shop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
