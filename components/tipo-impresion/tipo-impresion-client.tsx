"use client";

import { DataTable } from "../ui/data-table";
import PageHeader from "../ui/header";
import { TipoImpresionColumn, tipoImpresionColumns } from "./tipo-impresion-columns";
import TipoImpresionForm from "./tipo-impresion-form";

export default function TipoImpresionClient({ tiposImpresion }: { tiposImpresion: TipoImpresionColumn[] }) {
  return (
    <div className="space-y-6">
      <PageHeader title="Tipos de Impresión" description="Gestiona los tipos de impresión" />
      <TipoImpresionForm isLoading={false} />
      <DataTable columns={tipoImpresionColumns} data={tiposImpresion || []} />
    </div>
  );
}
