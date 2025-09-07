"use client"

import { useState } from "react";
import { Button } from "../ui/button";
import { ShoppingBag } from "lucide-react";
import { Tooltip } from "../ui/tooltip";
import { TooltipTrigger } from "../ui/tooltip";
import { TooltipContent } from "../ui/tooltip";
import CarritoDrawer from "./carrito-drawer";
import { usePedidoStore } from "@/hooks/use-pedido";

import { Local } from "@/types/user";

interface CarritoTriggerProps {
  locales: Local[];
}

export default function CarritoTrigger({ locales }: CarritoTriggerProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { items } = usePedidoStore();

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            className="rounded-full" 
            variant={items.length > 0 ? "default" : "ghost"}
            size="icon"
            onClick={handleOpenDrawer}
          >
            <ShoppingBag className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Pedidos
        </TooltipContent>
      </Tooltip>
      
      <CarritoDrawer 
        isOpen={isDrawerOpen} 
        onClose={handleCloseDrawer}
        locales={locales}
      />
    </>
  );
}
