import MiCuentaForm from "@/components/admin/admin-form";
import ActualizarContrasenaForm from "@/components/admin/admin-actulizar-password";

export default function MiCuentaPage() {
    return (
        <div className="flex flex-col pt-20 px-4">
            <MiCuentaForm initialData={null} />
            <ActualizarContrasenaForm />
        </div>
    )
}