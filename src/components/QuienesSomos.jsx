import { ShoppingBag } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';

export default function QuienesSomos({ onEnterStore }) {

  return (
    <>
      {/* SECCIÓN 3: QUIÉNES SOMOS */}
      <section id="quienes-somos" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-red-600 block">
                Quiénes somos
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 leading-tight">
                Carne de calidad directa de Cabaña San Ignacio
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Somos una empresa dedicada a la venta de cortes frescos vacunos y bolsones armados. Nuestra meta principal es acercarle al cliente la mejor calidad en cortes de carne centrando la atención en los más altos estándares de higiene y cadena de frío.
              </p>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Elegís directamente los <strong>kg exactos</strong> que necesitás en cada corte y coordinás tu pedido y envío por <strong>WhatsApp</strong> sin necesidad de registrarte.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onEnterStore('Todas')}
                  className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Ir a la Tienda Online</span>
                </button>
                <a
                  href="#contacto"
                  className="px-6 py-3.5 rounded-2xl border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white font-black text-sm transition-all"
                >
                  Visitanos / Contactanos
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1000&q=80"
                  alt="Cabaña San Ignacio - Carnes Seleccionadas"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-stone-950 text-white p-5 rounded-2xl shadow-xl border border-stone-800">
                <span className="text-2xl font-black text-red-500 block">100%</span>
                <span className="text-xs font-bold text-stone-300">
                  Calidad Verificada y Cadena de Frío
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
