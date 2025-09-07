"use client";

import * as React from "react";
import {
  Box,
  CalendarCheck,
  MapPin,
  PlusCircle,
  Printer,
  Settings2,
  UserPlus2Icon,
} from "lucide-react";
import Image from "next/image";

import { NavMain } from "@/components/sidebar/nav-main";
import { NavUser } from "@/components/sidebar/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useParams } from "next/navigation";

interface UserData {
  name: string;
  email: string;
  avatar: string;
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  userData: UserData;
}

export function AppSidebar({ userData, ...props }: AppSidebarProps) {
  const params = useParams();

  const data = {
    user: userData,
    navMain: [
      {
        title: "Productos",
        url: "#",
        icon: Box,
        isActive: false,
        items: [
          {
            title: "Ver Productos",
            url: `/admin/${params.userId}/productos`,
          },
          {
            title: "Agregar Producto",
            url: `/admin/${params.userId}/productos/nuevo`,
          },
          {
            title: "Ver Categorías",
            url: `/admin/${params.userId}/categorias`,
          },
          
        ],
      },
      {
        title: "Pedidos",
        url: "#",
        icon: CalendarCheck,
        isActive: false,
        items: [
          {
            title: "Ver Pedidos",
            url: `/admin/${params.userId}/pedidos`,
          },
          {
            title: "Ver Clientes",
            url: `/`,
          },
          {
            title: "Ver Estados",
            url: `/admin/${params.userId}/estados`,
          },
        ],
      },
      {
        title: "Impresiones",
        url: "#",
        icon: Printer,
        isActive: false,
        items: [
          {
            title: "Tipo Papel",
            url: `/admin/${params.userId}/impresiones/tipo-papel`,
          },
          {
            title: "Tipo Color",
            url: `/admin/${params.userId}/impresiones/tipo-color`,
          },
          {
            title: "Tipo Impresión",
            url: `/admin/${params.userId}/impresiones/tipo-impresion`,
          },
        ],
      },
      {
        title: "Locales",
        url: `/admin/${params.userId}/locales`,
        icon: MapPin,
        isActive: false,
        items: [
          {
            title: "Ver Locales",
            url: `/admin/${params.userId}/locales`,
          },
          {
            title: "Agregar Local",
            url: `/admin/${params.userId}/locales/nuevo`,
          },
        ],
      }
    ],
    actions: [
      {
        name: "Generar Pedido",
        url: `/`,
        icon: PlusCircle,
      },
      {
        name: "Crear Usuario",
        url: `/`,
        icon: UserPlus2Icon,
      },

      {
        name: "Configuración",
        url: `/admin/${params.userId}/configuracion`,
        icon: Settings2,
      },
    ],
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-black">
            <Image src="/logo.png" alt="logo" width={32} height={32} />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">Mucura</span>
            <span className="truncate text-xs">Admin Dashboard</span>
          </div>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavActions actions={data.actions} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
