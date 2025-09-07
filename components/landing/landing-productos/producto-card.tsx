import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

interface ProductoCardProps {
  id: string;
  nombre: string;
  descripcion: string;
  imagen: string;
  precio?: string;
  categoria: string;
  href: string;
  destacado?: boolean;
  rating?: number;
  reviews?: number;
}

export default function ProductoCard({
    nombre, descripcion, imagen, categoria, href,
    destacado = false, rating = 4.8, reviews = 120
  }: ProductoCardProps) {
    return (
      <Link href={href} className="group block">
        <div className="bg-white border border-gray-100 hover:border-gray-300 transition-colors duration-200 overflow-hidden">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={imagen}
              alt={nombre}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw"
              priority={destacado}
            />
          </div>
          
          {/* Contenido debajo de la imagen */}
          <div className="p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-2">{nombre}</h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{descripcion}</p>
            
            {/* Rating minimalista */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Star className="w-4 h-4 fill-current text-yellow-400" />
              <span>{rating}</span>
              <span className="text-gray-400">({reviews})</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }
  