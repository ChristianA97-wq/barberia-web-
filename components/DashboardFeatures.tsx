"use client";
import { Check } from "lucide-react";

export default function DashboardFeatures() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">

        {/* LEFT: Dashboard Mockup */}
        <div className="flex-1 w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-6 border border-slate-100 relative">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-sm font-bold text-slate-700">
                  Bandeja de Entrada IA
                </span>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                3 Pendientes
              </span>
            </div>

            {/* Card */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full" />
                  <div>
                    <h4 className="font-bold text-slate-900">Juan Pérez</h4>
                    <p className="text-xs text-slate-500">hace 2 min</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-green-500 text-white px-2 py-1 rounded-full">
                  WHATSAPP
                </span>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Servicio:</span>
                  <span className="font-medium">Corte + Barba</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Fecha:</span>
                  <span className="font-bold text-slate-900">
                    Hoy, 16:30
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-bold hover:bg-green-600">
                  Aprobar Cita
                </button>
                <button className="flex-1 bg-white border border-slate-200 text-slate-600 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
                  Editar
                </button>
              </div>
            </div>

            {/* Ghost card */}
            <div className="bg-slate-50 rounded-2xl p-4 mt-4 opacity-50 blur-[1px]">
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full" />
                <div className="h-4 w-24 bg-slate-200 rounded" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Features */}
        <div className="flex-1 space-y-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Control total desde tu panel inteligente
          </h2>

          <div className="space-y-6">
            {[
              {
                title: "Sin errores de escritura",
                desc:
                  "Nuestra IA entiende lenguaje natural, abreviaturas y fechas relativas como 'mañana' o 'el lunes'.",
              },
              {
                title: "Evita solapamientos",
                desc:
                  "El sistema te avisa si ya tienes una cita a esa hora antes de que confirmes.",
              },
              {
                title: "Sincronización Automática",
                desc:
                  "Al confirmar, se añade a tu Google Calendar o agenda local de forma instantánea.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1 flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TRUST LOGOS */}
      <div className="mt-20 text-center opacity-60">
        <p className="text-xs font-bold tracking-widest uppercase mb-6 text-slate-400">
          Potenciado por tecnología de confianza
        </p>
        <div className="flex justify-center gap-8 md:gap-16 items-center grayscale">
          <span className="font-bold flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-400 rounded-full" />
            WhatsApp API
          </span>
          <span className="font-bold flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-400 rounded-full" />
            Google Cloud
          </span>
          <span className="font-bold flex items-center gap-2">
            <Check className="w-4 h-4" />
            Security Verified
          </span>
        </div>
      </div>
    </section>
  );
}
