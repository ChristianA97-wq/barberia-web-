import { Facebook, Instagram, Twitter, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                B
              </div>
              <span className="text-xl font-bold text-white">
                BarberIA
              </span>
            </div>

            <p className="text-sm mb-6">
              Transformando la comunicación de las barberías con inteligencia
              artificial de vanguardia.
            </p>

            <div className="flex gap-4">
              <Facebook className="w-5 h-5 hover:text-white cursor-pointer" />
              <Instagram className="w-5 h-5 hover:text-white cursor-pointer" />
              <Twitter className="w-5 h-5 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* PRODUCT */}
          <div>
            <h4 className="text-white font-bold mb-6">
              Producto
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer">
                Características
              </li>
              <li className="hover:text-white cursor-pointer">
                Cómo funciona
              </li>
              <li className="hover:text-white cursor-pointer">
                Precios
              </li>
              <li className="hover:text-white cursor-pointer">
                API Oficial
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-white font-bold mb-6">
              Empresa
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer">
                Sobre nosotros
              </li>
              <li className="hover:text-white cursor-pointer">
                Contacto
              </li>
              <li className="hover:text-white cursor-pointer">
                Blog
              </li>
              <li className="hover:text-white cursor-pointer">
                Privacidad
              </li>
            </ul>
          </div>

          {/* LOCATION */}
          <div>
            <h4 className="text-white font-bold mb-6">
              Ubicación
            </h4>
            <div className="bg-slate-800 h-32 rounded-xl flex items-center justify-center relative overflow-hidden">
              {/* Mapa de CDMX */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.816845210948!2d-99.14550538467063!3d19.432607386886835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff2ff19f567b%3A0x69f5a9fdb8d9b9d2!2sCiudad%20de%20M%C3%A9xico!5e0!3m2!1ses!2smx!4v1706500000000!5m2!1ses!2smx"
                className="absolute inset-0 w-full h-full rounded-xl"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

  {/* Icono y texto encima */}
  <div className="flex items-center gap-2 z-10 relative">
    <MapPin className="text-green-500" />
    <span className="text-sm text-white">
      Ciudad de México, MX
    </span>
  </div>
</div>

          </div>

        </div>
      </div>
    </footer>
  );
}
