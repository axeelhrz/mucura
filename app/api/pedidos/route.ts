import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { 
      localId, 
      productos, // Array de { productoId, cantidad }
      impresiones // Array de { impresion_papel_id, impresion_color_id, impresion_tipo_id, archivos: [{ archivo_url, nombre, copias, paginas }] }
    } = body;

    // Validar que al menos haya productos o impresiones
    if ((!productos || productos.length === 0) && (!impresiones || impresiones.length === 0)) {
      return new NextResponse("Debe incluir al menos productos o impresiones", { status: 400 });
    }

    // Buscar el estado inicial del pedido
    const estadoInicial = await prisma.pedido_estado.findFirst({
      where: { es_inicial: true }
    });

    if (!estadoInicial) {
      return new NextResponse("No se encontró el estado inicial del pedido", { status: 500 });
    }

    // Crear el pedido
    const pedido = await prisma.pedido.create({
      data: {
        user_id: user.id,
        local_id: localId || null,
        pedido_estado_id: estadoInicial.id,
      },
    });

    // Crear las relaciones con productos si existen
    if (productos && productos.length > 0) {
      const productosData = productos.map((item: { productoId: string; cantidad: number }) => ({
        producto_id: item.productoId,
        pedido_id: pedido.id,
        cantidad: item.cantidad,
      }));

      await prisma.pedido_producto.createMany({
        data: productosData,
      });
    }

    // Crear las impresiones si existen
    if (impresiones && impresiones.length > 0) {
      for (const impresion of impresiones) {
        const nuevaImpresion = await prisma.impresion.create({
          data: {
            impresion_papel_id: impresion.impresion_papel_id,
            impresion_color_id: impresion.impresion_color_id,
            impresion_tipo_id: impresion.impresion_tipo_id,
            pedido_id: pedido.id,
          },
        });

        // Crear los archivos de impresión si existen
        if (impresion.archivos && impresion.archivos.length > 0) {
          const archivosData = impresion.archivos.map((archivo: { archivo_url: string; nombre: string; copias: number; paginas: number }) => ({
            impresion_id: nuevaImpresion.id,
            archivo_url: archivo.archivo_url,
            nombre: archivo.nombre,
            copias: archivo.copias,
            paginas: archivo.paginas,
          }));

          await prisma.impresion_archivo.createMany({
            data: archivosData,
          });
        }
      }
    }

    return NextResponse.json({
      message: "Pedido creado exitosamente",
    });
  } catch (error) {
    console.log("[PEDIDOS_POST]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

