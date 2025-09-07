'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";

const formSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  apellido: z.string().min(1, "El apellido es requerido"),
});

type FormData = z.infer<typeof formSchema>;

interface MiCuentaFormProps {
  initialData?: {
    nombre: string | null;
    apellido: string | null;
    avatar_url: string | null;
  } | null;
}

export default function MiCuentaForm({ initialData }: MiCuentaFormProps) {
  const router = useRouter();
  const params = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.avatar_url || null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [currentAvatar, setCurrentAvatar] = useState<string | null>(initialData?.avatar_url || null);
  const hasExistingData = !!initialData;

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nombre: initialData?.nombre || "",
      apellido: initialData?.apellido || "",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tipo y tamaño del archivo
      if (!file.type.startsWith('image/')) {
        toast.error("El archivo debe ser una imagen");
        return;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB
        toast.error("La imagen no debe superar los 5MB");
        return;
      }

      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);

      // Primero subimos la imagen si hay una seleccionada
      let avatarUrl = currentAvatar;
      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("bucket", "avatar");
        // Enviamos la URL de la imagen anterior si existe
        if (currentAvatar) {
          formData.append("oldAvatarUrl", currentAvatar);
        }
        const uploadResponse = await axios.post("/api/upload", formData);
        console.log("Respuesta de subida:", uploadResponse.data);
        avatarUrl = uploadResponse.data.url;
        console.log("URL del avatar:", avatarUrl);
      }

      // Usamos la ruta de mi-cuenta
      const endpoint = `/api/mi-cuenta/${params.userId}`;
      const method = hasExistingData ? 'patch' : 'post';

      // Creamos o actualizamos los datos del usuario
      const response = await axios({
        method,
        url: endpoint,
        data: {
          ...data,
          avatar_url: avatarUrl,
        }
      });

      console.log("Respuesta de actualización:", response.data);

      if (response.data.success) {
        toast.success(hasExistingData 
          ? "Datos actualizados correctamente" 
          : "Datos guardados correctamente"
        );
        // Actualizamos el estado local
        setCurrentAvatar(avatarUrl);
        setImagePreview(avatarUrl);
        router.refresh();
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Error completo:", error.response?.data);
        toast.error(error.response?.data?.error || "Error al guardar los datos");
      } else {
        toast.error("Error inesperado al guardar los datos");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Agregar log para ver los datos iniciales
  console.log("Datos iniciales:", {
    initialData,
    imagePreview,
    currentAvatar
  });

  return (
    <Card className="w-full">
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="flex flex-col items-center gap-4 mb-8">
              <div className="relative">
                <Avatar className="w-32 h-32">
                  <AvatarImage 
                    src={imagePreview || "/placeholder-avatar.png"} 
                    alt={`${form.getValues("nombre") || ""} ${form.getValues("apellido") || ""}`}
                    className="object-cover w-full h-full"
                  />
                  <AvatarFallback className="text-2xl">
                    {form.getValues("nombre")?.[0] || "U"}
                    {form.getValues("apellido")?.[0] || ""}
                  </AvatarFallback>
                </Avatar>
                <label
                  htmlFor="image-upload"
                  className="absolute bottom-0 right-0 p-2 bg-primary text-primary-foreground rounded-full cursor-pointer hover:bg-primary/90"
                >
                  <Camera className="w-4 h-4" />
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                    disabled={isLoading}
                  />
                </label>
              </div>
              <p className="text-sm text-muted-foreground">
                Haz clic en el ícono de la cámara para cambiar tu foto de perfil
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Tu nombre"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="apellido"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apellido</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Tu apellido"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading 
                ? (hasExistingData ? "Actualizando..." : "Guardando...") 
                : (hasExistingData ? "Actualizar datos" : "Guardar datos")
              }
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

