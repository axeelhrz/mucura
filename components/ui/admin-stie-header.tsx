"use client";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname, useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
export default function SiteHeader() {
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();

  const routes = [
    {
      Label: "Dashboard",
      href: `/admin/${params.userId}`,
      active: pathname === `/admin/${params.userId}`,
    },
    {
      Label: "Productos",
      href: `/admin/${params.userId}/productos`,
      active: pathname === `/admin/${params.userId}/productos`,
    },
    {
      Label: "Pedidos",
      href: `/admin/${params.userId}/pedidos`,
      active: pathname === `/admin/${params.userId}/pedidos`,
    },
    {
      Label: "Configuración",
      href: `/admin/${params.userId}/settings`,
      active: pathname === `/admin/${params.userId}/settings`,
    },
    {
      Label: "Categorías",
      href: `/admin/${params.userId}/categorias`,
      active: pathname === `/admin/${params.userId}/categorias`,
    },
    {
      Label: "Estados",
      href: `/admin/${params.userId}/estados`,
      active: pathname === `/admin/${params.userId}/estados`,
    },
    {
      Label: "Configuración",
      href: `/admin/${params.userId}/configuracion`,
      active: pathname === `/admin/${params.userId}/configuracion`,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear">
      <div className="flex w-full items-center justify-between px-4">
        <div className="flex w-full items-center gap-1">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          <h1
            onClick={() => {
              const activeRoute = routes.find((route) => route.active);
              if (activeRoute?.href) {
                router.push(activeRoute.href);
              } else {
                router.back();
              }
            }}
            className="text-base font-semibold hover:cursor-pointer"
          >
            {routes.find((route) => route.active)?.Label || (
              <div className="flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                <span>Volver</span>
              </div>
            )}
          </h1>
        </div>
      </div>
    </header>
  );
}
