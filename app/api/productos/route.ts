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
    const { nombre, imagen_url, descripcion, precio, categoriaId } = body;

    if (!nombre || !imagen_url || !descripcion || !precio || !categoriaId) {
      return new NextResponse("Nombre, imagen_url, descripcion, precio y categoriaId son requeridos", { status: 400 });
    }

    const response = await prisma.producto.create({
      data: {
        nombre,
        imagen_url,
        descripcion,
        precio,
        categoria_id: categoriaId,
      },
    });

    return NextResponse.json({
      message: "Producto creado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[PRODUCTOS_POST]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}