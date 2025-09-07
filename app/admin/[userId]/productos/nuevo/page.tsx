import ProductoForm from "@/components/productos/producto-form";
import prisma from "@/lib/prisma";

export default async function NuevoProductoPage() {

  const categorias = await prisma.categoria.findMany({
    orderBy: {
      nombre: 'asc'
    }
  });

  return <ProductoForm categorias={categorias} />;
}