"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { ImageIcon, Upload } from "lucide-react";

// Esquema de validación con Zod
const novedadSchema = z.object({
  titulo: z
    .string()
    .min(1, "El título es requerido")
    .min(2, "El título debe tener al menos 2 caracteres")
    .max(100, "El título no puede exceder 100 caracteres"),
  subtitulo: z
    .string()
    .min(1, "El subtítulo es requerido")
    .min(2, "El subtítulo debe tener al menos 2 caracteres")
    .max(150, "El subtítulo no puede exceder 150 caracteres"),
  descripcion: z
    .string()
    .min(1, "La descripción es requerida")
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(300, "La descripción no puede exceder 300 caracteres"),
  imagen: z
    .string()
    .min(1, "La imagen es requerida"),
  formato: z.enum(["left", "center", "right"]),
  orden: z
    .number()
    .min(1, "El orden debe ser mayor a 0")
    .max(10, "El orden no puede exceder 10"),
});

type NovedadFormValues = z.infer<typeof novedadSchema>;

interface NovedadFormProps {
  onSubmit: (data: NovedadFormValues) => void;
  isLoading?: boolean;
  initialData?: Partial<NovedadFormValues>;
  isEditing?: boolean;
}

export default function NovedadesForm({
  onSubmit,
  isLoading = false,
  initialData,
  isEditing = false,
}: NovedadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>(initialData?.imagen || "");

  const form = useForm<NovedadFormValues>({
    resolver: zodResolver(novedadSchema),
    defaultValues: {
      titulo: initialData?.titulo || "",
      subtitulo: initialData?.subtitulo || "",
      descripcion: initialData?.descripcion || "",
      imagen: initialData?.imagen || "",
      formato: initialData?.formato || "center",
      orden: initialData?.orden || 1,
    },
  });

  const handleSubmit = async (data: NovedadFormValues) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      if (!isEditing) {
        form.reset();
        setSelectedImage("");
      }
    } catch (error) {
      console.error("Error al guardar novedad:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setSelectedImage(result);
        form.setValue("imagen", result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="w-full mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          {isEditing ? "Editar Novedad" : "Agregar Nueva Novedad"}
        </CardTitle>
        <p className="text-muted-foreground">
          Configura las novedades que aparecerán en el carrusel principal
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            {/* Campo de Imagen */}
            <div className="space-y-4">
              <Label htmlFor="imagen">Imagen del Carrusel</Label>
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="imagen"
                  className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  {selectedImage ? (
                    <div className="relative w-full h-full">
                      <img
                        src={selectedImage}
                        alt="Vista previa"
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                        <Upload className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon className="w-10 h-10 text-gray-400 mb-3" />
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Haz clic para subir</span> o arrastra y suelta
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG o GIF hasta 10MB</p>
                    </div>
                  )}
                  <input
                    id="imagen"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={isSubmitting || isLoading}
                  />
                </label>
              </div>
              <FormField
                control={form.control}
                name="imagen"
                render={({ field }) => (
                  <FormItem>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Campo de Título */}
            <FormField
              control={form.control}
              name="titulo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título Principal</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Descubre nuestra plataforma"
                      {...field}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo de Subtítulo */}
            <FormField
              control={form.control}
              name="subtitulo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subtítulo</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: La mejor manera de gestionar tus impresiones"
                      {...field}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo de Descripción */}
            <FormField
              control={form.control}
              name="descripcion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe brevemente la novedad o promoción..."
                      className="min-h-[80px]"
                      {...field}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo de Posición del Texto */}
            <FormField
              control={form.control}
              name="formato"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Posición del Texto</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isSubmitting || isLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona la posición del texto" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="left">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-blue-500 rounded-l-full"></div>
                          <span>Izquierda</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="center">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                          <span>Centro</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="right">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-purple-500 rounded-r-full"></div>
                          <span>Derecha</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo de Orden */}
            <FormField
              control={form.control}
              name="orden"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Orden de Aparición</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      max="10"
                      placeholder="1"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                      disabled={isSubmitting || isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Botón de Envío */}
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || isLoading}
            >
              {isSubmitting ? "Guardando..." : isEditing ? "Actualizar Novedad" : "Agregar Novedad"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
