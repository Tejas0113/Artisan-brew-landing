import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000"
          alt="Coffee shop interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50/95 to-amber-50/70 md:to-transparent md:via-amber-50/80"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex justify-start">
        <div className="max-w-xl text-amber-950">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Crafted for <br/>
            <span className="text-amber-700">Coffee Lovers</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-amber-900/80 leading-relaxed">
            Experience the perfect blend of ethically sourced beans and artisanal roasting in every cup. Your morning ritual starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#menu" className="inline-flex items-center justify-center gap-2 bg-amber-900 text-amber-50 px-8 py-4 rounded-full font-bold hover:bg-amber-950 transition-all shadow-lg shadow-amber-900/30 group">
              Explore Menu
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold border-2 border-amber-900 text-amber-950 hover:bg-amber-900 hover:text-amber-50 transition-all">
              Find Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
