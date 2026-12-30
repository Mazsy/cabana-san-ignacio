import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';

export default function NuestrosCortes({ onEnterStore }) {
  const [cutsTab, setCutsTab] = useState('vaca');
  const beefCutsCatalog = [
    { name: 'Asado de Tira', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80' },
    { name: 'Vacío Fino', img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=500&q=80' },
    { name: 'Bife de Chorizo', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=500&q=80' },
    { name: 'Ojo de Bife', img: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=500&q=80' },
    { name: 'Entraña Fina', img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=500&q=80' },
    { name: 'Lomo Fino', img: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=500&q=80' },
    { name: 'Matambre', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=500&q=80' },
    { name: 'Nalga p/ Milanesa', img: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=500&q=80' },
    { name: 'Colita de Cuadril', img: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=500&q=80' },
    { name: 'Osobuco', img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=500&q=80' },
    { name: 'Roast Beef / Aguja', img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=500&q=80' },
    { name: 'Paleta', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=500&q=80' },
    { name: 'Tapa de Asado', img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=500&q=80' },
    { name: 'Tortuguita', img: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=500&q=80' },
    { name: 'Carne Molida', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=500&q=80' },
    { name: 'Costeletas', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80' }
  ];
  const packsCatalog = [
    { name: 'Bolsón Clásico Diario (3 kg)', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=500&q=80' },
    { name: 'Bolsón Parrillero Completo (4 kg)', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80' },
    { name: 'Bolsón Familiar Milanesas (4 kg)', img: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=500&q=80' },
    { name: 'Bolsón Económico Olla (3,5 kg)', img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=500&q=80' }
  ];
  return (
    <>
      {/* SECCIÓN 4: TODOS LOS CORTES (GRILLA) */}
      <section id="nuestros-cortes" className="py-20 px-4 sm:px-6 bg-stone-100 border-y border-stone-200">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                En Cabaña San Ignacio tenemos
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
                Todos los cortes
              </h2>
              <p className="text-sm text-stone-600">
                Hacé clic en cualquier corte o bolsón para ir directo a nuestra tienda online, elegir los kg que necesitás y agregarlo a tu pedido.
              </p>

              <div className="inline-flex bg-white p-1.5 rounded-2xl shadow-xs border border-stone-200 mt-4">
                <button
                  type="button"
                  onClick={() => setCutsTab('vaca')}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                    cutsTab === 'vaca'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-stone-700 hover:text-stone-950'
                  }`}
                >
                  Cortes de Vaca
                </button>
                <button
                  type="button"
                  onClick={() => setCutsTab('bolsones')}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                    cutsTab === 'bolsones'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-stone-700 hover:text-stone-950'
                  }`}
                >
                  Bolsones de Carnes
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
              {(cutsTab === 'vaca' ? beefCutsCatalog : packsCatalog).map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() =>
                    onEnterStore(
                      cutsTab === 'bolsones' ? 'Bolsones de Carnes' : 'Todas'
                    )
                  }
                  className="group bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl border border-stone-200/80 transition-all hover:-translate-y-1 text-left"
                >
                  <div className="h-36 sm:h-44 w-full overflow-hidden bg-stone-200 relative">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity">
                      Comprar
                    </span>
                  </div>
                  <div className="p-3.5 text-center">
                    <h3 className="text-sm sm:text-base font-black text-stone-900 group-hover:text-red-600 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                </button>
              ))}
            </div>

            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => onEnterStore('Todas')}
                className="px-8 py-4 rounded-2xl bg-stone-950 hover:bg-red-600 text-white font-black text-sm shadow-lg transition-all inline-flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Ver Catálogo Completo con Precios y Comprar</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
