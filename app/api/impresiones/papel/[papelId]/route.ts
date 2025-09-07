import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ papelId: string }> }) {
  try {
    const { papelId } = await params;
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
    const { papel } = body;

    if (!papel) {
      return new NextResponse("El nombre del papel es requerido", { status: 400 });
    }

    const response = await prisma.impresion_papel.update({
      where: { id: papelId },
      data: {
        papel,
      },
    });

    return NextResponse.json({
      message: "Papel actualizado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[PAPEL_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ papelId: string }> }) {
  try {
    const { papelId } = await params;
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

    const response = await prisma.impresion_papel.delete({
      where: { id: papelId },
    });

    return NextResponse.json({
      message: "Papel eliminado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[PAPEL_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}