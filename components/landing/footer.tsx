import { Globe, Shield, Truck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Sección principal del footer */}
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Columna 1: Vender con Mucura */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Vender con Mucura</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link href="/impresiones" className="hover:text-gray-900 transition-colors">Impresión bajo demanda</Link></li>
              <li><Link href="/categorias" className="hover:text-gray-900 transition-colors">Conectar tu tienda</Link></li>
              <li><Link href="/productos" className="hover:text-gray-900 transition-colors">Vender online sin inventario</Link></li>
              <li><Link href="/admin" className="hover:text-gray-900 transition-colors">Crecer tu empresa</Link></li>
            </ul>
          </div>

          {/* Columna 2: Crear productos personalizados */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Crear productos personalizados</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link href="/catalogo" className="hover:text-gray-900 transition-colors">Catálogo de productos</Link></li>
              <li><Link href="/disenos" className="hover:text-gray-900 transition-colors">Diseña tu propio</Link></li>
              <li><Link href="/calidad" className="hover:text-gray-900 transition-colors">Calidad</Link></li>
              <li><Link href="/herramientas" className="hover:text-gray-900 transition-colors">Herramientas de diseño</Link></li>
            </ul>
          </div>

          {/* Columna 3: Explorar */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Explorar</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link></li>
              <li><Link href="/academia" className="hover:text-gray-900 transition-colors">Academia Mucura</Link></li>
              <li><Link href="/noticias" className="hover:text-gray-900 transition-colors">Noticias</Link></li>
              <li><Link href="/casos-exito" className="hover:text-gray-900 transition-colors">Casos de éxito</Link></li>
            </ul>
          </div>

          {/* Columna 4: Recursos */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Recursos</h3>
            <ul className="space-y-3 text-gray-600">
              <li><Link href="/ayuda" className="hover:text-gray-900 transition-colors">Centro de ayuda</Link></li>
              <li><Link href="/envios" className="hover:text-gray-900 transition-colors">Envíos</Link></li>
              <li><Link href="/devoluciones" className="hover:text-gray-900 transition-colors">Devoluciones</Link></li>
              <li><Link href="/politicas" className="hover:text-gray-900 transition-colors">Políticas</Link></li>
            </ul>
          </div>
        </div>

        {/* Sección de confianza minimalista */}
        <div className="mt-16 pt-12 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Confianza mundial */}
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-gray-400" />
              <div>
                <h4 className="font-medium text-gray-900">Confianza mundial</h4>
                <p className="text-sm text-gray-500">Más de 10,000 pedidos entregados desde 2020</p>
              </div>
            </div>

            {/* Calidad insuperable */}
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-400" />
              <div>
                <h4 className="font-medium text-gray-900">Calidad insuperable</h4>
                <p className="text-sm text-gray-500">99.8% de aprobación de pedidos</p>
              </div>
            </div>

            {/* Soporte 24/7 */}
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-gray-400" />
              <div>
                <h4 className="font-medium text-gray-900">Soporte 24/7</h4>
                <p className="text-sm text-gray-500">Nuestros expertos están aquí para ayudar</p>
              </div>
            </div>
          </div>
        </div>

        {/* Métodos de pago y envío minimalistas */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Métodos de pago */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Métodos de pago:</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">Visa</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">Mastercard</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">PayPal</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">American Express</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">Apple Pay</span>
              </div>
            </div>

            {/* Empresas de envío */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Entregamos con:</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">FedEx</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">DHL</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">USPS</span>
                <span className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">Correo Nacional</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer inferior minimalista */}
      <div className="border-t border-gray-100 py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Logo y copyright */}
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Mucura Logo"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span className="text-gray-500">© 2020 - 2025 Todos los derechos reservados. Mucura®</span>
            </div>

            {/* Enlaces legales */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-500">
              <Link href="/privacidad" className="hover:text-gray-900 transition-colors">Política de Privacidad</Link>
              <Link href="/terminos" className="hover:text-gray-900 transition-colors">Términos de Servicio</Link>
              <Link href="/cookies" className="hover:text-gray-900 transition-colors">Cookies</Link>
              <Link href="/mapa-sitio" className="hover:text-gray-900 transition-colors">Mapa del Sitio</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
