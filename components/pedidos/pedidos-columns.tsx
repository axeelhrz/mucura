import { ColumnDef } from "@tanstack/react-table";
import PedidosActions from "./pedidos-actions";
import { Badge } from "@/components/ui/badge";

export type PedidoColumn = {
  id: string;
  cliente: string;
  producto: string;
  cantidad: number;
  precio: number;
  fecha: string;
  estado: string;
  impresiones: number;
};

// Función para obtener el variant del badge según el estado
const getEstadoBadgeVariant = (estado: string) => {
  switch (estado.toLowerCase()) {
    case 'completado':
      return 'default';
    case 'en proceso':
      return 'secondary';
    case 'pendiente':
      return 'outline';
    default:
      return 'secondary';
  }
};

export const pedidosColumns: ColumnDef<PedidoColumn>[] = [
  {
    header: "Cliente",
    accessorKey: "cliente",
  },
  {
    header: "Impresiones",
    accessorKey: "impresiones",
  },
  {
    header: "Producto",
    accessorKey: "producto",
  },
  {
    header: "Cantidad",
    accessorKey: "cantidad",
  },
  {
    header: "Precio",
    accessorKey: "precio",
  },
  {
    header: "Fecha",
    accessorKey: "fecha",
  },
  
  {
    header: "Estado",
    accessorKey: "estado",
    cell: ({ row }) => (
      <Badge variant={getEstadoBadgeVariant(row.original.estado)}>
        {row.original.estado}
      </Badge>
    ),
  },
  {
    header: "Acciones",
    accessorKey: "acciones",
    cell: ({ row }) => <PedidosActions id={row.original.id} />,
  },
];
