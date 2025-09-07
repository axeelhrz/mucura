import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ tipoId: string }> }) {
  try {
    const { tipoId } = await params;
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
    const { tipo } = body;

    if (!tipo) {
      return new NextResponse("El nombre del tipo de impresión es requerido", { status: 400 });
    }

    const response = await prisma.impresion_tipo.update({
      where: { id: tipoId },
      data: {
        tipo,
      },
    });

    return NextResponse.json({
      message: "Tipo de impresión actualizado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[TIPO_IMPRESION_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ tipoId: string }> }) {
  try {
    const { tipoId } = await params;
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

    const response = await prisma.impresion_tipo.delete({
      where: { id: tipoId },
    });

    return NextResponse.json({
      message: "Tipo de impresión eliminado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[TIPO_IMPRESION_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}