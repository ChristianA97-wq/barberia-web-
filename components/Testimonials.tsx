"use client";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Marcos Silva",
              shop: "The Gentlemen Barber Shop",
              quote:
                "Antes perdía media cortada respondiendo WhatsApps. Ahora solo reviso y doy clic. ¡Es un cambio de juego!",
            },
            {
              name: "David León",
              shop: "Barbería El Corte",
              quote:
                "La IA es sorprendentemente inteligente. Entiende incluso cuando mis clientes escriben con faltas o muy rápido.",
            },
            {
              name: "Álex Torres",
              shop: "Urban Style",
              quote:
                "Instalarlo fue cuestión de 5 minutos. Mis clientes ni se dieron cuenta, pero yo trabajo mucho más tranquilo.",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex text-green-400 mb-4 gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-current"
                    />
                  ))}
                </div>

                <p className="text-slate-600 italic text-sm mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-300 rounded-full" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.shop}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
