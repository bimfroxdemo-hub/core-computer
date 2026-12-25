import { config } from "dotenv";
import { fileURLToPath } from "node:url";

// Always read server/.env, whatever folder the command runs from.
config({ path: fileURLToPath(new URL("./.env", import.meta.url)), quiet: true });
