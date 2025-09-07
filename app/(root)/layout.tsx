import SiteHeader from "@/components/ui/site-header";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";
import { UserData } from "@/types/user";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const supabase = await createClient();
  const { data } = await supabase.auth.getSession();

  let datos_usuario = null;
  let locales: any[] = [];

  try {
    // Intentar obtener datos del usuario si está autenticado
    if (data.session?.user?.id) {
      datos_usuario = await prisma.datos_usuario.findFirst({
        where: {
          user_id: data.session.user.id,
        },
      });
    }

    // Obtener locales desde la base de datos
    locales = await prisma.local.findMany();
  } catch (error) {
    console.error("Error al cargar datos del layout:", error);
    // Continuar sin datos de usuario/locales si hay error de BD
  }

  // Mapear los datos de Prisma al tipo UserData
  const userData: UserData | undefined = datos_usuario ? {
    id: datos_usuario.user_id,
    nombre: datos_usuario.nombre || "Usuario",
    apellido: datos_usuario.apellido || "Mucura",
    mail: datos_usuario.mail || data.session?.user?.email || "usuario@email.com",
    rol: datos_usuario.rol || "client",
    avatar: datos_usuario.avatar_url || undefined,
  } : undefined;

  return (
    <>
      <SiteHeader userData={userData} locales={locales} />
      <main className="pt-14 sm:pt-16">
        {children}
      </main>
    </>
  );
}