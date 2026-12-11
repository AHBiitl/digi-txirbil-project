import Link from "next/link";
import { Button } from "./ui/button";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";

export async function AuthButton() {
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();

  const user = data?.claims;

  return user ? (
    <div className="flex items-center gap-4">
      <span className="hidden text-sm text-muted-foreground sm:inline">
        Hola, <span className="font-medium text-foreground">{user.email}</span>
      </span>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex gap-2">
      <Button asChild size="sm" variant={"outline"}>
        <Link href="/auth/login">
          <span className="sm:hidden">Entrar</span>
          <span className="hidden sm:inline">Iniciar sesión</span>
        </Link>
      </Button>
      <Button
        asChild
        size="sm"
        variant={"default"}
        className="bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
      >
        <Link href="/auth/sign-up">
          <span className="sm:hidden">Registro</span>
          <span className="hidden sm:inline">Crear cuenta</span>
        </Link>
      </Button>
    </div>
  );
}
