import { useState } from 'react';
import { Clock, Send, Truck } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';

export default function Contacto({ onSubmitContact }) {
  const [contactForm, setContactForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    message: ''
  });
  const [sendingContact, setSendingContact] = useState(false);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setSendingContact(true);
    try {
      const submitted = await onSubmitContact(contactForm);
      if (submitted) {
        setContactForm({ fullName: '', phone: '', email: '', city: '', message: '' });
      }
    } finally {
      setSendingContact(false);
    }
  };

  return (
    <>
      {/* SECCIÓN 6: FORMULARIO DE CONTACTO */}
      <section id="contacto" className="py-20 px-4 sm:px-6 bg-stone-100 border-t border-stone-200">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-red-600">
                  Desde el campo a su hogar
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
                  Contactanos
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Dejanos tu consulta por abastecimiento, pedidos especiales o entregas y nuestro equipo te responderá a la brevedad.
                </p>

                <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3 text-xs">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <div>
                      <span className="font-black text-stone-900 block">Horarios de Atención</span>
                      <span className="text-stone-600 block">Lun - Vier: 7:00 a 17:30 hs</span>
                      <span className="text-stone-600 block">Sab: 7:00 a 14:30 hs</span>
                      <span className="text-stone-600 block">Mercado Norte, puesto 10</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-2 border-t border-stone-100">
                    <Truck className="w-5 h-5 text-sky-600 flex-shrink-0" />
                    <div>
                      <span className="font-black text-stone-900 block">Envíos y Retiros</span>
                      <span className="text-stone-600 block">
                        Coordinación directa por WhatsApp. Si necesitás envío, nos comunicamos para presupuestarlo según tu ubicación.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-extrabold text-stone-700 block mb-1">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.fullName}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, fullName: e.target.value })
                        }
                        placeholder="Nombre y Apellido"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-stone-700 block mb-1">
                        Tel / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, phone: e.target.value })
                        }
                        placeholder="+54 9 351 000 0000"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-extrabold text-stone-700 block mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        placeholder="ejemplo@gmail.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-stone-700 block mb-1">
                        Ciudad / Provincia
                      </label>
                      <input
                        type="text"
                        value={contactForm.city}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, city: e.target.value })
                        }
                        placeholder="Ej. Córdoba Capital"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-extrabold text-stone-700 block mb-1">
                      Mensaje *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      placeholder="Dejá aquí tu consulta o pedido..."
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sendingContact}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{sendingContact ? 'Enviando...' : 'Enviar Consulta'}</span>
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
