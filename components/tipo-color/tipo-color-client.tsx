"use client";

import { DataTable } from "../ui/data-table";
import PageHeader from "../ui/header";
import { TipoColorColumn, tipoColorColumns } from "./tipo-color-columns";
import TipoColorForm from "./tipo-color-form";

export default function TipoColorClient({ tiposColor }: { tiposColor: TipoColorColumn[] }) {
  return (
    <div className="space-y-6">
      <PageHeader title="Tipos de Color" description="Gestiona los tipos de color de las impresiones" />
      <TipoColorForm isLoading={false} />
      <DataTable columns={tipoColorColumns} data={tiposColor || []} />
    </div>
  );
}
