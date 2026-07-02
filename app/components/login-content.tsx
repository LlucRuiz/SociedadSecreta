"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSecretMember } from "../lib/use-secret-member";
import { SecretFrame } from "./secret-frame";

export function LoginContent() {
  const router = useRouter();
  const { member, authenticate, logout } = useSecretMember();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      setError(null);
      await authenticate({ email: email.trim(), password });
      router.push("/mascaras");
    } catch {
      setError("No se pudo iniciar sesión. Revisa tu correo y contraseña.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SecretFrame member={member} onLogout={logout}>
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Login</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-amber-50 md:text-5xl">
            Entra con tu correo y tu contraseña para acceder al velo.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-stone-300">
            Usa la cuenta registrada en la colección Users. Si tu nivel es válido, podrás entrar y comprar
            máscaras según tu rango.
          </p>

          <div className="rounded-3xl border border-amber-200/10 bg-white/5 p-5 text-sm text-stone-300">
            <p className="font-medium text-amber-100">Usuarios de ejemplo</p>
            <p className="mt-2">aurelio@sociedadsecreta.com · Niebla-741</p>
            <p>Dama Obsidiana · obsidiana@sociedadsecreta.com · Velo-928</p>
            <p className="mt-3">
              Si aún no tienes cuenta, puedes ir a <Link className="text-amber-200 underline decoration-amber-200/40" href="/inscripcion">inscripción</Link>.
            </p>
          </div>
        </div>

        <form
          className="rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(18,18,28,0.96),rgba(8,8,14,0.96))] p-7 shadow-[0_0_60px_rgba(0,0,0,0.35)]"
          onSubmit={handleSubmit}
        >
          <div className="space-y-5">
            <label className="block text-sm text-stone-200">
              Gmail
              <input
                className="mt-2 w-full rounded-2xl border border-amber-200/15 bg-black/40 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-500 focus:border-amber-200/40"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="correo@dominio.com"
                required
                type="email"
                value={email}
              />
            </label>

            <label className="block text-sm text-stone-200">
              Contraseña
              <input
                className="mt-2 w-full rounded-2xl border border-amber-200/15 bg-black/40 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-500 focus:border-amber-200/40"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
                type="password"
                value={password}
              />
            </label>

            <button
              className="w-full rounded-full bg-amber-200 px-5 py-3 font-medium text-stone-950 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:bg-amber-200/60"
              disabled={loading}
              type="submit"
            >
              {loading ? "Entrando..." : "Iniciar sesión"}
            </button>
          </div>

          {error ? (
            <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-100">
              {error}
            </div>
          ) : null}
        </form>
      </section>
    </SecretFrame>
  );
}
