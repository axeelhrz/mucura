import TipoColorForm from "@/components/tipo-color/tipo-color-form";
import prisma from "@/lib/prisma";

interface TipoColorEditPageProps {
  params: Promise<{ colorId: string }>;
}

export default async function TipoColorEditPage({ params }: TipoColorEditPageProps) {
  const { colorId } = await params;
  
  const tipoColor = await prisma.impresion_color.findUnique({
    where: { id: colorId },
  });

  if (!tipoColor) {
    return <div>Tipo de color no encontrado</div>;
  }

  return (
    <div className="space-y-6">
      <TipoColorForm 
        tipoColor={{
          id: tipoColor.id,
          color: tipoColor.color || "",
          precio: tipoColor.precio || 0,
        }}
      />
    </div>
  );
}
