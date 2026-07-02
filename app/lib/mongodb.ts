import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
const databaseName = process.env.MONGODB_DB ?? "SociedadSecreta";

type MongoCache = {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var __mongoCache: MongoCache | undefined;
}

const globalForMongo = globalThis as typeof globalThis & {
  __mongoCache?: MongoCache;
};

const cached = globalForMongo.__mongoCache ?? { client: null, promise: null };

if (!globalForMongo.__mongoCache) {
  globalForMongo.__mongoCache = cached;
}

export async function connectToDatabase() {
  if (cached.client) {
    return {
      client: cached.client,
      db: cached.client.db(databaseName),
    };
  }

  if (!cached.promise) {
    cached.promise = new MongoClient(mongoUri).connect();
  }

  cached.client = await cached.promise;

  return {
    client: cached.client,
    db: cached.client.db(databaseName),
  };
}
