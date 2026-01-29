import Image from "next/image";
export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto text-center">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 mb-6 rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
          ✨ Nuevo
          <span className="font-normal">IA para Barberos</span>
        </span>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
          Tu WhatsApp agenda,
          <br />
          <span className="text-green-500">tú confirmas</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          Deja de perder tiempo respondiendo mensajes mientras cortas.
          Nuestra IA toma los datos y tú solo confirmas la cita.
        </p>

        {/* CTA */}
        <div className="flex justify-center gap-4">
          <button className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-4 rounded-full font-bold shadow-lg transition">
            Empieza tu prueba gratis →
          </button>
        </div>

        {/* Caption */}
        <p className="text-sm text-slate-400 mt-4">
          Sin tarjeta de crédito • 14 días gratis
        </p>

       {/* Mockup */}
<div className="mt-16 relative w-full h-64 md:h-96 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-2xl">
  <Image
    src="/imagenes/hero.webp"
    alt="Vista del panel de BarberIA"
    fill
    priority
    className="object-cover"
  />
</div>


      </div>
    </section>
  );
}
