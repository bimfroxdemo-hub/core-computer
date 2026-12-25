import "./env.js";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import { rateLimit } from "express-rate-limit";
import { ObjectId } from "mongodb";
import { connect, nextProductId } from "./db.js";

const { admins, products, counters, state } = await connect();

const PORT = Number(process.env.PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET || "";

if (JWT_SECRET.length < 32) {
  console.error("Set JWT_SECRET (at least 32 characters) in server/.env.");
  process.exit(1);
}

const here = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(here, "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const app = express();
app.disable("x-powered-by");
// Behind nginx: use the real visitor IP (login rate-limit).
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY));

const origins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",").map((s) => s.trim()).filter(Boolean);
app.use(cors({ origin: origins }));
app.use(express.json({ limit: "5mb" }));

app.use(
  "/uploads",
  express.static(uploadDir, { maxAge: "365d", immutable: true })
);

// ---------- helpers ----------
const wrap = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Public/API shape: id + ISO timestamps (used for edit-conflict checks).
const toProduct = ({ _id, created_at, updated_at, ...r }) => ({
  id: _id,
  ...r,
  created_at: created_at.toISOString(),
  updated_at: updated_at.toISOString(),
});

const parseId = (v) => {
  const n = Number(v);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
};

const parseDate = (v) => {
  const d = new Date(String(v ?? ""));
  return Number.isNaN(d.getTime()) ? null : d;
};

function validate(input, { legacyOk = false } = {}) {
  const v = {
    name: String(input.name ?? "").trim(),
    brand: String(input.brand ?? "").trim(),
    category: String(input.category ?? "").trim(),
    quantity: Number(input.quantity),
    unit: String(input.unit ?? "").trim(),
    image: String(input.image ?? "").trim(),
    description: String(input.description ?? "").trim(),
    visible: input.visible === true,
  };
  const lim = { name: 200, brand: 100, category: 100, unit: 30 };
  for (const [k, max] of Object.entries(lim)) {
    if (!v[k] || v[k].length > max) return { error: `${k} invalid (1-${max} chars).` };
  }
  if (!Number.isInteger(v.quantity) || v.quantity < 0 || v.quantity > 2147483647)
    return { error: "quantity invalid." };
  if (v.description.length > 5000) return { error: "description too long." };
  const okImage =
    /^https:\/\/[^\s]+$/.test(v.image) ||
    /^\/uploads\/[A-Za-z0-9._-]+$/.test(v.image) ||
    (legacyOk && /^legacy:[1-9][0-9]*$/.test(v.image));
  if (!okImage || v.image.length > 2048) return { error: "image invalid." };
  return { value: v };
}

// ---------- auth ----------
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again in a few minutes." },
});

app.post("/api/auth/login", loginLimiter, wrap(async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");
  const admin = await admins.findOne({ email });
  // Same work/response whether or not the email exists.
  const ok = await bcrypt.compare(
    password,
    admin?.password_hash || "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvali"
  );
  if (!admin || !ok) return res.status(401).json({ error: "Incorrect email or password." });

  const token = jwt.sign({ sub: String(admin._id), email: admin.email }, JWT_SECRET, { expiresIn: "12h" });
  res.json({ token, user: { id: String(admin._id), email: admin.email } });
}));

async function requireAdmin(req, res, next) {
  try {
    const m = /^Bearer (.+)$/.exec(req.headers.authorization || "");
    if (!m) return res.status(401).json({ error: "Login required." });
    const payload = jwt.verify(m[1], JWT_SECRET);
    const found = ObjectId.isValid(payload.sub)
      ? await admins.findOne({ _id: new ObjectId(payload.sub) })
      : null;
    if (!found) return res.status(403).json({ error: "Admin access required." });
    req.admin = { id: String(found._id), email: found.email };
    next();
  } catch {
    res.status(401).json({ error: "Your session has expired. Please log in again." });
  }
}

app.get("/api/auth/me", requireAdmin, (req, res) => res.json({ user: req.admin }));

// ---------- public products ----------
app.get("/api/products", wrap(async (_req, res) => {
  const rows = await products.find({ visible: true }).sort({ _id: 1 }).toArray();
  res.json(rows.map(toProduct));
}));

// ---------- admin products ----------
const admin = express.Router();
admin.use(requireAdmin);

admin.get("/products", wrap(async (_req, res) => {
  const rows = await products.find().sort({ _id: 1 }).toArray();
  res.json(rows.map(toProduct));
}));

async function getOne(id) {
  const row = await products.findOne({ _id: id });
  return row ? toProduct(row) : null;
}

admin.post("/products", wrap(async (req, res) => {
  const { value: v, error } = validate(req.body);
  if (error) return res.status(400).json({ error });
  const now = new Date();
  const id = await nextProductId(counters);
  await products.insertOne({ _id: id, ...v, created_at: now, updated_at: now });
  res.status(201).json(await getOne(id));
}));

admin.put("/products/:id", wrap(async (req, res) => {
  const id = parseId(req.params.id);
  const expected = parseDate(req.body?.expected_updated_at);
  const existing = id && expected ? await getOne(id) : null;
  if (!existing) return res.status(409).json({ error: "STALE" });

  // Partial updates (e.g. only { visible }) are merged onto the stored product.
  const { id: _omit, created_at: _c, updated_at: _u, ...current } = existing;
  const merged = { ...current, ...(req.body?.value ?? {}) };

  const { value: v, error } = validate(merged, {
    legacyOk: merged.image === existing.image,
  });
  if (error) return res.status(400).json({ error });

  const r = await products.updateOne(
    { _id: id, updated_at: expected },
    { $set: { ...v, updated_at: new Date() } }
  );
  if (!r.matchedCount) return res.status(409).json({ error: "STALE" });
  res.json(await getOne(id));
}));

admin.delete("/products/:id", wrap(async (req, res) => {
  const id = parseId(req.params.id);
  const expected = parseDate(req.query.expected_updated_at);
  const r = id && expected
    ? await products.deleteOne({ _id: id, updated_at: expected })
    : { deletedCount: 0 };
  if (!r.deletedCount) return res.status(409).json({ error: "STALE" });
  res.json({ ok: true });
}));

// ---------- image upload ----------
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) =>
      cb(null, `${crypto.randomUUID()}.${EXT[file.mimetype]}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) =>
    cb(EXT[file.mimetype] ? null : new Error("Only JPG, PNG or WebP images are allowed."), !!EXT[file.mimetype]),
});

admin.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "File missing." });
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
});

// ---------- one-time legacy import ----------
admin.get("/import-status", wrap(async (_req, res) => {
  const doc = await state.findOne({ _id: "legacy" });
  res.json({
    completed_at: doc?.completed_at ?? null,
    imported_count: doc?.imported_count ?? 0,
  });
}));

admin.post("/import-legacy", wrap(async (req, res) => {
  const rows = req.body?.rows;
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 5000)
    return res.status(400).json({ error: "Import requires 1 to 5000 products." });

  const now = new Date();
  const clean = [];
  for (const r of rows) {
    const id = Number(r.id);
    const { value, error } = validate({ ...r, visible: true }, { legacyOk: true });
    if (error || !Number.isInteger(id) || id < 1 || id >= 100000 || r.image !== `legacy:${id}`)
      return res.status(400).json({ error: `Invalid product (id ${r.id}).` });
    clean.push({ _id: id, ...value, created_at: now, updated_at: now });
  }

  // Claim the one-time import atomically: only one request can win.
  const claim = await state.updateOne(
    { _id: "legacy", completed_at: null },
    { $set: { completed_at: now } },
    { upsert: false }
  );
  if (!claim.matchedCount) {
    const done = await state.findOne({ _id: "legacy" });
    if (done) return res.status(409).json({ error: "Legacy import already completed." });
    // First ever run without db:setup: create the marker and continue.
    await state.insertOne({ _id: "legacy", completed_at: now, imported_count: 0 });
  }

  try {
    const r = await products.insertMany(clean, { ordered: false });
    await state.updateOne({ _id: "legacy" }, { $set: { imported_count: r.insertedCount } });
    res.json({ imported: r.insertedCount });
  } catch (e) {
    // Duplicate IDs are skipped (same as "do not overwrite").
    const inserted = e.result?.insertedCount ?? e.insertedCount ?? 0;
    if (e.code === 11000 || e.writeErrors) {
      await state.updateOne({ _id: "legacy" }, { $set: { imported_count: inserted } });
      return res.json({ imported: inserted });
    }
    // Failed before importing: allow a retry.
    await state.updateOne({ _id: "legacy" }, { $set: { completed_at: null } });
    throw e;
  }
}));

app.use("/api/admin", admin);

// ---------- errors ----------
app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError || /Only JPG, PNG/.test(err.message))
    return res.status(400).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: "Server error." });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
