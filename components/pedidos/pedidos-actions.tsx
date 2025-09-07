import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowBigLeftDash,
  ArrowBigRightDash,
  CircleCheck,
  CircleX,
  Ellipsis,
  Eye,
  Pencil,
  Trash,
} from "lucide-react";

interface PedidosActionsProps {
  id: string;
}

export default function PedidosActions({}: PedidosActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Ellipsis className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel className="text-sm font-semibold">
          Acciones
        </DropdownMenuLabel>
        <DropdownMenuItem>
          <Eye className="w-4 h-4" />
          Ver Pedido
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ArrowBigLeftDash className="w-4 h-4" />
          Estado anterior
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ArrowBigRightDash className="w-4 h-4" />
          Estado siguiente
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CircleCheck className="w-4 h-4 text-green-500" />
          Finalizar Pedido
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CircleX className="w-4 h-4 text-red-500" />
          Cancelar Pedido
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Pencil className="w-4 h-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Trash className="w-4 h-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
