"use client";

import { DataTable } from "@/components/ui/data-table";
import { localesColumns, LocalColumn } from "./locales-columns";
import PageHeader from "../ui/header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter, useParams } from "next/navigation";

interface LocalesClientProps {
  locales: LocalColumn[];
}

export default function LocalesClient({ locales }: LocalesClientProps) {
  const router = useRouter();
  const params = useParams();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Locales" description="Gestiona los locales de la empresa" />
        <Button
          onClick={() => router.push(`/admin/${params.userId}/locales/nuevo`)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Agregar Local
        </Button>
      </div>
      <DataTable columns={localesColumns} data={locales} />
    </div>
  );
}
