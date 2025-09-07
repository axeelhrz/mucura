import ActualizarContrasenaForm from "@/components/admin/admin-actulizar-password";
import AdminForm from "@/components/admin/admin-form";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <AdminForm initialData={null} />
      <ActualizarContrasenaForm />
    </div>
  );
}
