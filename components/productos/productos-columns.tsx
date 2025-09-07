import { ColumnDef } from "@tanstack/react-table";
import ProductosActions from "./productos-actions";
import Image from "next/image";

export type ProductoColumn = {
  id: string;
  nombre: string;
  url_img: string;
  precio: number;
  categoria: string;
};

export const productosColumns: ColumnDef<ProductoColumn>[] = [
  {
    header: "Imagen",
    accessorKey: "url_img",
    cell: ({ row }) => (
      <div className="w-16 h-16 relative">
        <Image
          src={row.original.url_img}
          alt={row.original.nombre}
          fill
          className="object-cover rounded-md"
        />
      </div>
    ),
  },
  {
    header: "Producto",
    accessorKey: "nombre",
  },

  {
    header: "Precio",
    accessorKey: "precio",
  },
  {
    header: "Categoria",
    accessorKey: "categoria",
  },
  {
    header: "Acciones",
    accessorKey: "acciones",
    cell: ({ row }) => <ProductosActions id={row.original.id} />,
  },
];
