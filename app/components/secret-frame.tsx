"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { MemberProfile } from "../lib/secret-data";

type SecretFrameProps = {
  member: MemberProfile | null;
  onLogout: () => void;
  children: ReactNode;
};

export function SecretFrame({ member, onLogout, children }: SecretFrameProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,rgba(200,169,106,0.18),transparent_24%),linear-gradient(180deg,#06060b_0%,#090910_42%,#050508_100%)] text-stone-100">
      <div className="pointer-events-none absolute inset-0 opacity-55 [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
      <header className="relative z-10 border-b border-amber-200/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.45em] text-amber-200/80">
              La Orden Isabelina
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Todo parece una broma hasta que descubres el protocolo.
            </p>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-stone-300 md:flex">
            <Link className="transition hover:text-amber-200" href="/">
              Inicio
            </Link>
            <Link className="transition hover:text-amber-200" href="/inscripcion">
              Inscripción
            </Link>
            {!member ? (
              <Link className="transition hover:text-amber-200" href="/login">
                Login
              </Link>
            ) : null}
            <Link className="transition hover:text-amber-200" href="/mascaras">
              Máscaras
            </Link>
          </nav>

          <div className="flex items-center gap-3 rounded-full border border-amber-200/10 bg-white/5 px-4 py-2 text-sm text-stone-200 shadow-[0_0_30px_rgba(200,169,106,0.08)]">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(74,222,128,0.6)]" />
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-[0.35em] text-stone-500">
                Estado
              </p>
              <p>{member ? `${member.name} · nivel ${member.tier}` : "Visitante velado"}</p>
            </div>
            {member ? (
              <button
                className="rounded-full border border-amber-200/15 px-3 py-1 text-xs text-amber-100 transition hover:border-amber-200/40 hover:bg-amber-200/10"
                onClick={onLogout}
                type="button"
              >
                Salir
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10">{children}</main>

      <footer className="relative z-10 border-t border-amber-200/10 bg-black/30">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-stone-500 md:flex-row md:items-center md:justify-between">
          <p>Fundada en la ficción, administrada con seriedad y máscaras muy sospechosas.</p>
          <p>Desde los ecos del derrocamiento de Isabel II de España hasta la última máscara con estilo.</p>
        </div>
      </footer>
    </div>
  );
}