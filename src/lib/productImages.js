// src/lib/productImages.js

import { products } from "../data/products.js";
import { API_URL } from "./api.js";
import { PLACEHOLDER_IMAGE } from "./productValidation.js";

// Convert existing category-wise products into one array.
const legacyProducts = Object.values(products).flat();

// Map each old product ID to its imported local image.
//
// Example:
// "17" => imported adapter photo
const legacyImageMap = new Map(
  legacyProducts.map((product) => [
    String(product.id),
    product.image,
  ])
);

/**
 * Resolve the image stored in a database product.
 *
 * Old imported product:
 *   "legacy:17" => original local photo
 *
 * New product:
 *   "https://example.com/photo.jpg" => same HTTPS URL
 */
export function resolveProductImage(image) {
  if (typeof image !== "string" || !image.trim()) {
    return PLACEHOLDER_IMAGE;
  }

  const imageValue = image.trim();

  if (imageValue.startsWith("legacy:")) {
    const productId = imageValue.slice("legacy:".length);

    return legacyImageMap.get(productId) || PLACEHOLDER_IMAGE;
  }

  // Photo uploaded through the admin panel (stored on the backend).
  if (/^\/uploads\/[A-Za-z0-9._-]+$/.test(imageValue)) {
    return `${API_URL}${imageValue}`;
  }

  // Only allow HTTPS for externally hosted product photos.
  try {
    const url = new URL(imageValue);

    if (
      url.protocol !== "https:" ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      return PLACEHOLDER_IMAGE;
    }

    return imageValue;
  } catch {
    return PLACEHOLDER_IMAGE;
  }
}

/**
 * Prepare existing products.js records for the one-time
 * database import.
 *
 * Actual import will happen from the Admin Panel later.
 * Calling this function alone does not write to the database.
 */
export function getLegacyImportRows() {
  return legacyProducts.map((product) => ({
    id: Number(product.id),

    name: String(product.name ?? "").trim(),

    brand: String(product.brand ?? "").trim(),

    category: String(product.category ?? "").trim(),

    quantity: Number(product.quantity),

    unit: String(product.unit || "Pcs.").trim(),

    // Store a stable reference, not a temporary Vite image URL.
    image: `legacy:${product.id}`,

    description: String(product.description ?? "").trim(),

    visible: true,
  }));
}

// Display this count beside the Admin Panel import button.
export const legacyProductCount = legacyProducts.length;