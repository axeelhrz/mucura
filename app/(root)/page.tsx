import { Loader2 } from "lucide-react";
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/impresiones");
  return (
    <div className="flex justify-center items-center h-screen">
      <Loader2 className="w-10 h-10 animate-spin" />
    </div>
  );
}
