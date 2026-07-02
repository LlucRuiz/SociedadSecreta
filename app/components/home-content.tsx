"use client";

import Link from "next/link";
import { membershipPlans, societyPillars } from "../lib/secret-data";
import { useSecretMember } from "../lib/use-secret-member";
import { SecretFrame } from "./secret-frame";

export function HomeContent() {
  const { member, logout } = useSecretMember();

  return (
    <SecretFrame member={member} onLogout={logout}>
      <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-amber-200/15 bg-amber-200/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-amber-100">
            Sociedad secreta con humor y disciplina
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-tight text-amber-50 md:text-6xl">
            Macaras y herramientas de Tortura a la orden del dia, calidad constatada.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-stone-300">
            La Orden Isabelina es una fachada oscura, seria y un poco absurda: inscripción, membresías,
            catálogos reservados y una tienda de máscaras que no negocia con niveles inferiores.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className="rounded-full bg-amber-200 px-6 py-3 text-center font-medium text-stone-950 transition hover:bg-amber-100"
              href="/inscripcion"
            >
              Inscribirse en la orden
            </Link>
            <Link
              className="rounded-full border border-amber-200/20 bg-white/5 px-6 py-3 text-center font-medium text-amber-50 transition hover:border-amber-100/40 hover:bg-white/10"
              href="/login"
            >
              Iniciar sesión
            </Link>
            <Link
              className="rounded-full border border-amber-200/20 bg-white/5 px-6 py-3 text-center font-medium text-amber-50 transition hover:border-amber-100/40 hover:bg-white/10"
              href="/mascaras"
            >
              Ver máscaras restringidas
            </Link>
          </div>

          {member ? (
            <div className="w-fit rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
              Ya perteneces al círculo: tu nivel actual es {member.tier}.
            </div>
          ) : null}
        </div>

        <div className="rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(18,18,28,0.95),rgba(9,9,16,0.95))] p-6 shadow-[0_0_70px_rgba(0,0,0,0.45)]">
          <div className="rounded-[1.5rem] border border-amber-200/10 bg-black/30 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">Rito de entrada</p>
            <ol className="mt-5 space-y-4 text-sm text-stone-300">
              <li>1. Registras tu nombre y aceptas el protocolo.</li>
              <li>2. Eliges un nivel de membresía y asumes el misterio.</li>
              <li>3. Compras máscaras según tu rango; el resto queda bloqueado.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {societyPillars.map((pillar) => (
          <article
            className="rounded-3xl border border-amber-200/10 bg-white/5 p-6 text-stone-300 shadow-[0_0_40px_rgba(0,0,0,0.25)]"
            key={pillar}
          >
            <p className="text-lg leading-8">{pillar}</p>
          </article>
        ))}
      </section>

      <section className="mt-16 space-y-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Membresías</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-amber-50 md:text-4xl">
            Dos niveles, dos maneras de llevar el velo.
          </h2>
          <p className="text-stone-300">
            El nivel 1 entra en la tradición. El nivel 2 decide qué máscara merece la ceremonia.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {membershipPlans.map((plan) => (
            <article
              className="rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(18,18,28,0.95),rgba(8,8,14,0.95))] p-7 shadow-[0_0_40px_rgba(0,0,0,0.3)]"
              key={plan.tier}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-amber-200/60">Nivel {plan.tier}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-amber-50">
                    {plan.title}
                  </h3>
                </div>
                <span className="rounded-full border border-amber-200/15 px-3 py-1 text-xs text-amber-100">
                  {plan.badge}
                </span>
              </div>
              <p className="mt-4 text-3xl font-semibold text-amber-100">{plan.price}</p>
              <p className="mt-4 text-stone-300">{plan.summary}</p>
              <ul className="mt-6 space-y-3 text-sm text-stone-300">
                {plan.perks.map((perk) => (
                  <li className="flex gap-3" key={perk}>
                    <span className="mt-2 h-2 w-2 rounded-full bg-amber-200" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </SecretFrame>
  );
}