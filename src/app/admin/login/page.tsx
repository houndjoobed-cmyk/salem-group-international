"use client";

import { useState } from "react";
import Link from "next/link";
import { loginAction } from "@/app/admin/actions/auth";
import { AdminButton, AdminCard, AdminInput } from "@/components/admin/ui";
import { Lock, Mail, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const res = await loginAction(formData);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-sgi-surface dark:bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto h-16 w-16 rounded-2xl border border-border bg-white p-1.5 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-sgi.jpeg"
              alt="SALEM GROUP INTERNATIONAL"
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="font-display text-2xl font-black text-foreground">
            Espace Administration SGI
          </h1>
          <p className="text-xs text-muted-foreground">
            Connectez-vous pour gérer les contenus du site vitrine.
          </p>
        </div>

        <AdminCard className="p-6 sm:p-8">
          <form action={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/50 p-3 text-xs font-semibold text-red-700 dark:text-red-300">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="login-email"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Adresse e-mail</span>
              </label>
              <AdminInput
                id="login-email"
                name="email"
                type="email"
                required
                placeholder="salemgrpupinternational@gmail.com"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Mot de passe</span>
              </label>
              <AdminInput
                id="login-password"
                name="password"
                type="password"
                required
                placeholder="••••••••••••"
              />
            </div>

            <AdminButton
              type="submit"
              disabled={loading}
              className="w-full sgi-gradient-blue"
            >
              {loading ? "Connexion..." : "Se connecter"}
            </AdminButton>
          </form>
        </AdminCard>

        <div className="text-center">
          <Link
            href="/fr"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Retour au site public</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
