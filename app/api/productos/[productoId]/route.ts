import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ productoId: string }> }) {
    try {
    const { productoId } = await params;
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
    const { nombre, descripcion, precio, imagen_url, categoriaId } = body;

    if (!nombre || !descripcion || !precio || !imagen_url || !categoriaId) {
      return new NextResponse("Nombre, imagen_url, descripcion, precio y categoriaId son requeridos", { status: 400 });
    }

    const response = await prisma.producto.update({
      where: { id: productoId },
      data: { nombre, descripcion, precio, imagen_url, categoria_id: categoriaId },
    });

    return NextResponse.json({
      message: "Producto actualizado exitosamente",
      data: { response },
    });
    } catch (error) {
    console.log("[PRODUCTOS_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ productoId: string }> }
) {
  try {
    const { productoId } = await params;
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

    const response = await prisma.producto.delete({
      where: { id: productoId },
    });

    return NextResponse.json({
      message: "Producto eliminado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[PRODUCTOS_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}