import TipoImpresionForm from "@/components/tipo-impresion/tipo-impresion-form";
import RangoPrecioForm from "@/components/rango-precio/rango-precio-form";
import RangoPrecioCard from "@/components/rango-precio/rango-precio-card";
import prisma from "@/lib/prisma";

interface TipoImpresionEditPageProps {
  params: Promise<{ tipoId: string }>;
}

export default async function TipoImpresionEditPage({ params }: TipoImpresionEditPageProps) {
  const { tipoId } = await params;
  
  const tipoImpresion = await prisma.impresion_tipo.findUnique({
    where: { id: tipoId },
    include: {
      precio_rango: true,
    },
  });

  if (!tipoImpresion) {
    return <div>Tipo de impresión no encontrado</div>;
  }

  const rangosFormatted = tipoImpresion.precio_rango.map((rango) => ({
    id: rango.id,
    desde: Number(rango.desde),
    hasta: Number(rango.hasta),
    precio: rango.precio || 0,
  }));

  return (
    <div className="space-y-6">
      <TipoImpresionForm 
        tipoImpresion={{
          id: tipoImpresion.id,
          tipo: tipoImpresion.tipo || "",
        }}
      />
      <RangoPrecioForm 
        isLoading={false}
        impresion_tipo_id={tipoImpresion.id}
      />
      <RangoPrecioCard 
        rangos={rangosFormatted}
      />
    </div>
  );
}
