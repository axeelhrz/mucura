import PedidosClient from "@/components/pedidos/pedidos-client";
import { PedidoColumn } from "@/components/pedidos/pedidos-columns";
import prisma from "@/lib/prisma";


export default async function PedidosPage() {

  const pedidos = await prisma.pedido.findMany({
    include: {
      pedido_producto: {
        include: {
          producto: true
        }
      },
      impresion: true,
      pedido_estado: true, 
      local: true,     
    },
  });

  // Obtener información de usuarios para los pedidos
  const userIds = pedidos.map(pedido => pedido.user_id).filter((id): id is string => id !== null);
  const usuarios = await prisma.datos_usuario.findMany({
    where: {
      user_id: {
        in: userIds
      }
    }
  });

  // Crear un mapa de usuarios para acceso rápido
  const usuariosMap = new Map(usuarios.map(usuario => [usuario.user_id, usuario]));

  const pedidosFormatted: PedidoColumn[] = pedidos.map((pedido) => {
    const usuario = pedido.user_id ? usuariosMap.get(pedido.user_id) : null;
    const primerProducto = pedido.pedido_producto[0];
    
    return {
      id: pedido.id,
      cliente: usuario ? `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() || 'Sin nombre' : 'Usuario no encontrado',
      producto: primerProducto?.producto?.nombre || 'Sin producto',
      cantidad: primerProducto?.cantidad || 0,
      precio: primerProducto?.producto?.precio || 0,
      fecha: pedido.created_at.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      estado: pedido.pedido_estado?.nombre || 'Sin estado',
      impresiones: pedido.impresion.length,
    };
  });

  return <PedidosClient pedidos={pedidosFormatted} />;
}
