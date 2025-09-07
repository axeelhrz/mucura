"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash, Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAlertModal } from "@/hooks/use-alert-modal";
import { toast } from "sonner";

interface RangoPrecio {
  id: string;
  desde: number;
  hasta: number;
  precio: number;
}

interface RangoPrecioCardProps {
  rangos: RangoPrecio[];
}

export default function RangoPrecioCard({ 
  rangos
}: RangoPrecioCardProps) {
    const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { onOpen, setOnConfirm } = useAlertModal();

  const handleDelete = async (rangoId: string) => {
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

  const handleClick = (rangoId: string) => {
    onOpen(
      "¿Estás seguro de querer eliminar este rango de precio?",
      " Esta acción no se podrá deshacer."
    );
    setOnConfirm(() => handleDelete(rangoId));
  };
  if (rangos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Rangos de Precio</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">
            No hay rangos de precio configurados
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rangos de Precio</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {rangos.map((rango) => (
            <div 
              key={rango.id} 
              className="flex items-center justify-between p-3 border rounded-lg bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Badge variant="outline">
                  {rango.desde} - {rango.hasta}
                </Badge>
                <span className="font-medium">
                  ${rango.precio.toFixed(2)}
                </span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-red-500 hover:text-red-600"
                  onClick={() => handleClick(rango.id)}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                  <Trash className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
