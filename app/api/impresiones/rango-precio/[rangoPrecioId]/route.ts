import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ rangoPrecioId: string }> }) {
  try {
    const { rangoPrecioId } = await params;
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const datos_usuario = await prisma.datos_usuario.findFirst({
      where: {
        user_id: user.id,
      },
    });

    if (!datos_usuario) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    if (datos_usuario.rol !== "admin") {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { desde, hasta, precio, impresion_papel_id, impresion_color_id, impresion_tipo_id } = body;

    if (!desde || !hasta || precio === undefined) {
      return new NextResponse("Desde, hasta y precio son requeridos", { status: 400 });
    }

    if (desde >= hasta) {
      return new NextResponse("El valor 'desde' debe ser menor que 'hasta'", { status: 400 });
    }

    // Verificar que no haya superposición de rangos (excluyendo el rango actual)
    const rangosExistentes = await prisma.precio_rango.findMany({
      where: {
        AND: [
          {
            OR: [
              // Buscar rangos que se superpongan con el nuevo rango
              {
                AND: [
                  { desde: { lte: BigInt(hasta) } },
                  { hasta: { gte: BigInt(desde) } },
                ],
              },
            ],
          },
          // Excluir el rango actual que se está editando
          { id: { not: rangoPrecioId } },
          // Filtrar por el mismo tipo de impresión
          ...(impresion_papel_id ? [{ impresion_papel_id }] : []),
          ...(impresion_color_id ? [{ impresion_color_id }] : []),
          ...(impresion_tipo_id ? [{ impresion_tipo_id }] : []),
        ],
      },
    });

    if (rangosExistentes.length > 0) {
      const rangosSuperpuestos = rangosExistentes.map(rango => 
        `${Number(rango.desde)}-${Number(rango.hasta)}`
      ).join(', ');
      
      return new NextResponse(
        `El rango ${desde}-${hasta} se superpone con rangos existentes: ${rangosSuperpuestos}`,
        { status: 400 }
      );
    }

    const response = await prisma.precio_rango.update({
      where: { id: rangoPrecioId },
      data: {
        desde: BigInt(desde),
        hasta: BigInt(hasta),
        precio,
        impresion_papel_id: impresion_papel_id || null,
        impresion_color_id: impresion_color_id || null,
        impresion_tipo_id: impresion_tipo_id || null,
      },
    });

    return NextResponse.json({
      message: "Rango de precio actualizado exitosamente",
      data: { 
        response: {
          ...response,
          desde: Number(response.desde),
          hasta: Number(response.hasta),
        }
      },
    });
  } catch (error) {
    console.log("[RANGO_PRECIO_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ rangoPrecioId: string }> }) {
  try {
    const { rangoPrecioId } = await params;
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const datos_usuario = await prisma.datos_usuario.findFirst({
      where: {
        user_id: user.id,
      },
    });

    if (!datos_usuario) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    if (datos_usuario.rol !== "admin") {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const response = await prisma.precio_rango.delete({
      where: { id: rangoPrecioId },
    });

    return NextResponse.json({
      message: "Rango de precio eliminado exitosamente",
      data: { 
        response: {
          ...response,
          desde: Number(response.desde),
          hasta: Number(response.hasta),
        }
      },
    });
  } catch (error) {
    console.log("[RANGO_PRECIO_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}
