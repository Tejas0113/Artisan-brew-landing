import { menuItems } from '../data';

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-amber-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-950 mb-4">Our Favorites</h2>
          <p className="text-amber-900/70 text-lg">
            Carefully crafted drinks and freshly baked pastries to brighten your day.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-amber-950 shadow-sm">
                  {item.price}
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2">{item.category}</div>
                <h3 className="text-xl font-bold text-amber-950 mb-2">{item.name}</h3>
                <p className="text-amber-900/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
