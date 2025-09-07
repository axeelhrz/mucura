"use client";

import { useState } from "react";
import { Edit, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAlertModal } from "@/hooks/use-alert-modal";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";

interface LocalesActionsProps {
  id: string;
}

export default function LocalesActions({ id }: LocalesActionsProps) {
  const [loading, setLoading] = useState(false);
  const { onOpen, setOnConfirm } = useAlertModal();
  const router = useRouter();

  const onDelete = async () => {
    try {
      setLoading(true);
      await axios.delete(`/api/local/${id}`);
      toast.success("Local eliminado exitosamente");
      router.refresh();
    } catch (error) {
      console.error("Error al eliminar local:", error);
      toast.error("Error al eliminar local");
    } finally {
      setLoading(false);
    }
  };

  const onConfirm = () => {
    onOpen("¿Estás seguro?", "Esta acción no se puede deshacer.");
    setOnConfirm(onDelete);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Abrir menú</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => router.push(`/admin/[userId]/locales/${id}`)}
        >
          <Edit className="mr-2 h-4 w-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onConfirm} disabled={loading}>
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
