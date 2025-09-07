"use server";

import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";

export async function register(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email");
  const password = formData.get("password");
  const nombre = formData.get("nombre");
  const apellido = formData.get("apellido");
  const celular = formData.get("celular");

  if (!email || !password || !nombre || !apellido || !celular) {
    return { error: { message: "Todos los campos son requeridos" } };
  }

  const data = {
    email: email as string,
    password: password as string,
  };

  // Crear usuario en Supabase Auth
  const { data: authData, error } = await supabase.auth.signUp(data);

  if (error) {
    console.error("Error de registro:", error.message);
    return { error };
  }

  if (!authData.user) {
    return { error: { message: "No se pudo crear el usuario" } };
  }

  try {
    // Crear registro en la tabla datos_usuario
    const datosUsuario = await prisma.datos_usuario.create({
      data: {
        user_id: authData.user.id,
        nombre: nombre as string,
        apellido: apellido as string,
        celular: celular as string,
        mail: email as string,
        rol: "client", // Por defecto todos los usuarios nuevos son clientes
      },
    });

    console.log("Usuario creado exitosamente:", datosUsuario);

    // Si el usuario ya está confirmado (email confirmations deshabilitado)
    if (authData.session) {
      // El usuario ya está logueado automáticamente
      const successMessage = "Cuenta creada exitosamente";
      
      // Redirigimos según el rol
      switch (datosUsuario.rol) {
        case "admin":
          return { success: successMessage, redirect: `/admin/${authData.user.id}` };
        case "client":
          return { success: successMessage, redirect: `/` };
        default:
          return { success: successMessage, redirect: `/` };
      }
    } else {
      // Si necesita confirmación de email
      return { 
        success: "Usuario creado exitosamente. Revisa tu email para confirmar tu cuenta.",
        redirect: `/auth/confirm?email=${encodeURIComponent(email as string)}`
      };
    }

  } catch (dbError) {
    console.error("Error al crear datos del usuario:", dbError);
    
    // Si hay error en la base de datos, intentar eliminar el usuario de auth
    try {
      await supabase.auth.admin.deleteUser(authData.user.id);
    } catch (deleteError) {
      console.error("Error al eliminar usuario de auth:", deleteError);
    }
    
    return { error: { message: "Error al crear los datos del usuario" } };
  }
}
