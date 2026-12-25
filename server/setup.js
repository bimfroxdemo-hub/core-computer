// Run once:  npm run db:setup
// Creates indexes and the admin account from server/.env
import "./env.js";
import bcrypt from "bcryptjs";
import { connect, closeDb, dbName } from "./db.js";

const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || "";

if (!email || password.length < 8) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 characters) in server/.env.");
  process.exit(1);
}

try {
  const { admins, state } = await connect();

  await state.updateOne(
    { _id: "legacy" },
    { $setOnInsert: { completed_at: null, imported_count: 0 } },
    { upsert: true }
  );

  await admins.updateOne(
    { email },
    {
      $set: { password_hash: await bcrypt.hash(password, 12) },
      $setOnInsert: { created_at: new Date() },
    },
    { upsert: true }
  );

  console.log(`Database "${dbName}" ready. Admin: ${email}`);
} catch (err) {
  console.error("Could not connect to MongoDB:", err.message);
  process.exitCode = 1;
} finally {
  await closeDb();
}
