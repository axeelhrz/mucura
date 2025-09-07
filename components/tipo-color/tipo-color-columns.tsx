import { ColumnDef } from "@tanstack/react-table";
import TipoColorActions from "./tipo-color-actions";

export type TipoColorColumn = {
  id: string;
  nombre: string;
  precio: number;
};

export const tipoColorColumns: ColumnDef<TipoColorColumn>[] = [
  {
    header: "Nombre",
    accessorKey: "nombre",
  },
  {
    header: "Precio",
    accessorKey: "precio",
    cell: ({ row }) => {
      const precio = row.getValue("precio") as number;
      return <span className="font-medium">${precio}</span>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <TipoColorActions id={row.original.id} />,
  },
];
