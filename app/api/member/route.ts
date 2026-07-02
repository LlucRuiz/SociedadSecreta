import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { connectToDatabase } from "../../lib/mongodb";
import type { SignupPayload } from "../../lib/secret-data";

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<SignupPayload>;
  const name = payload.name?.trim();
  const email = payload.email?.trim().toLowerCase();
  const password = payload.password?.trim();
  const tier = payload.tier;

  if (!name || !email || !password || !tier || ![1, 2].includes(tier)) {
    return NextResponse.json(
      { error: "Faltan datos obligatorios para la inscripción." },
      { status: 400 },
    );
  }

  const { db } = await connectToDatabase();
  const user = {
    name,
    email,
    tier,
    joinedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    passwordHash: createHash("sha256").update(password).digest("hex"),
    paymentStatus: "active" as const,
  };

  await db.collection("Users").updateOne(
    { email },
    { $set: user },
    { upsert: true },
  );

  return NextResponse.json({ user });
}
