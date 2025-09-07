"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import { register } from "@/app/auth/sign-in/actions";

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    nombre: "",
    apellido: "",
    celular: "",
  });
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    console.log("Formulario de registro enviado", formData);
    
    if (loading) return; // Prevenir múltiples envíos
    
    // Validar que las contraseñas coincidan
    if (formData.password !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }
    
    setLoading(true);
    
    try {
      const submitData = new FormData();
      submitData.append("email", formData.email);
      submitData.append("password", formData.password);
      submitData.append("nombre", formData.nombre);
      submitData.append("apellido", formData.apellido);
      submitData.append("celular", formData.celular);

      console.log("Enviando datos a register...");
      const result = await register(submitData);
      console.log("Resultado del registro:", result);
      
      if (result.error) {
        console.error("Error en registro:", result.error);
        toast.error(result.error.message || "Error al crear la cuenta");
        return;
      }
      
      if (result.success) {
        console.log("Registro exitoso, redirigiendo a:", result.redirect);
        toast.success(result.success);
        if (result.redirect) {
          router.push(result.redirect);
        }
      }
    } catch (error) {
      console.error("Error en el formulario:", error);
      toast.error("Error inesperado. Por favor, intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Crear cuenta</CardTitle>
          <CardDescription>
            Regístrate para comenzar a usar nuestros servicios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              {/* Información personal */}
              <div className="grid gap-3">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  required
                  value={formData.nombre}
                  onChange={(e) => handleInputChange("nombre", e.target.value)}
                  disabled={loading}
                />
              </div>
              
              <div className="grid gap-3">
                <Label htmlFor="apellido">Apellido</Label>
                <Input
                  id="apellido"
                  name="apellido"
                  type="text"
                  placeholder="Tu apellido"
                  required
                  value={formData.apellido}
                  onChange={(e) => handleInputChange("apellido", e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="celular">Celular</Label>
                <Input
                  id="celular"
                  name="celular"
                  type="tel"
                  placeholder="Tu número de celular"
                  required
                  value={formData.celular}
                  onChange={(e) => handleInputChange("celular", e.target.value)}
                  disabled={loading}
                />
              </div>

              {/* Información de cuenta */}
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  placeholder="********"
                  disabled={loading}
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  placeholder="********"
                  disabled={loading}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creando cuenta..." : "Crear cuenta"}
              </Button>
              
              <div className="text-center text-sm">
                ¿Ya tienes una cuenta?{" "}
                <a href="/auth/login" className="underline underline-offset-4">
                  Iniciar sesión
                </a>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        Al continuar, aceptas nuestros <a href="#">Términos de servicio</a> y{" "}
        <a href="#">Política de privacidad</a>.
      </div>
    </div>
  );
}
