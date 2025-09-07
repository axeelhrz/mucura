"use client";

import { DataTable } from "@/components/ui/data-table";
import { PedidoColumn, pedidosColumns } from "./pedidos-columns";
import PageHeader from "../ui/header";

interface PedidosClientProps {
  pedidos: PedidoColumn[];
}

export default function PedidosClient({ pedidos }: PedidosClientProps) {
  return (
    <div className="space-y-6">
      <PageHeader title="Pedidos" description="Gestiona los pedidos de los clientes" />
      <DataTable columns={pedidosColumns} data={pedidos} />
    </div>
  );
}
