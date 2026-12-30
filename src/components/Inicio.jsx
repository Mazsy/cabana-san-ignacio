import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';
import storeImage from '../assets/images/1.jpg';
import deliveryAreaImage from '../assets/images/2.jpeg';
import qualityImage from '../assets/images/3.jpg';
import deliveryImage from '../assets/images/4.jpg';
import weekendDeliveryImage from '../assets/images/5.jpeg';

export default function Inicio({ onEnterStore }) {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroSlides = [
    {
      badge: 'Calidad y precio',
      title: 'La mejor calidad y el mejor precio en cortes de vaca y bolsones.',
      subtitle:
        'Abastecimiento directo desde Cabaña San Ignacio para tu hogar, parrilla o comercio gastronómico con cadena de frío garantizada.',
      image: storeImage
    },
    {
      badge: 'Delivery en tu zona',
      title: 'Hoy repartimos en tu zona.',
      subtitle:
        'Hacé tu pedido y coordiná la entrega con Cabaña San Ignacio.',
      image: deliveryAreaImage
    },
    {
      badge: 'Compra bien, precio y calidad',
      title: 'Cortes seleccionados para disfrutar en familia.',
      subtitle:
        'Encontrá opciones para todos los días, la parrilla y tu comercio.',
      image: qualityImage
    },
    {
      badge: 'Delivery propio',
      title: 'Tu pedido llega directo a tu puerta.',
      subtitle:
        'Coordiná tu compra con nuestro equipo y recibila con la calidad de Cabaña San Ignacio.',
      image: deliveryImage
    },
    {
      badge: 'Delivery de fin de semana',
      title: 'El finde merece algo rico.',
      subtitle:
        'Hacé tu pedido de cortes y bolsones: te lo llevamos a domicilio.',
      image: weekendDeliveryImage
    }
  ];
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);
  return (
    <>
      {/* SECCIÓN 1: HERO SLIDER FULL-WIDTH */}
      <section className="relative h-[540px] sm:h-[620px] w-full overflow-hidden bg-stone-950">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              heroSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-40"
            />
            <img
              src={slide.image}
              alt={slide.title}
              className="relative w-full h-full object-contain object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/65 to-stone-950/30" />

            <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 flex flex-col justify-center">
              <div className="max-w-2xl space-y-5">
                <span className="inline-block px-4 py-1.5 rounded-full bg-red-600 text-white text-xs sm:text-sm font-black uppercase tracking-widest shadow-md">
                  {slide.badge}
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-lg text-stone-200 leading-relaxed">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onEnterStore('Todas')}
                    className="px-7 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm sm:text-base shadow-xl hover:scale-105 transition-all flex items-center gap-2.5"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Ir a Comprar Ahora</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <a
                    href="#nuestros-cortes"
                    className="px-6 py-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 font-extrabold text-sm sm:text-base transition-all"
                  >
                    Ver Nuestros Cortes
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setHeroSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
          }
          aria-label="Anterior"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/40 hover:bg-red-600 text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setHeroSlide((prev) => (prev + 1) % heroSlides.length)}
          aria-label="Siguiente"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/40 hover:bg-red-600 text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-6 inset-x-0 z-20 flex items-center justify-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setHeroSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                heroSlide === i ? 'w-8 bg-red-600' : 'w-2 bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* SECCIÓN 2: TARJETAS DESTACADAS FLOTANTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-30">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 shadow-xl border border-stone-100 flex flex-col sm:flex-row items-center gap-6 hover:-translate-y-1 transition-transform">
              <img
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=400&q=80"
                alt="Cortes de Vaca"
                className="w-28 h-28 rounded-2xl object-cover flex-shrink-0 shadow-md"
              />
              <div className="text-center sm:text-left space-y-2">
                <h3 className="text-xl font-black text-stone-900">
                  Cortes de Vaca Premium
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Ofrecemos cortes de carne vacuna con calidad 100% verificada, maduración controlada.
                </p>
                <button
                  type="button"
                  onClick={() => onEnterStore('Cortes para Parrilla / Asado')}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-red-600 hover:text-red-700 pt-1"
                >
                  <span>Comprar cortes vacunos</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-xl border border-stone-100 flex flex-col sm:flex-row items-center gap-6 hover:-translate-y-1 transition-transform">
              <img
                src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80"
                alt="Bolsones de Carnes"
                className="w-28 h-28 rounded-2xl object-cover flex-shrink-0 shadow-md"
              />
              <div className="text-center sm:text-left space-y-2">
                <h3 className="text-xl font-black text-stone-900">
                  Bolsones de Carnes Armados
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Combos seleccionados para la semana o el asado del domingo al mejor precio directo de cabaña.
                </p>
                <button
                  type="button"
                  onClick={() => onEnterStore('Bolsones de Carnes')}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-red-600 hover:text-red-700 pt-1"
                >
                  <span>Ver bolsones y precios</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
