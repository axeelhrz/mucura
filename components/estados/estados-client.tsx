"use client";
import { DataTable } from "@/components/ui/data-table";
import { createEstadosColumns, EstadoColumn } from "./estados-columns";
import EstadoForm from "./estado-form";
import PageHeader from "../ui/header";

interface EstadosClientProps {
  estados: EstadoColumn[];
}

export default function EstadosClient({
  estados,
}: EstadosClientProps) {
  const estadosExistentes = estados.map(estado => ({
    id: estado.id,
    nombre: estado.nombre || "",
  }));

  const estadosColumns = createEstadosColumns(estadosExistentes);

  return (
    <div className="space-y-6">
      <PageHeader title="Estados" description="Gestiona los estados de los pedidos" />
      <EstadoForm isLoading={false} estadosExistentes={estadosExistentes} />
      <DataTable columns={estadosColumns} data={estados} />
    </div>
  );
}
