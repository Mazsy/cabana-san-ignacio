import { ExternalLink, Truck } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';

export default function RedesSociales() {
  return (
    <section id="delivery" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-black uppercase tracking-wider border border-red-200">
            <Truck className="w-4 h-4" />
            <span>Logística Propia</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
            ¡Contamos con Delivery!
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Llevamos tus cortes seleccionados y pedidos mayoristas directamente a la puerta de tu negocio o domicilio con entrega rápida y cadena de frío garantizada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="bg-stone-50 rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-stone-800">
                Video Delivery
              </span>
              <a
                href="https://www.instagram.com/p/DfmuDLFG_lO/?hl=en&img_index=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <span>Abrir en Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white border border-stone-200 aspect-[4/5] w-full">
              <iframe
                src="https://www.instagram.com/p/DfmuDLFG_lO/embed/captioned/"
                title="Video Delivery Cabaña San Ignacio"
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          <div className="bg-stone-50 rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-stone-800">
                Foto Delivery
              </span>
              <a
                href="https://www.instagram.com/carnessanignacio/reel/DhP0K65MCr3/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <span>Ver foto en Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white border border-stone-200 aspect-[4/5] w-full">
              <iframe
                src="https://www.instagram.com/p/DhP0K65MCr3/embed/captioned/"
                title="Foto Delivery Cabaña San Ignacio"
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
