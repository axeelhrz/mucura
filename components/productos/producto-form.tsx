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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardTitle, CardHeader, CardContent } from "../ui/card";
import { FileUpload, uploadFileOnSubmit } from "@/components/ui/file-upload";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { CategoriaColumn } from "../categorias/categorias-columns";

// Esquema de validación con Zod
const productoSchema = z.object({
  nombre: z
    .string()
    .min(1, "El nombre es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  descripcion: z
    .string()
    .min(1, "La descripción es requerida")
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(500, "La descripción no puede exceder 500 caracteres"),
  precio: z
    .number()
    .min(0, "El precio debe ser mayor o igual a 0")
    .max(999999, "El precio no puede exceder 999,999")
    .optional(),
  imagen_url: z.string().min(1, "La imagen es requerida"),
  categoriaId: z.string().min(1, "La categoría es requerida"),
});

type ProductoFormValues = z.infer<typeof productoSchema>;

interface ProductoFormProps {
  categorias: CategoriaColumn[];
  onSubmit?: (data: ProductoFormValues) => void;
  isLoading?: boolean;
  initialData?: {
    id?: string;
    nombre?: string;
    descripcion?: string;
    precio?: number;
    imagen_url?: string;
    categoria_id?: string;
  };
  isEditing?: boolean;
}

export default function ProductoForm({
  categorias,
  onSubmit,
  isLoading = false,
  initialData,
  isEditing = false,
}: ProductoFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const router = useRouter();

  const form = useForm<ProductoFormValues>({
    resolver: zodResolver(productoSchema),
    defaultValues: {
      nombre: initialData?.nombre || "",
      descripcion: initialData?.descripcion || "",
      precio: initialData?.precio || undefined,
      imagen_url: initialData?.imagen_url || "",
      categoriaId: initialData?.categoria_id || "",
    },
  });

  const handleSubmit = async (data: ProductoFormValues) => {
    setIsSubmitting(true);
    try {
      // Subir archivo si se seleccionó uno nuevo
      let imageUrl = data.imagen_url;
      if (selectedFile) {
        const uploadResult = await uploadFileOnSubmit(selectedFile, 'producto');
        imageUrl = uploadResult.url;
      }

      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Lógica por defecto para crear/editar producto
        const request = {
          nombre: data.nombre,
          descripcion: data.descripcion,
          precio: data.precio || 0,
          imagen_url: imageUrl,
          categoriaId: data.categoriaId,
        };

        if (isEditing && initialData?.id) {
          await axios.patch(`/api/productos/${initialData.id}`, request);
          toast.success("Producto actualizado exitosamente");
        } else {
          await axios.post("/api/productos", request);
          toast.success("Producto creado exitosamente");
        }

        router.refresh();
        if (!isEditing) {
          router.push("/admin/[userId]/productos");
        }
      }

      if (!isEditing) {
        form.reset();
        setSelectedFile(null);
      }
    } catch (error) {
      console.error("Error al guardar producto:", error);
      toast.error("Error al guardar producto");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleFileRemove = () => {
    setSelectedFile(null);
    form.setValue("imagen_url", "");
  };

  return (
    <Card className="w-full mx-auto">
      <CardHeader>
        <CardTitle>
          {isEditing ? "Editar Producto" : "Agregar Nuevo Producto"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            {/* Nombre del producto */}
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Producto</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ingresa el nombre del producto"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Descripción */}
            <FormField
              control={form.control}
              name="descripcion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe el producto..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Precio */}
            <FormField
              control={form.control}
              name="precio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Precio</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="0.00"
                      value={field.value || ""}
                      onChange={(e) => {
                        // Solo permitir números y punto decimal
                        const value = e.target.value.replace(/[^0-9.]/g, '');
                        // Evitar múltiples puntos decimales
                        const parts = value.split('.');
                        if (parts.length > 2) {
                          const filteredValue = parts[0] + '.' + parts.slice(1).join('');
                          field.onChange(parseFloat(filteredValue) || undefined);
                        } else {
                          field.onChange(parseFloat(value) || undefined);
                        }
                      }}
                      onBlur={(e) => {
                        // Solo formatear si hay un valor válido
                        const value = parseFloat(e.target.value);
                        if (!isNaN(value) && value > 0) {
                          field.onChange(value);
                          e.target.value = value.toFixed(2);
                        } else {
                          field.onChange(undefined);
                          e.target.value = "";
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Categoría */}
            <FormField
              control={form.control}
              name="categoriaId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Categoría</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona una categoría" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categorias.map((categoria) => (
                        <SelectItem key={categoria.id} value={categoria.id}>
                          <div className="flex items-center gap-2">
                            {categoria.nombre}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Imagen */}
            <FormField
              control={form.control}
              name="imagen_url"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <FileUpload
                      type="producto"
                      onFileSelect={handleFileSelect}
                      onRemove={handleFileRemove}
                      selectedFile={selectedFile}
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
                  ? "Actualizar Producto"
                  : "Agregar Producto"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
