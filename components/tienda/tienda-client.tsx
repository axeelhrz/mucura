"use client";

import { ProductoColumn } from "../productos/productos-columns";
import TiendaProductoCard from "./tienda-producto-card";

interface TiendaClientProps {
  productos: ProductoColumn[];
}

export default function TiendaClient({ productos }: TiendaClientProps) {
  return (
    <div className="space-y-10">
      {" "}
      {/* Título principal */}
      <div className="text-center space-y-2">
        <div className="text-center">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Tienda
          </h2>
          <div className="w-16 h-px bg-gray-300 mx-auto"></div>
        </div>
        <h1 className="font-bold text-gray-900">
          Agrega productos a tu pedido y retira en nuestros locales
        </h1>
        <p className="text-xs text-gray-600 max-w-2xl mx-auto">
          Explora nuestra tienda y agrega productos a tu pedido.
        </p> 
      </div>
      {/* Sección de productos */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* mapear productos */}
        {productos.map((producto) => (
          <TiendaProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
}
