import Link from "next/link";

export function AuthButtons() {
  return (
    <>
      <Link
        href="/auth/login"
        className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary"
      >
        Ingresar
      </Link>
      <Link
        href="/auth/sign-in"
        className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary/80"
      >
        Crear cuenta
      </Link>
    </>
  );
}
