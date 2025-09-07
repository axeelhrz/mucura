import PedidosCard from "@/components/pedidos/pedidos-card";
import { Package } from "lucide-react";

// Datos de prueba para los pedidos
const pedidosPrueba = [
  {
    id: "001",
    producto: {
      nombre: "Impresión de T-Shirt Personalizada",
      imagen: "/img/print1.jpg",
      precio: 25000
    },
    estado: "En Proceso",
    fecha: "15 de Diciembre, 2024",
    lugarRetiro: "Sucursal Centro",
    cantidad: 2
  },
  {
    id: "002",
    producto: {
      nombre: "Banner Publicitario 2x3m",
      imagen: "/img/print2.jpg",
      precio: 45000
    },
    estado: "Listo",
    fecha: "10 de Diciembre, 2024",
    lugarRetiro: "Sucursal Norte",
    cantidad: 1
  }
];

export default function MisPedidos() {
  return (
    <div className="container mx-auto px-4 md:px-20 pt-20 pb-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mis Pedidos</h1>
        <p className="text-gray-600">Revisa el estado de tus pedidos y productos</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pedidosPrueba.map((pedido) => (
          <PedidosCard key={pedido.id} pedido={pedido} />
        ))}
      </div>
      
      {pedidosPrueba.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Package className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes pedidos aún</h3>
          <p className="text-gray-600">Cuando hagas tu primer pedido, aparecerá aquí</p>
        </div>
      )}
    </div>
  );
}