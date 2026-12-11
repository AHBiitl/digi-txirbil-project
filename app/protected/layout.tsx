import { redirect } from "next/navigation";
import { ProtectedNavigation } from "@/components/protected-navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen lg:flex">
      <ProtectedNavigation />
      <main className="min-w-0 flex-1">
        <div className="border-b border-border bg-card/70 px-5 py-3 sm:px-8">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
            TXIRBIL / SISTEMA DE PRODUCCIÓN
          </p>
        </div>
        <div className="px-5 py-8 sm:px-8 sm:py-10">{children}</div>
      </main>
    </div>
  );
}
