"use client";

import { login } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { useActionState } from "react";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <form action={action} className="mt-6">
      <label className="text-sm font-medium">
        Mot de passe
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-describedby="login-error"
          className="mt-1.5 block h-12 w-full rounded-lg border border-foreground/25 bg-white px-3.5 text-base outline-none focus-visible:border-brand-green focus-visible:ring-3 focus-visible:ring-brand-green/25"
        />
      </label>
      <p id="login-error" role="alert" className="mt-2 text-sm text-red-700 empty:hidden">
        {state?.error}
      </p>
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="mt-4 h-12 w-full bg-brand-green text-base text-white hover:bg-brand-green/90"
      >
        {pending ? "Connexion…" : "Se connecter"}
      </Button>
    </form>
  );
}
