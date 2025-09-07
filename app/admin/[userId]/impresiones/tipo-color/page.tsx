import TipoColorClient from "@/components/tipo-color/tipo-color-client";
import prisma from "@/lib/prisma";
import { TipoColorColumn } from "@/components/tipo-color/tipo-color-columns";

export default async function TipoColorPage() {
  const tiposColor = await prisma.impresion_color.findMany();
  
  const tiposFormatted: TipoColorColumn[] = tiposColor.map((color) => ({
    id: color.id,
    nombre: color.color || "",
    precio: color.precio || 0,
  }));
  
  return <TipoColorClient tiposColor={tiposFormatted} />;
}