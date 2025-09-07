import { Button } from "@/components/ui/button";
import { Trash, Loader2, Pencil } from "lucide-react";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useAlertModal } from "@/hooks/use-alert-modal";
import { toast } from "sonner";

interface TipoImpresionActionsProps {
  id: string;
}

export default function TipoImpresionActions({ id }: TipoImpresionActionsProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { onOpen, setOnConfirm } = useAlertModal();
  const params = useParams();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await axios.delete(`/api/impresiones/tipo/${id}`);
      toast.success("Tipo de impresión eliminado exitosamente");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el tipo de impresión");
    } finally {
      setIsLoading(false);
    }
  };

  const handelClick = () => {
    onOpen(
      "¿Estás seguro de querer eliminar este tipo de impresión?",
      " Esta acción no se podrá deshacer."
    );
    setOnConfirm(handleDelete);
  };

  const handleEdit = () => {
    router.push(`/admin/${params.userId}/impresiones/tipo-impresion/${id}`);
  };

  return (
    <div className="flex justify-end">
      <Button variant="ghost" size="icon" onClick={handleEdit}>
        <Pencil className="w-4 h-4" />
      </Button>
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
