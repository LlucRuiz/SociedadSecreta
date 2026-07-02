"use client";

import { useEffect, useState } from "react";
import {
  MEMBER_STORAGE_KEY,
  type LoginPayload,
  type MemberProfile,
  type SignupPayload,
} from "./secret-data";

function readStoredMember(): MemberProfile | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawMember = window.localStorage.getItem(MEMBER_STORAGE_KEY);

  if (!rawMember) {
    return null;
  }

  try {
    return JSON.parse(rawMember) as MemberProfile;
  } catch {
    return null;
  }
}

export function useSecretMember() {
  const [member, setMember] = useState<MemberProfile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMember(readStoredMember());
    setReady(true);
  }, []);

  const login = async (profile: SignupPayload) => {
    const nextMember: MemberProfile = {
      name: profile.name,
      email: profile.email,
      tier: profile.tier,
      joinedAt: new Date().toISOString(),
    };

    const response = await fetch("/api/member", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profile),
    });

    if (!response.ok) {
      throw new Error("No se pudo guardar la inscripción en la base de datos.");
    }

    setMember(nextMember);
    window.localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(nextMember));
  };

  const authenticate = async (credentials: LoginPayload) => {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error("Credenciales inválidas.");
    }

    const data = (await response.json()) as { user: MemberProfile };
    setMember(data.user);
    window.localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(data.user));

    return data.user;
  };

  const logout = () => {
    setMember(null);
    window.localStorage.removeItem(MEMBER_STORAGE_KEY);
  };

  return { member, ready, login, authenticate, logout };
}