"use server";

import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function confirmEmail(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email");
  const token = formData.get("token");

  if (!email || !token) {
    return { error: { message: "Email y token son requeridos" } };
  }

  try {
    // Verificar el token de confirmación
    const { data, error } = await supabase.auth.verifyOtp({
      email: email as string,
      token: token as string,
      type: 'signup'
    });

    if (error) {
      console.error("Error de confirmación:", error.message);
      return { error };
    }

    if (!data.user) {
      return { error: { message: "No se pudo confirmar el usuario" } };
    }

    // Verificar que los datos del usuario existan
    const datosUsuario = await prisma.datos_usuario.findFirst({
      where: {
        user_id: data.user.id,
      },
    });

    if (!datosUsuario) {
      return { error: { message: "Datos del usuario no encontrados" } };
    }

    // El usuario ya está logueado después de la confirmación
    const successMessage = "Email confirmado exitosamente";
    
    // Redirigir según el rol
    switch (datosUsuario.rol) {
      case "admin":
        return { success: successMessage, redirect: `/admin/${data.user.id}` };
      case "client":
        return { success: successMessage, redirect: `/` };
      default:
        return { success: successMessage, redirect: `/` };
    }

  } catch (error) {
    console.error("Error en la confirmación:", error);
    return { error: { message: "Error al confirmar el email" } };
  }
}
