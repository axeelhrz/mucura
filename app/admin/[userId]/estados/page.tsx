import EstadosClient from "@/components/estados/estados-client";
import { EstadoColumn } from "@/components/estados/estados-columns";
import prisma from "@/lib/prisma";

export default async function EstadosPage() {
  const estados = await prisma.pedido_estado.findMany();
  const formmatedEstados: EstadoColumn[] = estados.map((estado) => ({
    id: estado.id,
    nombre: estado.nombre || "",
    color: estado.color || "",
    es_inicial: estado.es_inicial || false,
    es_final: estado.es_final || false,
    estado_anterior: estado.estado_anterior,
    estado_siguiente: estado.estado_siguiente,
  }));
  return <EstadosClient estados={formmatedEstados} />;
}
