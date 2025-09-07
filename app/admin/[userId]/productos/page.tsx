import ProductosClient from "@/components/productos/productos-client";
import { ProductoColumn } from "@/components/productos/productos-columns";
import prisma from "@/lib/prisma";



export default async function ProductosPage() {

  const productos = await prisma.producto.findMany({
    include: {
      categoria: true
    }
  });
  const formmatedProductos: ProductoColumn[] = productos.map((producto) => ({
    id: producto.id,
    nombre: producto.nombre || "",
    url_img: producto.imagen_url || "",
    descripcion: producto.descripcion || "",
    precio: producto.precio || 0,
    categoria: producto.categoria?.nombre || "Sin categoría",
  }));


    return (
        <div>
            <ProductosClient productos={formmatedProductos} />
        </div>
    )
}
