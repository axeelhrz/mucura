'use client'
import { cn } from "@/lib/utils";
import Image from "next/image";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { motion, AnimatePresence } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";

const landingImages = [
  {
    id: 1,
    title: "Imagen 1",
    image: "/img/print1.jpg",
    titulo: "Descubre nuestra plataforma",
    subtitulo: "La mejor manera de gestionar tus impresiones",
    texto_uno: "Descubre nuestra plataforma",
    texto_dos: "La mejor manera de gestionar tus impresiones",
    description: "La mejor manera de gestionar tus impresiones",
    formato:"center"
  },
  {
    id: 2,
    title: "Imagen 2",
    image: "/img/print2.jpg",
    titulo: "Seguimiento en tiempo real",
    subtitulo: "Mantén el control de tus Pedidos",
    texto_uno: "Seguimiento en tiempo real",
    texto_dos: "Mantén el control de tus Pedidos",
    description: "Mantén el control de tus Pedidos",
    formato:"left"
  },
  {
    id: 3,
    title: "Imagen 3",
    image: "/img/printe3.jpg",
    titulo: "Servicio premium",
    subtitulo: "La excelencia en cada impresión",
    texto_uno: "Servicio premium",
    texto_dos: "La excelencia en cada impresión",
    description: "La excelencia en cada impresión",
    formato:"right"
  },
];

function SlideContent({ item, isActive }: { item: typeof landingImages[0], isActive: boolean }) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div 
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute inset-0 bg-black/50 text-white p-8",
            item.formato === "center" && "flex flex-col items-center justify-center",
            item.formato === "left" && "flex flex-col items-start justify-center pl-16",
            item.formato === "right" && "flex flex-col items-end justify-center pr-16"
          )}
        >
          <motion.h2 
            initial={{ 
              opacity: 0,
              y: item.formato === "center" ? 50 : 0,
              x: item.formato === "left" ? -50 : item.formato === "right" ? 50 : 0
            }}
            animate={{ 
              opacity: 1,
              y: 0,
              x: 0
            }}
            exit={{ 
              opacity: 0,
              y: item.formato === "center" ? -50 : 0,
              x: item.formato === "left" ? -50 : item.formato === "right" ? 50 : 0
            }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl font-bold mb-4"
          >
            {item.titulo}
          </motion.h2>
          <motion.p 
            initial={{ 
              opacity: 0,
              y: item.formato === "center" ? 50 : 0,
              x: item.formato === "left" ? -50 : item.formato === "right" ? 50 : 0
            }}
            animate={{ 
              opacity: 1,
              y: 0,
              x: 0
            }}
            exit={{ 
              opacity: 0,
              y: item.formato === "center" ? -50 : 0,
              x: item.formato === "left" ? -50 : item.formato === "right" ? 50 : 0
            }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl"
          >
            {item.subtitulo}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function CarouselNovedades({className}:{className?:string}) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const plugin = React.useRef(
    Autoplay({
      delay: 4000,
      stopOnFocusIn: false,
      stopOnInteraction: false,
      active: true,
    })
  );

  React.useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      className={cn(`w-full overflow-hidden mt-14 sm:mt-16`,className)}
    >
      <CarouselContent>
        {landingImages.map((item, index) => (
          <CarouselItem key={index}>
            <div className="bg-black w-full h-[480px] relative">
              <Image
                alt={item.title}
                src={item.image}
                fill
                className="object-cover"
              />
              <SlideContent item={item} isActive={current === index} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
