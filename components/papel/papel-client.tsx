"use client";

import { DataTable } from "../ui/data-table";
import PageHeader from "../ui/header";
import { PapelColumn, papelColumns } from "./papel-columns";
import PapelForm from "./papel-form";

export default function PapelClient({ papeles }: { papeles: PapelColumn[] }) {


  return (
    <div className="space-y-6">
      <PageHeader title="Papeles" description="Gestiona los papeles de las impresiones" />
      <PapelForm isLoading={false} />
      <DataTable columns={papelColumns} data={papeles || []} />
    </div>
  );
}