"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { membershipPlans } from "../lib/secret-data";
import { useSecretMember } from "../lib/use-secret-member";
import { SecretFrame } from "./secret-frame";

export function SignupContent() {
  const { member, login, logout } = useSecretMember();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tier, setTier] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedPlan = useMemo(
    () => membershipPlans.find((plan) => plan.tier === tier) ?? membershipPlans[0],
    [tier],
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setError(null);
      await login({ name: name.trim(), email: email.trim(), password, tier });
      setSubmitted(true);
    } catch {
      setSubmitted(false);
      setError("No se pudo guardar la inscripción en MongoDB.");
    }
  };

  return (
    <SecretFrame member={member} onLogout={logout}>
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Inscripción</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-amber-50 md:text-5xl">
            Registra tu nombre, adopta tu nivel y entra sin hacer ruido.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-stone-300">
            La Orden Isabelina no usa formularios felices. Usa nombre, correo, contraseña y una elección clara de rango.
            Si ya te inscribiste, puedes cambiar de fachada desde aquí.
          </p>

          <div className="rounded-3xl border border-amber-200/10 bg-white/5 p-5 text-sm text-stone-300">
            <p className="font-medium text-amber-100">Nota ceremonial</p>
            <p className="mt-2">
              El nivel elegido decide qué máscaras podrás comprar después. Nivel 1 no podrá acceder a
              piezas de mando como la máscara de Señor Supremo.
            </p>
            <p className="mt-3">
              Si ya tienes cuenta, puedes ir al <Link className="text-amber-200 underline decoration-amber-200/40" href="/login">login</Link>.
            </p>
          </div>
        </div>

        <form
          className="rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(18,18,28,0.96),rgba(8,8,14,0.96))] p-7 shadow-[0_0_60px_rgba(0,0,0,0.35)]"
          onSubmit={handleSubmit}
        >
          <div className="space-y-5">
            <label className="block text-sm text-stone-200">
              Nombre completo
              <input
                className="mt-2 w-full rounded-2xl border border-amber-200/15 bg-black/40 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-500 focus:border-amber-200/40"
                maxLength={32}
                onChange={(event) => setName(event.target.value)}
                placeholder="Hermano de la Sombra"
                required
                value={name}
              />
            </label>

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

            <fieldset className="space-y-3">
              <legend className="text-sm text-stone-200">Nivel de membresía</legend>
              <div className="grid gap-3 md:grid-cols-2">
                {membershipPlans.map((plan) => (
                  <label
                    className={`cursor-pointer rounded-2xl border p-4 transition ${
                      tier === plan.tier
                        ? "border-amber-200/40 bg-amber-200/10"
                        : "border-amber-200/10 bg-black/30 hover:border-amber-200/25"
                    }`}
                    key={plan.tier}
                  >
                    <input
                      className="sr-only"
                      checked={tier === plan.tier}
                      onChange={() => setTier(plan.tier)}
                      type="radio"
                      value={plan.tier}
                    />
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-amber-200/60">Nivel {plan.tier}</p>
                        <p className="mt-2 font-medium text-amber-50">{plan.title}</p>
                      </div>
                      <span className="rounded-full border border-amber-200/15 px-3 py-1 text-xs text-amber-100">
                        {plan.price}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-stone-400">{plan.summary}</p>
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              className="w-full rounded-full bg-amber-200 px-5 py-3 font-medium text-stone-950 transition hover:bg-amber-100"
              type="submit"
            >
              Completar inscripción
            </button>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
              Inscripción recibida. Tu facción actual es {selectedPlan.title}. Ya puedes ir a la tienda de
              máscaras.
            </div>
          ) : null}

          {error ? (
            <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-100">
              {error}
            </div>
          ) : null}

          {member ? (
            <div className="mt-6 rounded-2xl border border-amber-200/10 bg-white/5 px-4 py-3 text-sm text-stone-300">
              <p className="font-medium text-amber-100">Miembro actual</p>
              <p className="mt-1">{member.name} · nivel {member.tier}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  className="rounded-full border border-amber-200/15 px-4 py-2 text-amber-100 transition hover:border-amber-200/35 hover:bg-amber-200/10"
                  href="/mascaras"
                >
                  Ir a máscaras
                </Link>
                <button
                  className="rounded-full border border-white/10 px-4 py-2 text-stone-200 transition hover:bg-white/10"
                  onClick={logout}
                  type="button"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          ) : null}
        </form>
      </section>
    </SecretFrame>
  );
}