"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();

  async function onClick() {
    await signOut();
    toast.success("Você saiu da conta.");
    router.push("/login");
    router.refresh();
  }

  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      Sair
    </Button>
  );
}