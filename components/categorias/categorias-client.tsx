"use client";
import { DataTable } from "@/components/ui/data-table";
import { categoriasColumns, CategoriaColumn } from "./categorias-columns";
import CategoriaForm from "./categoria-form";

interface CategoriasClientProps {
  categorias: CategoriaColumn[];
}

export default function CategoriasClient({
  categorias,
}: CategoriasClientProps) {
  return (
    <div className="flex flex-col gap-4">
      <CategoriaForm onSubmit={() => {}} isLoading={false} />
      <DataTable columns={categoriasColumns} data={categorias} />
    </div>
  );
}
