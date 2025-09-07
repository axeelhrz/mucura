import TiendaClient from "@/components/tienda/tienda-client";
import { ProductoColumn } from "@/components/productos/productos-columns";

export default function TiendaPage() {
  const productos: ProductoColumn[] = [
    {
      id: "1",
      nombre: "Producto 1",
      url_img: "/img/land-1.jpg",
      categoria: "categoria 1",
      precio: 100,
    },
    {
      id: "2",
      nombre: "Producto 2",
      url_img: "/img/land-2.jpg",
      categoria: "categoria 2",
      precio: 200,
    },
    {
      id: "3",
      nombre: "Producto 3",
      url_img: "/img/land-3.jpg",
      categoria: "categoria 3",
      precio: 300,
    },
    {
      id: "4",
      nombre: "Producto 4",
      url_img: "/img/print1.jpg",
      categoria: "categoria 4",
      precio: 400,
    },
    {
      id: "6",
      nombre: "Producto 4",
      url_img: "/img/print1.jpg",
      categoria: "categoria 4",
      precio: 400,
    },
    {
      id: "5",
      nombre: "Producto 4",
      url_img: "/img/print1.jpg",
      categoria: "categoria 4",
      precio: 400,
    },
    {
      id: "7",
      nombre: "Producto 4",
      url_img: "/img/print1.jpg",
      categoria: "categoria 4",
      precio: 400,
    },
  ];

  return (
    <div className="pt-20 px-4 pb-4">
      <TiendaClient productos={productos} />
    </div>
  );
}
