// src/components/admin/ProductEditor.jsx

import { useEffect, useRef, useState } from "react";

import {
  EMPTY_PRODUCT,
  PLACEHOLDER_IMAGE,
  validateProduct,
} from "../../lib/productValidation.js";

import {
  resolveProductImage,
} from "../../lib/productImages.js";

import { uploadProductImage } from "../../lib/productApi.js";

export default function ProductEditor({
  product = null,
  categories = [],
  busy = false,
  error = "",
  onSave,
  onClose,
}) {
  const [form, setForm] = useState(() =>
    product
      ? {
          ...product,
          quantity: String(product.quantity),
        }
      : { ...EMPTY_PRODUCT }
  );

  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    setUploading(true);
    setUploadError("");

    try {
      const url = await uploadProductImage(file);
      dirtyRef.current = true;
      setForm((prev) => ({ ...prev, image: url }));
      setErrors((prev) => ({ ...prev, image: undefined }));
    } catch (err) {
      setUploadError(err?.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const dirtyRef = useRef(false);

  // Open the native dialog.
  // It handles focus trapping while the editor is open.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  // Warn before leaving a page with unsaved changes.
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (!dirtyRef.current) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, []);

  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    dirtyRef.current = true;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleClose() {
    if (busy) {
      return;
    }

    if (
      dirtyRef.current &&
      !window.confirm(
        "You have unsaved changes. Close the form anyway?"
      )
    ) {
      return;
    }

    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (busy) {
      return;
    }

    const result = validateProduct(form, product);

    setErrors(result.errors);

    if (!result.valid) {
      // Move focus to the first invalid field.
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector('[aria-invalid="true"]')
          ?.focus();
      });

      return;
    }

    // The parent Admin page handles the database save.
    onSave(result.value);
  }

  function renderField(name, label, options = {}) {
    const fieldError = errors[name];
    const errorId = `cc-error-${name}`;

    return (
      <label
        className={name === "image" ? "cc-wide" : ""}
      >
        <span>{label}</span>

        <input
          name={name}
          value={form[name]}
          onChange={handleChange}
          aria-invalid={Boolean(fieldError)}
          aria-describedby={
            fieldError ? errorId : undefined
          }
          {...options}
        />

        {fieldError && (
          <small
            id={errorId}
            className="cc-error-text"
          >
            {fieldError}
          </small>
        )}
      </label>
    );
  }

  const previewImage = resolveProductImage(form.image);

  return (
    <dialog
      ref={dialogRef}
      className="cc-editor"
      aria-labelledby="cc-editor-title"
      onCancel={(event) => {
        // Handle Escape without losing unsaved changes.
        event.preventDefault();
        handleClose();
      }}
    >
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Header */}
        <header>
          <div>
            <p className="cc-eyebrow">
              CATALOG MANAGER
            </p>

            <h2 id="cc-editor-title">
              {product
                ? "Edit product"
                : "Add product"}
            </h2>
          </div>

          <button
            type="button"
            className="cc-icon"
            onClick={handleClose}
            disabled={busy}
            aria-label="Close product editor"
          >
            ×
          </button>
        </header>

        {/* Database/save error */}
        {error && (
          <div
            className="cc-notice error"
            role="alert"
          >
            {error}
          </div>
        )}

        <fieldset disabled={busy}>
          <div className="cc-form-layout">
            {/* Form fields */}
            <div className="cc-fields">
              {renderField(
                "name",
                "Product name *",
                {
                  maxLength: 200,
                  placeholder: "Example: ADATA 256GB SU650",
                  autoFocus: true,
                }
              )}

              {renderField(
                "brand",
                "Brand *",
                {
                  maxLength: 100,
                  placeholder: "Example: ADATA",
                }
              )}

              {renderField(
                "category",
                "Category *",
                {
                  maxLength: 100,
                  list: "cc-product-categories",
                  placeholder: "Select or type a category",
                }
              )}

              <datalist id="cc-product-categories">
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  />
                ))}
              </datalist>

              {renderField(
                "quantity",
                "Stock quantity *",
                {
                  type: "number",
                  min: 0,
                  max: 2147483647,
                  step: 1,
                }
              )}

              {renderField(
                "unit",
                "Unit *",
                {
                  maxLength: 30,
                  placeholder: "Pcs.",
                }
              )}

              {renderField(
                "image",
                "Image link (HTTPS) *",
                {
                  maxLength: 2048,
                  placeholder:
                    "https://example.com/product.jpg",
                  spellCheck: false,
                }
              )}

              <div className="cc-wide">
                <label>
                  <span>Or upload a photo (JPG/PNG/WebP, max 5 MB)</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFile}
                    disabled={uploading || busy}
                  />
                </label>
                {uploading && <p className="cc-hint">Uploading...</p>}
                {uploadError && (
                  <small className="cc-error-text">{uploadError}</small>
                )}
              </div>

              {form.image.startsWith("legacy:") && (
                <p className="cc-hint cc-wide">
                  This is an existing photo from the project.
                  You can keep this reference or paste a
                  new HTTPS image link.
                  Do not delete the original asset file.
                </p>
              )}

              <label className="cc-wide">
                <span>Description</span>

                <textarea
                  name="description"
                  rows={5}
                  maxLength={5000}
                  value={form.description}
                  onChange={handleChange}
                  aria-invalid={Boolean(
                    errors.description
                  )}
                  aria-describedby={
                    errors.description
                      ? "cc-error-description"
                      : undefined
                  }
                  placeholder="Specifications, features, warranty..."
                />

                {errors.description && (
                  <small
                    id="cc-error-description"
                    className="cc-error-text"
                  >
                    {errors.description}
                  </small>
                )}
              </label>

              <label className="cc-checkbox cc-wide">
                <input
                  type="checkbox"
                  name="visible"
                  checked={form.visible}
                  onChange={handleChange}
                />

                <span>
                  Show this product on the website
                </span>
              </label>
            </div>

            {/* Product preview */}
            <aside className="cc-preview">
              <p className="cc-eyebrow">
                LIVE PREVIEW
              </p>

              <div className="cc-preview-image">
                <img
                  key={previewImage}
                  src={previewImage}
                  alt="Product preview"
                  referrerPolicy="no-referrer"
                  onError={(event) => {
                    if (
                      event.currentTarget.src !==
                      PLACEHOLDER_IMAGE
                    ) {
                      event.currentTarget.src =
                        PLACEHOLDER_IMAGE;
                    }
                  }}
                />
              </div>

              <p className="cc-eyebrow">
                {form.brand || "BRAND"}
              </p>

              <h3>
                {form.name || "Your product name"}
              </h3>

              <p>
                {form.category || "Category"}
              </p>

              <span
                className={`cc-pill ${
                  Number(form.quantity) > 0
                    ? "green"
                    : "red"
                }`}
              >
                {Number(form.quantity) > 0
                  ? `${form.quantity} in stock`
                  : "Out of stock"}
              </span>

              <p className="cc-hint">
                Upload a photo or paste a public HTTPS
                image link.
              </p>
            </aside>
          </div>
        </fieldset>

        {/* Actions */}
        <footer>
          <button
            type="button"
            className="cc-button"
            onClick={handleClose}
            disabled={busy}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="cc-button primary"
            disabled={busy}
          >
            {busy
              ? "Saving…"
              : product
                ? "Save changes"
                : "Add product"}
          </button>
        </footer>
      </form>
    </dialog>
  );
}