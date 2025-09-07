import { ColumnDef } from "@tanstack/react-table";
import CategoriasActions from "./categoria-actions";

export type CategoriaColumn = {
  id: string;
  nombre: string;
};

export const categoriasColumns: ColumnDef<CategoriaColumn>[] = [
  {
    header: "Categoría",    
    accessorKey: "nombre",
  },
  {
    header: "",
    accessorKey: "acciones",
    cell: ({ row }) => <CategoriasActions id={row.original.id} />,
  },
];