"use client";

import { DataTable } from "@/components/ui/data-table";
import { productosColumns, ProductoColumn } from "./productos-columns";
import PageHeader from "../ui/header";

interface ProductosClientProps {
  productos: ProductoColumn[];
}

export default function ProductosClient({ productos }: ProductosClientProps) {
  return (
    <div className="space-y-6">
      <PageHeader title="Productos" description="Gestiona los productos de la tienda" />
      <DataTable columns={productosColumns} data={productos} />
    </div>
  );
}