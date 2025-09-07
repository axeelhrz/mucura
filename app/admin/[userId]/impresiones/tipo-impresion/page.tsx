import TipoImpresionClient from "@/components/tipo-impresion/tipo-impresion-client";
import prisma from "@/lib/prisma";
import { TipoImpresionColumn } from "@/components/tipo-impresion/tipo-impresion-columns";

export default async function TipoImpresionPage() {
  const tiposImpresion = await prisma.impresion_tipo.findMany({
    include: {
      precio_rango: true,
    },
  });
  
  const tiposFormatted: TipoImpresionColumn[] = tiposImpresion.map((tipo) => ({
    id: tipo.id,
    nombre: tipo.tipo || "",
    precios: tipo.precio_rango.map((rango) => ({
      desde: Number(rango.desde),
      hasta: Number(rango.hasta),
      precio: rango.precio || 0,
    })),
  }));
  
  return <TipoImpresionClient tiposImpresion={tiposFormatted} />;
}