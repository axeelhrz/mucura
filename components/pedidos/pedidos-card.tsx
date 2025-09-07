import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

interface PedidoCardProps {
  pedido: {
    id: string;
    producto: {
      nombre: string;
      imagen: string;
      precio: number;
    };
    estado: string;
    fecha: string;
    lugarRetiro: string;
    cantidad: number;
  };
}

export default function PedidosCard({ pedido }: PedidoCardProps) {
  const getEstadoColor = (estado: string) => {
    switch (estado.toLowerCase()) {
      case "pendiente":
        return "bg-yellow-100 text-yellow-800";
      case "en proceso":
        return "bg-blue-100 text-blue-800";
      case "listo":
        return "bg-green-100 text-green-800";
      case "entregado":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="w-full max-w-sm hover:shadow-lg transition-shadow flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-800">
            Pedido #{pedido.id}
          </CardTitle>
          <Badge className={getEstadoColor(pedido.estado)}>
            {pedido.estado}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1">
        <div className="flex items-center space-x-3">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
            <img
              src={pedido.producto.imagen}
              alt={pedido.producto.nombre}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-gray-900">
              {pedido.producto.nombre}
            </h3>
            <p className="text-sm text-gray-600">Cantidad: {pedido.cantidad}</p>
            <p className="text-lg font-semibold text-blue-600">
              ${pedido.producto.precio.toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0 border-t border-gray-100 bg-gray-50/50">
        <div className="w-full space-y-2 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>{pedido.fecha}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{pedido.lugarRetiro}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
