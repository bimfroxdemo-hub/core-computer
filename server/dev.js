// One command for local development:  npm run start:all
// Starts a persistent local MongoDB (data in server/data), creates the admin
// login, then runs the API (4000) and the website (5173).
import "./env.js";
import fs from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { MongoMemoryServer } from "mongodb-memory-server";

const root = fileURLToPath(new URL("..", import.meta.url));
const dbPath = fileURLToPath(new URL("./data", import.meta.url));
fs.mkdirSync(dbPath, { recursive: true });

const port = Number(new URL(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017").port || 27017);

console.log("Starting MongoDB...");
const mongo = await MongoMemoryServer.create({
  instance: { port, dbPath, storageEngine: "wiredTiger" },
});
console.log(`MongoDB ready: ${mongo.getUri()}`);

const children = [];

function run(args, name) {
  const child = spawn(process.execPath, args, { cwd: root, stdio: "inherit" });
  children.push(child);
  child.on("exit", (code) => {
    if (code && !shuttingDown) {
      console.error(`${name} stopped (code ${code}).`);
      shutdown(code);
    }
  });
  return child;
}

let shuttingDown = false;
async function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const c of children) c.kill();
  await mongo.stop({ doCleanup: false, force: false });
  process.exit(code);
}
process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

// Admin account / indexes
await new Promise((resolve, reject) => {
  const setup = spawn(process.execPath, ["server/setup.js"], { cwd: root, stdio: "inherit" });
  setup.on("exit", (c) => (c ? reject(new Error("db:setup fail")) : resolve()));
});

run(["server/index.js"], "API server");
run(["node_modules/vite/bin/vite.js", "--open"], "Website");
