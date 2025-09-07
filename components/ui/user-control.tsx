"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "./avatar";
import { LogOut, Package, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";
import { UserData } from "@/types/user";

interface UserControlProps {
  userId: string;
  userData?: UserData;
}

export function UserControl({ userId, userData: serverUserData }: UserControlProps) {
  const router = useRouter();
  const supabase = createClient();

  // Usar directamente los datos del servidor si están disponibles
  const userData = serverUserData || {
    id: userId,
    nombre: "Usuario",
    apellido: "Mucura",
    mail: "usuario@email.com",
    rol: "client"
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        toast.error("Error al cerrar sesión");
        return;
      }
      toast.success("Sesión cerrada exitosamente");
      // Forzar recarga completa para limpiar el estado del servidor
      window.location.href = "/";
    } catch (error) {
      console.error("Error en logout:", error);
      toast.error("Error al cerrar sesión");
    }
  };

  const initials = `${userData.nombre.charAt(0)}${userData.apellido.charAt(0)}`.toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full hover:cursor-pointer">
        <Avatar>
          <AvatarImage src="" />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>
          <span className="text-sm font-medium flex flex-col gap-1">
            <span className="font-bold">{userData.nombre} {userData.apellido}</span>
            <span className="text-xs text-gray-500">{userData.mail}</span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/mi-perfil")}>
          <User className="w-4 h-4" />
          Mi Perfil
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push("/mis-pedidos")}>
          <Package className="w-4 h-4" />
          Mis Pedidos
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="w-4 h-4" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
