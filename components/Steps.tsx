
import { MessageSquare, Clock, ThumbsUp } from "lucide-react";

export default function Steps() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Agenda en 3 simples pasos
          </h2>
          <p className="text-slate-600 mt-2">
            Tu flujo de trabajo ahora es 10x más rápido
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[{
            icon: MessageSquare,
            title: "1. Recibe",
            desc: "Tu cliente te escribe por WhatsApp Business pidiendo una cita como siempre."
          },{
            icon: Clock,
            title: "2. Procesa",
            desc: "Nuestra IA identifica automáticamente el servicio, la fecha y la hora."
          },{
            icon: ThumbsUp,
            title: "3. Confirma",
            desc: "Revisas y apruebas la cita con un solo toque."
          }].map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border text-center">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
