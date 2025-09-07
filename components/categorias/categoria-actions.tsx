"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { Loader2, Trash } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAlertModal } from "@/hooks/use-alert-modal";
interface CategoriasActionsProps {
  id: string;
}

export default function CategoriasActions({ id }: CategoriasActionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { onOpen, setOnConfirm } = useAlertModal();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      const response = await axios.delete(`/api/categoria/${id}`);
      toast.success(response.data.message);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar la categoría");
    } finally {
      setIsLoading(false);
    }
  };

  const handelClick = () => {
    onOpen(
      "¿Estás seguro de querer eliminar esta categoría?",
      " Esta acción no se podrá deshacer."
    );
    setOnConfirm(handleDelete);
  }

  return (
    <div className="flex justify-end">
      <Button
        variant="ghost"
        size="icon"
        className="text-red-500 hover:text-red-600"
        onClick={handelClick}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Trash className="w-4 h-4" />
        )}
      </Button>
    </div>
  );
}
