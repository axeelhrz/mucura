import { AppSidebar } from "@/components/sidebar/app-sidebar";
import AdminSiteHeader from "@/components/ui/admin-stie-header";
import { SidebarProvider } from "@/components/ui/sidebar";
import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getSession();

  // Solo consultar Prisma si hay sesión
  if (!data.session?.user) {
    redirect("/auth/login");
  }

  const datos_usuario = await prisma.datos_usuario.findFirst({
    where: {
      user_id: data.session.user.id,
    },
  });

  if (!datos_usuario || datos_usuario.rol !== "admin") {
    redirect("/");
  }

  const userData = {
    name: datos_usuario?.nombre + " " + datos_usuario?.apellido || "",
    email: datos_usuario?.mail || "",
    avatar: datos_usuario?.avatar_url || "",
  };

  return (
    <SidebarProvider>
      <AppSidebar userData={userData} />
      <div className="flex flex-col w-full">
        <AdminSiteHeader />
        {children}
      </div>
    </SidebarProvider>
  );
}
