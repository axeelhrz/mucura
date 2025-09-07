"use client";

import { ProductoColumn } from "../productos/productos-columns";
import { Button } from "../ui/button";
import Image from "next/image";

interface TiendaProductoCardProps {
  producto: ProductoColumn;
}

export default function TiendaProductoCard({
  producto,
}: TiendaProductoCardProps) {
  return (
    <div className="bg-white border border-gray-100 hover:border-gray-300 transition-all duration-200 overflow-hidden rounded-lg group">
      <div className="aspect-square relative overflow-hidden">
        <Image
          src={producto.url_img}
          alt={producto.nombre}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw"
        />
      </div>

      {/* Contenido debajo de la imagen */}
      <div className="p-4">
        <p className="text-sm text-gray-600 mb-3">{producto.categoria}</p>

        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {producto.nombre}
        </h3>

        {/* Precio y botón */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${producto.precio}
          </span>
          <Button size="sm" className="text-xs">
            Agregar
          </Button>
        </div>
      </div>
    </div>
  );
}
