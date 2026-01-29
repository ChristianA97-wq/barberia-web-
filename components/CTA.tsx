"use client";
export default function CTA() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto bg-green-500 rounded-[2.5rem] p-12 text-center text-white shadow-2xl shadow-green-500/20">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          ¿Listo para modernizar tu barbería?
        </h2>

        <p className="text-green-100 text-lg mb-10 max-w-lg mx-auto">
          Únete a más de 500 barberos que ya están agendando en piloto automático.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-green-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-green-50 transition">
            Empieza Gratis Hoy
          </button>

          <button className="bg-transparent border-2 border-green-400 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-green-600 transition">
            Ver Demo Video
          </button>
        </div>

        <p className="text-xs text-green-200 mt-6">
          No requiere configuración técnica • Soporte 24/7 en español
        </p>
      </div>
    </section>
  );
}
