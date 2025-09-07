import { createClient } from "@/utils/supabase/server";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import LocalesClient from "@/components/locales/locales-client";
import { LocalColumn } from "@/components/locales/locales-columns";

export default async function LocalesPage() {

  const locales = await prisma.local.findMany({
    orderBy: {
      created_at: "desc",
    },
  });

  const formattedLocales: LocalColumn[] = locales.map((local) => ({
    id: local.id,
    nombre: local.nombre || "",
    telefono: local.telefono || "",
    direccion: local.direccion || "",
    created_at: local.created_at,
  }));

  return <LocalesClient locales={formattedLocales} />;
}