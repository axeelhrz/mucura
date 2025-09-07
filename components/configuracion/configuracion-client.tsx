"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NovedadesForm from "./novedados-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageIcon, Settings, FileText } from "lucide-react";
import PageHeader from "@/components/ui/header";

export default function ConfiguracionClient() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Configuración"
        description="Gestiona la configuración general de tu plataforma"
      />

      <Tabs defaultValue="novedades" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="novedades" className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4" />
            Novedades
          </TabsTrigger>
          <TabsTrigger value="formulario" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Agregar Novedad
          </TabsTrigger>
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            General
          </TabsTrigger>
        </TabsList>

        <TabsContent value="novedades" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Novedades</CardTitle>
              <CardDescription>
                Administra las novedades que aparecen en el carrusel principal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Aquí irá la lista de novedades existentes</p>
                <p className="text-sm">Próximamente: tabla con acciones de editar/eliminar</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="formulario" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Agregar/Editar Novedad</CardTitle>
              <CardDescription>
                Crea nuevas novedades o modifica las existentes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NovedadesForm onSubmit={() => {}} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configuración General</CardTitle>
              <CardDescription>
                Configuraciones básicas de la plataforma
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Aquí irán las configuraciones generales</p>
                <p className="text-sm">Próximamente: configuraciones del sistema</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}