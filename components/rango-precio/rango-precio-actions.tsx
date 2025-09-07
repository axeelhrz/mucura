"use client";

import { Button } from "@/components/ui/button";
import { Trash, Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAlertModal } from "@/hooks/use-alert-modal";
import { toast } from "sonner";

interface RangoPrecioActionsProps {
  rangoId: string;
}

export default function RangoPrecioActions({ rangoId }: RangoPrecioActionsProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { onOpen, setOnConfirm } = useAlertModal();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await axios.delete(`/api/impresiones/rango-precio/${rangoId}`);
      toast.success("Rango de precio eliminado exitosamente");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el rango de precio");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClick = () => {
    onOpen(
      "¿Estás seguro de querer eliminar este rango de precio?",
      " Esta acción no se podrá deshacer."
    );
    setOnConfirm(handleDelete);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-red-500 hover:text-red-600"
      onClick={handleClick}
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Trash className="w-4 h-4" />
      )}
    </Button>
  );
}
