"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { useRouter } from "next/navigation";

// Esquema de validación con Zod
const localSchema = z.object({
  nombre: z
    .string()
    .min(1, "El nombre es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  telefono: z
    .string()
    .min(1, "El teléfono es requerido")
    .min(8, "El teléfono debe tener al menos 8 caracteres")
    .max(20, "El teléfono no puede exceder 20 caracteres")
    .regex(/^[0-9+\-\s()]+$/, "El teléfono solo puede contener números, +, -, espacios y paréntesis"),
  direccion: z
    .string()
    .min(1, "La dirección es requerida")
    .min(10, "La dirección debe tener al menos 10 caracteres")
    .max(200, "La dirección no puede exceder 200 caracteres"),
});

type LocalFormValues = z.infer<typeof localSchema>;

interface LocalFormProps {
  onSubmit?: (data: LocalFormValues) => void;
  isLoading?: boolean;
  initialData?: {
    id?: string;
    nombre?: string;
    telefono?: string;
    direccion?: string;
  };
  isEditing?: boolean;
}

export default function LocalForm({
  onSubmit,
  isLoading = false,
  initialData,
  isEditing = false,
}: LocalFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<LocalFormValues>({
    resolver: zodResolver(localSchema),
    defaultValues: {
      nombre: initialData?.nombre || "",
      telefono: initialData?.telefono || "",
      direccion: initialData?.direccion || "",
    },
  });

  const handleSubmit = async (data: LocalFormValues) => {
    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Lógica por defecto para crear/editar local
        const request = {
          nombre: data.nombre,
          telefono: data.telefono,
          direccion: data.direccion,
        };

        if (isEditing && initialData?.id) {
          await axios.patch(`/api/local/${initialData.id}`, request);
          toast.success("Local actualizado exitosamente");
        } else {
          await axios.post("/api/local", request);
          toast.success("Local creado exitosamente");
        }

        router.refresh();
        if (!isEditing) {
          router.push("/admin/[userId]/locales");
        }
      }

      if (!isEditing) {
        form.reset();
      }
    } catch (error) {
      console.error("Error al guardar local:", error);
      toast.error("Error al guardar local");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full mx-auto">
      <CardHeader>
        <CardTitle>
          {isEditing ? "Editar Local" : "Agregar Nuevo Local"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            {/* Nombre del local */}
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Local</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ingresa el nombre del local"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Teléfono */}
            <FormField
              control={form.control}
              name="telefono"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Teléfono</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: +57 300 123 4567"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Dirección */}
            <FormField
              control={form.control}
              name="direccion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dirección</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ingresa la dirección completa del local..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Botones */}
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting || isLoading}
                className="flex-1"
              >
                {isSubmitting
                  ? "Guardando..."
                  : isEditing
                  ? "Actualizar Local"
                  : "Agregar Local"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
