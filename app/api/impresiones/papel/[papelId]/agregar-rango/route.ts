import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request, {params}: {params: Promise<{ papelId: string }>}) {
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
    const { desde, hasta, precio } = body;
    
    if (!desde || !hasta || !precio) {
      return new NextResponse("Desde, hasta y precio son requeridos", { status: 400 });
    }

    const response = await prisma.precio_rango.create({
      data: {
        desde,
        hasta,
        precio,
        impresion_papel_id: papelId,
      },
    });
    
    return NextResponse.json({
      message: "Rango de precio creado exitosamente",
      data: { response },
    });
  } catch (error) {
    console.log("[PAPEL_RANGO_PRECIO_POST]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}