import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  
  const { data, error } = await supabase.auth.getUser();
  
  if (error || !data.user) {
    redirect("/auth/login");
  }
  
  // Si el usuario está confirmado, redirigir según su rol
  redirect("/");
}
