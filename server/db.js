import "./env.js";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
export const dbName = process.env.DB_NAME || "core_computer";

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

export async function connect() {
  await client.connect();
  const db = client.db(dbName);

  const collections = {
    db,
    admins: db.collection("admins"),
    products: db.collection("products"),
    counters: db.collection("counters"),
    state: db.collection("catalog_import_state"),
  };

  await collections.admins.createIndex({ email: 1 }, { unique: true });
  await collections.products.createIndex({ visible: 1, category: 1 });

  return collections;
}

export const closeDb = () => client.close();

const FIRST_NEW_ID = 100000;

// Atomic auto-increment. New products start at 100000;
// legacy products keep IDs 1..99999.
export async function nextProductId(counters) {
  const r = await counters.findOneAndUpdate(
    { _id: "products" },
    { $inc: { seq: 1 }, $setOnInsert: {} },
    { upsert: true, returnDocument: "after" }
  );
  return FIRST_NEW_ID - 1 + r.seq;
}
