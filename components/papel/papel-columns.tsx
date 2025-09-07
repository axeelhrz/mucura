import { ColumnDef } from "@tanstack/react-table";
import PapelActions from "./papel-actions";

export type PapelColumn = {
  id: string;
  nombre: string;
  precios: {
    desde: number;
    hasta: number;
    precio: number;
  }[];
};

export const papelColumns: ColumnDef<PapelColumn>[] = [
  {
    header: "Nombre",
    accessorKey: "nombre",
  },

  {
    header: "Rangos de Precios",
    accessorKey: "precios",
    cell: ({ row }) => {
      const precios = row.getValue("precios") as { desde: number; hasta: number; precio: number }[];
      if (!precios || precios.length === 0) {
        return <span className="text-muted-foreground">Sin precios</span>;
      }
      return (
        <div className="space-y-1">
          {precios.map((precio, index) => (
            <div key={index} className="text-sm">
              {precio.desde} - {precio.hasta}: ${precio.precio}
            </div>
          ))}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <PapelActions id={row.original.id} />,
  },
];
