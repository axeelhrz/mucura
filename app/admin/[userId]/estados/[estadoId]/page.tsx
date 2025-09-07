import EstadoForm from "@/components/estados/estado-form";
import prisma from "@/lib/prisma";

export default async function EstadoPage({
  params,
}: {
  params: Promise<{ estadoId: string }>;
}) {
  const { estadoId } = await params;
  const estado = await prisma.pedido_estado.findFirst({
    where: { id: estadoId },
  });

  const estadosExistentes = await prisma.pedido_estado.findMany({
    where: {
      id: {
        not: estadoId,
      },
    },
  });

  if (!estado) {
    return <div>Estado no encontrado</div>;
  }

  const estadoFormatted = {
    id: estado.id,
    nombre: estado.nombre || "",
    color: estado.color || "",
    es_inicial: estado.es_inicial || false,
    es_final: estado.es_final || false,
    estado_anterior: estado.estado_anterior,
    estado_siguiente: estado.estado_siguiente,
  };

  const estadosFormatted = estadosExistentes.map(estado => ({
    id: estado.id,
    nombre: estado.nombre || "",
  }));

  return <div><EstadoForm estado={estadoFormatted} estadosExistentes={estadosFormatted} /></div>;
} 