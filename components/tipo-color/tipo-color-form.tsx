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
const tipoColorSchema = z.object({
  color: z
    .string()
    .min(1, "El nombre del color es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres"),
  precio: z
    .number()
    .min(0, "El precio debe ser mayor o igual a 0")
    .positive("El precio debe ser un número positivo"),
});

type TipoColorFormValues = z.infer<typeof tipoColorSchema>;

interface TipoColorFormProps {
  isLoading?: boolean;
  tipoColor?: {
    id: string;
    color: string;
    precio: number;
  };
}

export default function TipoColorForm({
  isLoading = false,
  tipoColor,
}: TipoColorFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const params = useParams();
  const form = useForm<TipoColorFormValues>({
    resolver: zodResolver(tipoColorSchema),
    defaultValues: {
      color: tipoColor?.color || "",
      precio: tipoColor?.precio || 0,
    },
  });

  const handleSubmit = async (data: TipoColorFormValues) => {
    try {
      setIsSubmitting(true);

      const request = {
        color: data.color,
        precio: data.precio,
      };

      if (tipoColor?.id) {
        await axios.patch(`/api/impresiones/color/${tipoColor.id}`, request);
        toast.success("Tipo de color actualizado exitosamente");
        router.push(`/admin/${params.userId}/impresiones/tipo-color`);
      } else {
        await axios.post("/api/impresiones/color", request);
        toast.success("Tipo de color creado exitosamente");
      }
      router.refresh();

      if (!tipoColor?.id) {
        form.reset();
      }
    } catch (error) {
      console.error("Error al crear tipo de color:", error);
      toast.error("Error al crear tipo de color");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {tipoColor?.id ? "Editar Tipo de Color" : "Agregar Tipo de Color"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Color</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Blanco y Negro, Color, Sepia..."
                      {...field}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="precio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Precio</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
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
                : tipoColor?.id
                ? "Actualizar Tipo de Color"
                : "Agregar Tipo de Color"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
