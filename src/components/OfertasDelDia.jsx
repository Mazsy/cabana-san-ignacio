import { ArrowRight, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';

function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(amount);
}

export default function OfertasDelDia({ products, onEnterStore }) {
  return (
    <section id="ofertas-del-dia" className="py-16 px-4 sm:px-6 bg-red-50 border-y border-red-100">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Ofertas especiales
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
              Ofertas del día
            </h2>
            <p className="text-sm sm:text-base text-stone-600">
              Aprovechá los precios especiales en cortes y bolsones seleccionados.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => {
            const discount = Math.round(
              ((product.pricePerKg - product.offerPricePerKg) / product.pricePerKg) * 100
            );

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onEnterStore(product.category)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-red-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="relative h-44 overflow-hidden bg-stone-200">
                  <img
                    src={product.photos[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white">
                    -{discount}%
                  </span>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-black text-stone-900 group-hover:text-red-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-2">{product.origin}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black text-red-600">
                      {formatCurrency(product.offerPricePerKg)}
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      {formatCurrency(product.pricePerKg)}
                    </span>
                    <span className="text-xs text-stone-500">/ kg</span>
                  </div>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-black text-stone-800">
                    Ver oferta <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
