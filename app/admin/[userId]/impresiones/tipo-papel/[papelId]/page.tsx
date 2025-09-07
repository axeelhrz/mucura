import PapelForm from "@/components/papel/papel-form";
import RangoPrecioForm from "@/components/rango-precio/rango-precio-form";
import RangoPrecioCard from "@/components/rango-precio/rango-precio-card";
import prisma from "@/lib/prisma";

interface PapelEditPageProps {
  params: Promise<{ papelId: string }>;
}

export default async function PapelEditPage({ params }: PapelEditPageProps) {
  const { papelId } = await params;
  
  const papel = await prisma.impresion_papel.findUnique({
    where: { id: papelId },
    include: {
      precio_rango_precio_rango_impresion_papel_idToimpresion_papel: true,
    },
  });

  if (!papel) {
    return <div>Papel no encontrado</div>;
  }

  const rangosFormatted = papel.precio_rango_precio_rango_impresion_papel_idToimpresion_papel.map((rango) => ({
    id: rango.id,
    desde: Number(rango.desde),
    hasta: Number(rango.hasta),
    precio: rango.precio || 0,
  }));

  return (
    <div className="space-y-6">
      <PapelForm 
        papel={{
          id: papel.id,
          papel: papel.papel || "",
        }}
      />
      <RangoPrecioForm 
        isLoading={false}
        impresion_papel_id={papel.id}
      />
      <RangoPrecioCard 
        rangos={rangosFormatted}
      />
    </div>
  );
}
