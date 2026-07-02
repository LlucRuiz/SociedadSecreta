import { MongoClient } from "mongodb";
import { createHash } from "node:crypto";

const mongoUri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
const databaseName = process.env.MONGODB_DB ?? "SociedadSecreta";

const users = [
  {
    name: "Hermano Aurelio",
    email: "aurelio@sociedadsecreta.com",
    password: "Niebla-741",
    tier: 1,
  },
  {
    name: "Dama Obsidiana",
    email: "obsidiana@sociedadsecreta.com",
    password: "Velo-928",
    tier: 2,
  },
];

const client = new MongoClient(mongoUri);

try {
  await client.connect();
  const db = client.db(databaseName);
  const collection = db.collection("Users");

  for (const user of users) {
    const now = new Date().toISOString();
    const passwordHash = createHash("sha256").update(user.password).digest("hex");

    await collection.updateOne(
      { email: user.email },
      {
        $set: {
          name: user.name,
          email: user.email,
          passwordHash,
          tier: user.tier,
          joinedAt: now,
          updatedAt: now,
          paymentStatus: "active",
        },
      },
      { upsert: true },
    );
  }

  console.log(`Seed completado en ${databaseName}. Colección Users actualizada con ${users.length} usuarios.`);
} finally {
  await client.close();
}