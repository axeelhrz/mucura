import Image from "next/image"
import { RegisterForm } from "@/components/auth/register-form"

export default function SignInPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center self-center">
          <Image
            src="/logo.png"
            alt="Mucura"
            width={80}
            height={80}
            className="size-20"
          />
        </a>
        <RegisterForm />
      </div>
    </div>
  )
}