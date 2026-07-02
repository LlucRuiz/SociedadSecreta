import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { connectToDatabase } from "../../lib/mongodb";

type LoginRequest = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as LoginRequest;
  const email = payload.email?.trim().toLowerCase();
  const password = payload.password?.trim();

  if (!email || !password) {
    return NextResponse.json({ error: "Faltan credenciales." }, { status: 400 });
  }

  const { db } = await connectToDatabase();
  const user = await db.collection("Users").findOne<{
    name: string;
    email: string;
    passwordHash: string;
    tier: 1 | 2;
    joinedAt: string;
  }>({ email });

  if (!user) {
    return NextResponse.json({ error: "Usuario no encontrado." }, { status: 404 });
  }

  const passwordHash = createHash("sha256").update(password).digest("hex");

  if (user.passwordHash !== passwordHash) {
    return NextResponse.json({ error: "Credenciales inválidas." }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      name: user.name,
      email: user.email,
      tier: user.tier,
      joinedAt: user.joinedAt,
    },
  });
}
