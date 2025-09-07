import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import LocalForm from "@/components/locales/locales-forms";
import { notFound } from "next/navigation";

interface EditarLocalPageProps {
  params: {
    userId: string;
    localId: string;
  };
}

export default async function EditarLocalPage({ params }: EditarLocalPageProps) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const datos_usuario = await prisma.datos_usuario.findFirst({
    where: {
      user_id: user.id,
    },
  });

  if (!datos_usuario) {
    redirect("/auth/login");
  }

  if (datos_usuario.rol !== "admin") {
    redirect("/");
  }

  const local = await prisma.local.findUnique({
    where: {
      id: params.localId,
    },
  });

  if (!local) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Editar Local</h1>
          <p className="text-muted-foreground">
            Modifica la información del local
          </p>
        </div>
      </div>
      <LocalForm 
        initialData={{
          id: local.id,
          nombre: local.nombre || "",
          telefono: local.telefono || "",
          direccion: local.direccion || "",
        }}
        isEditing={true}
      />
    </div>
  );
}
