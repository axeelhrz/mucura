import PapelClient from "@/components/papel/papel-client";
import prisma from "@/lib/prisma";
import { PapelColumn } from "@/components/papel/papel-columns";

export default async function TipoPapelPage() {
  const papeles = await prisma.impresion_papel.findMany({
    include: {
      precio_rango_precio_rango_impresion_papel_idToimpresion_papel: true,
    },
  });
  
  const papelesFormatted: PapelColumn[] = papeles.map((papel) => ({
    id: papel.id,
    nombre: papel.papel || "",
    precios: papel.precio_rango_precio_rango_impresion_papel_idToimpresion_papel.map((rango) => ({
      desde: Number(rango.desde),
      hasta: Number(rango.hasta),
      precio: rango.precio || 0,
    })),
  }));
  
  return <PapelClient papeles={papelesFormatted} />;
}
