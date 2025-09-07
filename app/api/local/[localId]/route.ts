import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";



export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ localId: string }> }
) {
  try {
    const { localId } = await params;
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

    const local = await prisma.local.update({
      where: {
        id: localId,
      },
      data: {
        nombre,
        telefono,
        direccion,
      },
    });

    return NextResponse.json({
      message: "Local actualizado exitosamente",
      data: local,
    });
  } catch (error) {
    console.log("[LOCAL_PATCH]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ localId: string }> }
) {
  try {
    const { localId } = await params;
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

    // Verificar si el local tiene pedidos asociados
    const pedidosAsociados = await prisma.pedido.findFirst({
      where: {
        local_id: localId,
      },
    });

    if (pedidosAsociados) {
      return new NextResponse("No se puede eliminar el local porque tiene pedidos asociados", { status: 400 });
    }

    await prisma.local.delete({
      where: {
        id: localId,
      },
    });

    return NextResponse.json({
      message: "Local eliminado exitosamente",
    });
  } catch (error) {
    console.log("[LOCAL_DELETE]", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}
