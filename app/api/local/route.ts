import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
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

    const locales = await prisma.local.findMany({
      orderBy: {
        created_at: "desc",
      },
    });

    return NextResponse.json(locales);
  } catch (error) {
    console.log("[LOCALES_GET]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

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
    const { nombre, telefono, direccion } = body;

    if (!nombre || !telefono || !direccion) {
      return new NextResponse("Nombre, teléfono y dirección son requeridos", { status: 400 });
    }

    const local = await prisma.local.create({
      data: {
        nombre,
        telefono,
        direccion,
      },
    });

    return NextResponse.json({
      message: "Local creado exitosamente",
      data: local,
    });
  } catch (error) {
    console.log("[LOCALES_POST]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}
