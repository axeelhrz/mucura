import LocalForm from "@/components/locales/locales-forms";

export default async function NuevoLocalPage() {
  // No necesitamos verificar auth aquí porque el layout padre ya lo hace
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nuevo Local</h1>
          <p className="text-muted-foreground">
            Agrega un nuevo local a la empresa
          </p>
        </div>
      </div>
      <LocalForm />
    </div>
  );
}
