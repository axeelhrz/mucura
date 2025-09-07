"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardTitle, CardHeader, CardContent } from "../ui/card";
import axios from "axios";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";

// Opciones de colores primarios de Tailwind (igual que en categorías)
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

// Esquema de validación con Zod
const estadoSchema = z.object({
  nombre: z
    .string()
    .min(1, "El nombre es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres"),
  color: z.string().min(1, "El color es requerido"),
  es_inicial: z.boolean().optional(),
  es_final: z.boolean().optional(),
  estado_anterior: z.string().optional(),
  estado_siguiente: z.string().optional(),
});

type EstadoFormValues = z.infer<typeof estadoSchema>;

interface EstadoFormProps {
  isLoading?: boolean;
  estadosExistentes?: Array<{
    id: string;
    nombre: string;
  }>;
  estado?: {
    id: string;
    nombre: string;
    color: string;
    es_inicial: boolean;
    es_final: boolean;
    estado_anterior: string | null;
    estado_siguiente: string | null;
  };
}

export default function EstadoForm({
  isLoading = false,
  estadosExistentes = [],
  estado,
}: EstadoFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const params = useParams();
  const form = useForm<EstadoFormValues>({
    resolver: zodResolver(estadoSchema),
    defaultValues: {
      nombre: estado?.nombre || "",
      color: estado?.color || "blue",
      es_inicial: estado?.es_inicial || false,
      es_final: estado?.es_final || false,
      estado_anterior: estado?.estado_anterior || "none",
      estado_siguiente: estado?.estado_siguiente || "none",
    },
  });

  const handleSubmit = async (data: EstadoFormValues) => {
    try {
      setIsSubmitting(true);

      const request = {
        nombre: data.nombre,
        color: data.color,
        es_inicial: data.es_inicial || false,
        es_final: data.es_final || false,
        estado_anterior: data.estado_anterior === "none" ? null : data.estado_anterior,
        estado_siguiente: data.estado_siguiente === "none" ? null : data.estado_siguiente,
      };

      if (estado?.id) {
        await axios.patch(`/api/estados/${estado.id}`, request);
        toast.success("Estado actualizado exitosamente");
        router.push(`/admin/${params.userId}/estados`);
      } else {
        await axios.post("/api/estados", request);
        toast.success("Estado creado exitosamente");
      }
      router.refresh();

      if (!estado?.id) {
        form.reset();
      }
    } catch (error) {
      console.error("Error al crear estado:", error);
      toast.error("Error al crear estado");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {estado?.id ? "Editar Estado" : "Agregar Estado"}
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
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Estado</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Pendiente, En Proceso, Completado..."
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
                  <FormLabel>Color del Estado</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isSubmitting || isLoading}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona un color" />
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

            {/* Estado inicial */}
            <FormField
              control={form.control}
              name="es_inicial"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Es estado inicial</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Marca si este es el primer estado del flujo
                    </p>
                  </div>
                </FormItem>
              )}
            />

            {/* Estado final */}
            <FormField
              control={form.control}
              name="es_final"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Es estado final</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Marca si este es el último estado del flujo
                    </p>
                  </div>
                </FormItem>
              )}
            />

            {/* Estado anterior */}
            <FormField
              control={form.control}
              name="estado_anterior"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estado Anterior</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isSubmitting || isLoading}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona el estado anterior (opcional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Sin estado anterior</SelectItem>
                        {estadosExistentes.map((estado) => (
                          <SelectItem key={estado.id} value={estado.id}>
                            {estado.nombre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Estado siguiente */}
            <FormField
              control={form.control}
              name="estado_siguiente"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estado Siguiente</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isSubmitting || isLoading}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona el estado siguiente (opcional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Sin estado siguiente</SelectItem>
                        {estadosExistentes.map((estado) => (
                          <SelectItem key={estado.id} value={estado.id}>
                            {estado.nombre}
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
              {isSubmitting
                ? "Guardando..."
                : estado?.id
                ? "Actualizar Estado"
                : "Agregar Estado"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
