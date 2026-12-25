// src/lib/productValidation.js

// Default values for the Add Product form.
export const EMPTY_PRODUCT = {
  name: "",
  brand: "",
  category: "",
  quantity: "0",
  unit: "Pcs.",
  image: "",
  description: "",
  visible: true,
};

// Fallback shown when a product image is missing or cannot load.
export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="400"
      height="300"
      viewBox="0 0 400 300"
    >
      <rect width="400" height="300" fill="#f1f5f9" />

      <text
        x="200"
        y="155"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="18"
        fill="#94a3b8"
      >
        No image
      </text>
    </svg>
  `);

/**
 * Validate and normalize product form data.
 *
 * original:
 * Existing database product when editing.
 * Pass null when adding a new product.
 */
export function validateProduct(input, original = null) {
  const value = {
    name: String(input.name ?? "").trim(),
    brand: String(input.brand ?? "").trim(),
    category: String(input.category ?? "").trim(),
    quantity: Number(input.quantity),
    unit: String(input.unit ?? "").trim(),
    image: String(input.image ?? "").trim(),
    description: String(input.description ?? "").trim(),
    visible: input.visible === true,
  };

  const errors = {};

  // Required text fields and maximum lengths.
  const textFields = [
    ["name", "Product name", 200],
    ["brand", "Brand", 100],
    ["category", "Category", 100],
    ["unit", "Unit", 30],
  ];

  for (const [field, label, maxLength] of textFields) {
    if (!value[field]) {
      errors[field] = `${label} is required.`;
    } else if (value[field].length > maxLength) {
      errors[field] =
        `${label} can be at most ${maxLength} characters.`;
    }
  }

  // Stock must be a whole number, including zero.
  const stockIsEmpty =
    input.quantity === null ||
    input.quantity === undefined ||
    String(input.quantity).trim() === "";

  if (
    stockIsEmpty ||
    !Number.isInteger(value.quantity) ||
    value.quantity < 0 ||
    value.quantity > 2147483647
  ) {
    errors.quantity =
      "Stock must be a whole number from 0 to 2147483647.";
  }

  if (value.description.length > 5000) {
    errors.description =
      "Description can be at most 5000 characters.";
  }

  // Imported products may keep their original local-photo reference.
  // A new product cannot manually use another product's legacy reference.
  const preservedLegacyImage = Boolean(
    original &&
      value.image === original.image &&
      /^legacy:[1-9]\d*$/.test(value.image)
  );

  if (!preservedLegacyImage) {
    if (!value.image) {
      errors.image = "Upload a photo or enter an HTTPS image link.";
    } else {
      try {
        // Photos uploaded from the admin panel: /uploads/<file>
        if (/^\/uploads\/[A-Za-z0-9._-]+$/.test(value.image)) {
          return {
            value,
            errors,
            valid: Object.keys(errors).length === 0,
          };
        }

        const url = new URL(value.image);

        const validImageUrl =
          url.protocol === "https:" &&
          Boolean(url.hostname) &&
          !url.username &&
          !url.password &&
          !/\s/.test(value.image) &&
          value.image.length <= 2048;

        if (!validImageUrl) {
          throw new Error("Invalid image URL");
        }
      } catch {
        errors.image =
          "Enter a valid public HTTPS image link, e.g. https://example.com/photo.jpg";
      }
    }
  }

  return {
    value,
    errors,
    valid: Object.keys(errors).length === 0,
  };
}