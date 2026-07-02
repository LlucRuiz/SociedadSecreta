"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { maskCatalog } from "../lib/secret-data";
import { useSecretMember } from "../lib/use-secret-member";
import { SecretFrame } from "./secret-frame";

export function MasksContent() {
  const { member, logout } = useSecretMember();
  const [message, setMessage] = useState<string | null>(null);

  const visibleMasks = useMemo(() => maskCatalog, []);

  const buyMask = async (maskName: string, allowed: boolean) => {
    if (!member) {
      setMessage("Necesitas iniciar sesión antes de iniciar una compra ceremonial.");
      return;
    }

    if (!allowed) {
      setMessage(`La máscara ${maskName} está bloqueada para tu nivel actual.`);
      return;
    }

    const response = await fetch("/api/purchases", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: member.email, maskName }),
    });

    if (!response.ok) {
      setMessage("No se pudo registrar la compra ceremonial.");
      return;
    }

    setMessage(`Pedido ceremonial registrado: ${maskName}. La orden será preparada en silencio.`);
  };

  return (
    <SecretFrame member={member} onLogout={logout}>
      <section className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">Tienda reservada</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-amber-50 md:text-5xl">
            Máscaras oficiales, bloqueadas por nivel y listas para la ceremonia.
          </h1>
          <p className="text-lg leading-8 text-stone-300">
            Si no has iniciado sesión, solo ves el escaparate. Si tu rango no alcanza, verás un bloqueo
            elegante y sin negociación.
          </p>
        </div>

        {!member ? (
          <div className="rounded-[2rem] border border-amber-200/15 bg-white/5 p-6 text-stone-300">
            <p className="font-medium text-amber-100">Acceso restringido</p>
            <p className="mt-2">
              La tienda no sirve máscaras a visitantes. Primero necesitas una inscripción válida.
            </p>
            <Link
              className="mt-4 inline-flex rounded-full bg-amber-200 px-5 py-3 font-medium text-stone-950 transition hover:bg-amber-100"
              href="/inscripcion"
            >
              Ir a inscripción
            </Link>
          </div>
        ) : null}

        {message ? (
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
            {message}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          {visibleMasks.map((mask) => {
            const allowed = Boolean(member && member.tier >= mask.requiredTier);
            const locked = !allowed;

            return (
              <article
                className="rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(18,18,28,0.96),rgba(8,8,14,0.96))] p-6 shadow-[0_0_50px_rgba(0,0,0,0.35)]"
                key={mask.name}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-amber-200/60">
                      Requiere nivel {mask.requiredTier}
                    </p>
                    <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-amber-50">
                      {mask.name}
                    </h2>
                  </div>
                  <span className="rounded-full border border-amber-200/15 px-3 py-1 text-xs text-amber-100">
                    {mask.price}
                  </span>
                </div>

                <p className="mt-4 text-stone-300">{mask.description}</p>
                <p className="mt-3 text-sm text-stone-500">{mask.origin}</p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                      locked
                        ? "cursor-not-allowed border border-white/10 bg-white/5 text-stone-500"
                        : "bg-amber-200 text-stone-950 hover:bg-amber-100"
                    }`}
                    disabled={locked}
                    onClick={() => void buyMask(mask.name, allowed)}
                    type="button"
                  >
                    {locked ? "Bloqueada por nivel" : "Comprar máscara"}
                  </button>

                  {locked ? (
                    <span className="rounded-full border border-red-400/20 bg-red-400/10 px-3 py-1 text-xs text-red-100">
                      Ere pobre, tu no tienes nivel para esto.
                    </span>
                  ) : (
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                      Disponible para tu nivel
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SecretFrame>
  );
}