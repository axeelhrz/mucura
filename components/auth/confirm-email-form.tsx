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
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { confirmEmail } from "@/app/auth/confirm/actions";

export function ConfirmEmailForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    // Obtener parámetros de la URL
    const emailParam = searchParams.get("email");
    const tokenParam = searchParams.get("token");
    
    if (emailParam) setEmail(emailParam);
    if (tokenParam) setToken(tokenParam);
  }, [searchParams]);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (loading) return;
    
    if (!email || !token) {
      toast.error("Token de confirmación requerido");
      return;
    }
    
    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("token", token);

      const result = await confirmEmail(formData);
      
      if (result.error) {
        toast.error(result.error.message || "Error al confirmar el email");
        return;
      }
      
      if (result.success) {
        toast.success(result.success);
        if (result.redirect) {
          router.push(result.redirect);
        }
      }
    } catch (error) {
      console.error("Error en la confirmación:", error);
      toast.error("Error inesperado. Por favor, intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Confirmar email</CardTitle>
          <CardDescription>
            Ingresa el código de confirmación que enviamos a tu email
            {email && (
              <span className="block mt-2 text-sm text-muted-foreground">
                Enviado a: {email}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="token">Código de confirmación</Label>
                <Input
                  id="token"
                  name="token"
                  type="text"
                  placeholder="Ingresa el código"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  disabled={loading}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Confirmando..." : "Confirmar email"}
              </Button>
              
              <div className="text-center text-sm">
                ¿No recibiste el email?{" "}
                <a href="/auth/sign-in" className="underline underline-offset-4">
                  Volver al registro
                </a>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground text-center text-xs text-balance">
        Si tienes problemas con la confirmación, contacta a soporte.
      </div>
    </div>
  );
}
