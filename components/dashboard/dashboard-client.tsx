"use client";

import { UserIcon } from "lucide-react";
import { DashboardCard } from "./dashboard-card";

export default function DashboardClient() {
  const cards = [
    {
      title: "Productos",
      description: "Productos",
      link: "/admin/1/productos",
      icon: UserIcon,
    },
    {
      title: "Pedidos",
      description: "Pedidos",
      link: "/admin/1/pedidos",
      icon: UserIcon,
    },
    {
      title: "Configuración",
      description: "Configuración",
      link: "/admin/1/configuracion",
      icon: UserIcon,
    },
    {
      title: "Usuarios",
      description: "Usuarios",
      link: "/admin/1/usuarios",
      icon: UserIcon,
    },
    {
      title: "Ventas",
      description: "Ventas",
      link: "/admin/1/ventas",
      icon: UserIcon,
    },
    {
      title: "Reportes",
      description: "Reportes",
      link: "/admin/1/reportes",
      icon: UserIcon,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => (
        <DashboardCard
          key={card.title}
          title={card.title}
          description={card.description}
          url={card.link}
          icon={card.icon}
          subtitle="Productos"
          footer="Productos"
        />
      ))}
    </div>
  );
}
