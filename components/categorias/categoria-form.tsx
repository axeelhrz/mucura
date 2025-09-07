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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

// Esquema de validación con Zod
const categoriaSchema = z.object({
  nombre: z
    .string()
    .min(1, "El nombre es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres"),
  color: z.string().optional(),
});

// Opciones de colores primarios de Tailwind
const coloresPrimarios = [
  { nombre: "Rojo", valor: "red", hex: "#ef4444" },
  { nombre: "Azul", valor: "blue", hex: "#3b82f6" },
  { nombre: "Verde", valor: "green", hex: "#22c55e" },
  { nombre: "Amarillo", valor: "yellow", hex: "#eab308" },
  { nombre: "Púrpura", valor: "purple", hex: "#a855f7" },
  { nombre: "Naranja", valor: "orange", hex: "#f97316" },
  { nombre: "Rosa", valor: "pink", hex: "#ec4899" },
  { nombre: "Gris", valor: "gray", hex: "#6b7280" },
  { nombre: "Negro", valor: "black", hex: "#000000" },
  { nombre: "Blanco", valor: "white", hex: "#ffffff" },
];

type CategoriaFormValues = z.infer<typeof categoriaSchema>;

interface CategoriaFormProps {
  onSubmit: (data: CategoriaFormValues) => void;
  isLoading?: boolean;
}

export default function CategoriaForm({
  onSubmit,
  isLoading = false,
}: CategoriaFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const form = useForm<CategoriaFormValues>({
    resolver: zodResolver(categoriaSchema),
    defaultValues: {
      nombre: "",
      color: "",
    },
  });

  const handleSubmit = async (data: CategoriaFormValues) => {
    try {
      setIsSubmitting(true);

      const request = {
        nombre: data.nombre,
        color: data.color,
      };

      const response = await axios.post("/api/categoria", request);
      toast.success("Categoría creada exitosamente");
      form.reset();
      router.refresh();
    } catch (error) {
      console.error("Error al crear categoría:", error);
      toast.error("Error al crear categoría");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Agregar Categoría</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la Categoría</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Impresiones, Banners, Tarjetas..."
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
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Color de la Categoría</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isSubmitting || isLoading}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona un color (opcional)" />
                      </SelectTrigger>
                      <SelectContent>
                        {coloresPrimarios.map((color) => (
                          <SelectItem key={color.valor} value={color.valor}>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-4 h-4 rounded-full border border-gray-300"
                                style={{ backgroundColor: color.hex }}
                              />
                              {color.nombre}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
              {isSubmitting ? "Agregando..." : "Agregar Categoría"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
