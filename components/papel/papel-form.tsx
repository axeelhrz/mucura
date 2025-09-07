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
const papelSchema = z.object({
  papel: z
    .string()
    .min(1, "El nombre del papel es requerido")
    .min(2, "El nombre debe tener al menos 2 caracteres"),
});

type PapelFormValues = z.infer<typeof papelSchema>;

interface PapelFormProps {
  isLoading?: boolean;
  papel?: {
    id: string;
    papel: string;
  };
}

export default function PapelForm({
  isLoading = false,
  papel,
}: PapelFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const params = useParams();
  const form = useForm<PapelFormValues>({
    resolver: zodResolver(papelSchema),
    defaultValues: {
      papel: papel?.papel || "",
    },
  });

  const handleSubmit = async (data: PapelFormValues) => {
    try {
      setIsSubmitting(true);

      const request = {
        papel: data.papel,
      };

      if (papel?.id) {
        await axios.patch(`/api/impresiones/papel/${papel.id}`, request);
        toast.success("Papel actualizado exitosamente");
        router.push(`/admin/${params.userId}/impresiones/tipo-papel`);
      } else {
        await axios.post("/api/impresiones/papel", request);
        toast.success("Papel creado exitosamente");
      }
      router.refresh();

      if (!papel?.id) {
        form.reset();
      }
    } catch (error) {
      console.error("Error al crear papel:", error);
      toast.error("Error al crear papel");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          {papel?.id ? "Editar Papel" : "Agregar Papel"}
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
              name="papel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre del Papel</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Bond, Fotográfico, Glossy..."
                      {...field}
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
                : papel?.id
                ? "Actualizar Papel"
                : "Agregar Papel"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
