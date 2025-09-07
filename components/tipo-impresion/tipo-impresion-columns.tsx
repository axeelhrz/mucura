import { ColumnDef } from "@tanstack/react-table";
import TipoImpresionActions from "./tipo-impresion-actions";

export type TipoImpresionColumn = {
  id: string;
  nombre: string;
  precios: {
    desde: number;
    hasta: number;
    precio: number;
  }[];
};

export const tipoImpresionColumns: ColumnDef<TipoImpresionColumn>[] = [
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
    cell: ({ row }) => <TipoImpresionActions id={row.original.id} />,
  },
];
