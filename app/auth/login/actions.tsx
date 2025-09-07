"use server";

import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return { error: { message: "Email y contraseña son requeridos" } };
  }

  const data = {
    email: email as string,
    password: password as string,
  };

  const { data: authData, error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    console.error("Error de autenticación:", error.message);
    return { error };
  }

  if (!authData.user) {
    return { error: { message: "No se pudo iniciar sesión" } };
  }

  // Verificamos el rol del usuario y redirigimos
  const datos_usuario = await prisma.datos_usuario.findFirst({
    where: {
      user_id: authData.user.id,
    },
  });

  if (!datos_usuario) {
    return { error: { message: "Usuario no encontrado en la base de datos" } };
  }

  // Redirigimos según el rol
  switch (datos_usuario.rol) {
    case "admin":
      redirect(`/admin/${authData.user.id}`);
    case "client":
      redirect(`/`);
    default:
      return { error: { message: "Rol no válido" } };
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error } = await supabase.auth.signUp(data);

  if (error) {
    throw new Error(error.message);
  }

  return { success: true };
}
