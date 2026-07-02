import { NextResponse } from "next/server";
import { connectToDatabase } from "../../lib/mongodb";
import { maskCatalog } from "../../lib/secret-data";

type PurchasePayload = {
  email?: string;
  maskName?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as PurchasePayload;
  const email = payload.email?.trim().toLowerCase();
  const maskName = payload.maskName?.trim();

  if (!email || !maskName) {
    return NextResponse.json({ error: "Faltan datos de compra." }, { status: 400 });
  }

  const mask = maskCatalog.find((item) => item.name === maskName);

  if (!mask) {
    return NextResponse.json({ error: "La máscara no existe." }, { status: 404 });
  }

  const { db } = await connectToDatabase();
  const member = await db.collection("Users").findOne<{ email: string; tier: 1 | 2 }>({ email });

  if (!member) {
    return NextResponse.json({ error: "No existe una inscripción activa para este usuario." }, { status: 403 });
  }

  if (member.tier < mask.requiredTier) {
    return NextResponse.json(
      { error: "Tu nivel no permite comprar esta máscara." },
      { status: 403 },
    );
  }

  const purchase = {
    email,
    maskName,
    requiredTier: mask.requiredTier,
    purchasedAt: new Date().toISOString(),
  };

  await db.collection("maskPurchases").insertOne(purchase);

  return NextResponse.json({ purchase });
}
