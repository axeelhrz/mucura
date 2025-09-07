import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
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
    const { impresion_papel_id, impresion_color_id, impresion_tipo_id, pedidoId } = body;

    if (!impresion_papel_id || !impresion_color_id || !impresion_tipo_id || !pedidoId) {
      return new NextResponse("Impresion papel, color, tipo y pedido son requeridos", { status: 400 });
    }

    const response = await prisma.impresion.create({
      data: {
        impresion_papel_id: impresion_papel_id,
        impresion_color_id: impresion_color_id,
        impresion_tipo_id: impresion_tipo_id,
        pedido_id: pedidoId,
      },
    });

    return NextResponse.json({
      message: "Impresion creada exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[IMPRESIONES_POST]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}