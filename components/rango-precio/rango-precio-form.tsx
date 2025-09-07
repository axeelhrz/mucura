"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardTitle, CardHeader, CardContent } from "../ui/card";
import axios from "axios";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";

// Esquema de validación con Zod
const rangoPrecioSchema = z.object({
  desde: z
    .string()
    .min(1, "El valor desde es requerido")
    .regex(/^\d+$/, "Solo se permiten números"),
  hasta: z
    .string()
    .min(1, "El valor hasta es requerido")
    .regex(/^\d+$/, "Solo se permiten números"),
  precio: z
    .string()
    .min(1, "El precio es requerido")
    .regex(/^\d+(\.\d+)?$/, "Solo se permiten números y decimales"),
});

type RangoPrecioFormValues = z.infer<typeof rangoPrecioSchema>;

interface RangoPrecioFormProps {
  isLoading?: boolean;
  impresion_papel_id?: string;
  impresion_color_id?: string;
  impresion_tipo_id?: string;
  rangoPrecio?: {
    id: string;
    desde: number;
    hasta: number;
    precio: number;
  };
}

export default function RangoPrecioForm({
  isLoading = false,
  impresion_papel_id,
  impresion_color_id,
  impresion_tipo_id,
  rangoPrecio,
}: RangoPrecioFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const form = useForm<RangoPrecioFormValues>({
    resolver: zodResolver(rangoPrecioSchema),
    defaultValues: {
      desde: rangoPrecio?.desde?.toString() || "1",
      hasta: rangoPrecio?.hasta?.toString() || "1",
      precio: rangoPrecio?.precio?.toString() || "0",
    },
  });

  const handleSubmit = async (data: RangoPrecioFormValues) => {
    try {
      setIsSubmitting(true);

      // Validar que desde sea menor que hasta
      const desdeNum = Number(data.desde);
      const hastaNum = Number(data.hasta);
      
      if (desdeNum >= hastaNum) {
        toast.error("El valor 'desde' debe ser menor que 'hasta'");
        return;
      }

      const request = {
        desde: desdeNum,
        hasta: hastaNum,
        precio: Number(data.precio),
        impresion_papel_id: impresion_papel_id || null,
        impresion_color_id: impresion_color_id || null,
        impresion_tipo_id: impresion_tipo_id || null,
      };

      if (rangoPrecio?.id) {
        await axios.patch(`/api/impresiones/rango-precio/${rangoPrecio.id}`, request);
        toast.success("Rango de precio actualizado exitosamente");
      } else {
        await axios.post("/api/impresiones/rango-precio", request);
        toast.success("Rango de precio creado exitosamente");
      }
      router.refresh();

      if (!rangoPrecio?.id) {
        form.reset();
      }
    } catch (error) {
      console.error("Error al crear rango de precio:", error);
      toast.error("Error al crear rango de precio");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {rangoPrecio?.id ? "Editar Rango de Precio" : "Agregar Rango de Precio"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="desde"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desde (cantidad mínima)</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Ej: 1"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value;
                          // Solo permitir números
                          if (value === '' || /^\d+$/.test(value)) {
                            field.onChange(value);
                          }
                        }}
                        disabled={isSubmitting || isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="hasta"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hasta (cantidad máxima)</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Ej: 100"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value;
                          // Solo permitir números
                          if (value === '' || /^\d+$/.test(value)) {
                            field.onChange(value);
                          }
                        }}
                        disabled={isSubmitting || isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="precio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Precio por unidad</FormLabel>
                  <FormControl>
                                          <Input
                        type="text"
                        placeholder="Ej: 0.50"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value;
                          // Solo permitir números y decimales
                          if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                            field.onChange(value);
                          }
                        }}
                        disabled={isSubmitting || isLoading}
                      />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || isLoading}
            >
              {isSubmitting
                ? "Guardando..."
                : rangoPrecio?.id
                ? "Actualizar Rango"
                : "Agregar Rango"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
