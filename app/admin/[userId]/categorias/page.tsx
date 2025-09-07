import CategoriasClient from "@/components/categorias/categorias-client";
import prisma from "@/lib/prisma";
import { CategoriaColumn } from "@/components/categorias/categorias-columns";

export default async function CategoriasPage() {
  const categorias = await prisma.categoria.findMany();
  const formmatedCategorias: CategoriaColumn[] = categorias.map(
    (categoria) => ({
      id: categoria.id,
      nombre: categoria.nombre || "",
      color: categoria.color || "",
    })
  );

  return <CategoriasClient categorias={formmatedCategorias} />;
}
