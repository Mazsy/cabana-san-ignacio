import { Check, Store } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';
import RedesSociales from './RedesSociales.jsx';

export default function Abastecimiento({ onEnterStore }) {
  const wholesaleSegments = [
    'Restaurantes',
    'Parrillas',
    'Hoteles',
    'Servicios de Catering',
    'Carnicerías de barrio',
    'Despensas y/o Almacenes',
    'Eventos',
    'Otros rubros'
  ];
  return (
    <>
      {/* SECCIÓN 5: ABASTECIMIENTO DIRECTO */}
      <section id="abastecimiento" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="rounded-3xl bg-gradient-to-br from-stone-950 via-stone-900 to-sky-950 text-white p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-black uppercase">
                  Calidad de exportación
                </span>
                <span className="px-3 py-1 rounded-full bg-red-500/20 border border-red-400/40 text-red-300 text-xs font-black uppercase">
                  Precios Directos x Kg
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                Delivery
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                <strong>Cabaña San Ignacio</strong> te permite comprar todos los cortes vacunos y bolsones al mejor precio directo, escribiendo cuántos kg necesitás y coordinando la entrega en la puerta de tu local, comercio o domicilio.
              </p>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300 mb-3">
                  Ideal para:
                </p>
                <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm font-bold">
                  {wholesaleSegments.map((seg) => (
                    <div key={seg} className="flex items-center gap-2 text-stone-200">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{seg}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => onEnterStore('Todas')}
                  className="px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-sm shadow-lg transition-all flex items-center gap-2"
                >
                  <Store className="w-4 h-4" />
                  <span>Ver Lista de Precios y Comprar</span>
                </button>
                <a
                  href="#contacto"
                  className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm transition-all"
                >
                  Quiero + info
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80"
                alt="Abastecimiento Cabaña San Ignacio"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
          </div>
        </ScrollReveal>
        <RedesSociales />
      </section>
    </>
  );
}
