// src/lib/productApi.js

import { api } from "./api.js";
import { resolveProductImage } from "./productImages.js";

/** Public: visible products. Admin: all products (needs login). */
export function listProducts({ admin = false } = {}) {
  return admin
    ? api("/api/admin/products", { auth: true })
    : api("/api/products");
}

/** Resolve image references for the public website. */
export function publicProduct(product) {
  return { ...product, image: resolveProductImage(product.image) };
}

const STALE_MESSAGE =
  "The product was not updated. It may have been changed or deleted from another tab. " +
  "Please refresh the catalog and try again.";

/** Add (original = null) or update an existing product. */
export async function saveProduct(value, original = null) {
  try {
    if (!original) {
      return await api("/api/admin/products", {
        method: "POST",
        body: value,
        auth: true,
      });
    }

    return await api(`/api/admin/products/${original.id}`, {
      method: "PUT",
      body: { value, expected_updated_at: original.updated_at },
      auth: true,
    });
  } catch (err) {
    if (err.status === 409) throw new Error(STALE_MESSAGE);
    throw err;
  }
}

/** Permanently delete a product. */
export async function deleteProduct(original) {
  try {
    await api(
      `/api/admin/products/${original.id}?expected_updated_at=${encodeURIComponent(
        original.updated_at
      )}`,
      { method: "DELETE", auth: true }
    );
  } catch (err) {
    if (err.status === 409) throw new Error(STALE_MESSAGE);
    throw err;
  }
}

/** Upload a photo; returns a path like /uploads/xxxx.jpg */
export async function uploadProductImage(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Only JPG, PNG or WebP images can be uploaded.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("The image must be smaller than 5 MB.");
  }

  const form = new FormData();
  form.append("file", file);

  const { url } = await api("/api/admin/upload", {
    method: "POST",
    body: form,
    auth: true,
  });

  return url;
}

export const getImportStatus = () =>
  api("/api/admin/import-status", { auth: true });

export const importLegacyProducts = (rows) =>
  api("/api/admin/import-legacy", {
    method: "POST",
    body: { rows },
    auth: true,
  });
