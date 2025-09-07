import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ categoriaId: string }> }
) {
  try {
    const { categoriaId } = await params;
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
    const { nombre } = body;

    if (!nombre) {
      return new NextResponse("Nombre es requerido", { status: 400 });
    }

    const response = await prisma.categoria.update({
      where: { id: categoriaId },
      data: { nombre },
    });

    return NextResponse.json({
      message: "Categoría actualizada exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[CATEGORIA_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ categoriaId: string }> }
) {
  try {
    const { categoriaId } = await params;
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

    const response = await prisma.categoria.delete({
      where: { id: categoriaId },
    });

    return NextResponse.json({
      message: "Categoría eliminada exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[CATEGORIA_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}
