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
    const { tipo } = body;

    if (!tipo) {
      return new NextResponse("El nombre del tipo de impresión es requerido", { status: 400 });
    }

    const response = await prisma.impresion_tipo.create({
      data: {
        tipo,
      },
    });

    return NextResponse.json({
      message: "Tipo de impresión creado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[TIPO_IMPRESION_POST]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}