import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ estadoId: string }> }) {
  try {
    const { estadoId } = await params;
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
    const { nombre, color, es_inicial, es_final, estado_anterior, estado_siguiente } = body;

    if (!nombre || !color) {
      return new NextResponse("Nombre y color son requeridos", { status: 400 });
    }

    const response = await prisma.pedido_estado.update({
      where: { id: estadoId },
      data: {
        nombre,
        color,
        es_inicial: es_inicial || false,
        es_final: es_final || false,
        estado_anterior: estado_anterior || null,
        estado_siguiente: estado_siguiente || null,
      },
    });

    return NextResponse.json({
      message: "Estado actualizado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[ESTADOS_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ estadoId: string }> }) {
  try {
    const { estadoId } = await params;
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

    const response = await prisma.pedido_estado.delete({
      where: { id: estadoId },
    });

    return NextResponse.json({
      message: "Estado eliminado exitosamente",
      data: { response },
    });
    } catch (error) {
    console.log("[ESTADOS_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}