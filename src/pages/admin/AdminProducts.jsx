// src/pages/admin/AdminProducts.jsx

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import {
  Package,
  Eye as ShowIcon,
  EyeOff as HideIcon,
  Plus,
  Search,
  RefreshCw,
  LogOut,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import useAdminSession from "../../hooks/useAdminSession.js";

import {
  listProducts,
  saveProduct,
  deleteProduct,
  getImportStatus,
  importLegacyProducts,
} from "../../lib/productApi.js";

import {
  getLegacyImportRows,
  legacyProductCount,
  resolveProductImage,
} from "../../lib/productImages.js";

import {
  PLACEHOLDER_IMAGE,
} from "../../lib/productValidation.js";

import ProductEditor from "./ProductEditor.jsx";

import "./admin-products.css";

// ==========================================
// LOGIN SCREEN
// ==========================================

function AdminLogin({ initialError = "", onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError);

  async function handleLogin(event) {
    event.preventDefault();

    if (busy) return;

    setBusy(true);
    setError("");

    try {
      await onLogin(email.trim(), password);
    } catch (err) {
      setError(
        err?.message || "Login failed."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cc-login">
      <img
        src="/favicon.png"
        alt="Core Computer & CCTV"
        className="cc-login-logo"
      />

      <p className="cc-eyebrow">
        CORE COMPUTER & CCTV
      </p>

      <h1>Welcome back.</h1>

      <p className="cc-muted">
        Log in to manage your product catalog.
      </p>

      <form onSubmit={handleLogin}>
        <label>
          <span>Admin email</span>

          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
            autoFocus
            disabled={busy}
          />
        </label>

        <label>
          <span>Password</span>

          <div className="cc-password">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
              disabled={busy}
            />

            <button
              type="button"
              className="cc-eye"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              aria-pressed={showPassword}
              title={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? (
                <HideIcon size={18} />
              ) : (
                <ShowIcon size={18} />
              )}
            </button>
          </div>
        </label>

        {error && (
          <div className="cc-notice error" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="cc-button primary"
          disabled={busy}
        >
          {busy ? "Signing in…" : "Sign in securely"}
        </button>
      </form>

      <p className="cc-hint">
        <ShieldCheck size={14} />
        Authorized administrators only.
      </p>

      <Link to="/products">
        ← Back to products
      </Link>
    </div>
  );
}

// ==========================================
// PRODUCT MANAGEMENT
// ==========================================

function ProductManager({ session, onSignOut }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  // null = editor closed
  // { product: null } = add new
  // { product: existingRow } = edit existing
  const [editor, setEditor] = useState(null);

  const [importState, setImportState] = useState(null);

  const requestVersion = useRef(0);
  const mutationLock = useRef(false);

  // ========================================
  // LOAD PRODUCTS + IMPORT STATUS
  // ========================================

  const reload = useCallback(async () => {
    const currentRequest = ++requestVersion.current;

    setLoading(true);
    setError("");

    try {
      const [
        productRows,
        importResult,
      ] = await Promise.all([
        listProducts({ admin: true }),
        getImportStatus(),
      ]);

      if (
        currentRequest !== requestVersion.current
      ) {
        return;
      }

      setProducts(productRows);
      setImportState(importResult);
    } catch (err) {
      if (
        currentRequest === requestVersion.current
      ) {
        setError(
          err?.message || "Could not load products."
        );
      }
    } finally {
      if (
        currentRequest === requestVersion.current
      ) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    reload();

    return () => {
      requestVersion.current += 1;
    };
  }, [reload]);

  // Prevent duplicate save/delete/import requests.
  async function runAction(action) {
    if (mutationLock.current) return;

    mutationLock.current = true;

    setBusy(true);
    setError("");
    setNotice("");

    try {
      await action();
    } catch (err) {
      setError(
        err?.message ||
          "The action could not be completed. Please try again."
      );
    } finally {
      mutationLock.current = false;
      setBusy(false);
    }
  }

  // ========================================
  // PRODUCT ACTIONS
  // ========================================

  function openEditor(product = null) {
    setError("");
    setNotice("");
    setEditor({ product });
  }

  function handleSave(value) {
    if (!editor) return;

    const original = editor.product;

    runAction(async () => {
      await saveProduct(value, original);

      setEditor(null);

      setNotice(
        original
          ? "Product successfully updated."
          : "New product successfully added."
      );

      await reload();
    });
  }

  function handleVisibility(product) {
    runAction(async () => {
      await saveProduct(
        { visible: !product.visible },
        product
      );

      setNotice(
        product.visible
          ? "Product is now hidden from the website."
          : "Product is now visible on the website."
      );

      await reload();
    });
  }

  function handleDelete(product) {
    const confirmed = window.confirm(
      `Permanently delete “${product.name}”?\n\n` +
        "This cannot be undone. To remove it temporarily, " +
        "use the Hide option instead."
    );

    if (!confirmed) return;

    runAction(async () => {
      await deleteProduct(product);

      setNotice("Product permanently deleted.");

      await reload();
    });
  }

  function handleImport() {
    const confirmed = window.confirm(
      `Import ${legacyProductCount} existing products into the database?\n\n` +
        "This is a one-time import. Existing products with " +
        "matching IDs will not be overwritten."
    );

    if (!confirmed) return;

    runAction(async () => {
      const { imported } = await importLegacyProducts(
        getLegacyImportRows()
      );

      setNotice(
        `${imported} products successfully imported.`
      );

      await reload();
    });
  }

  function handleSignOut() {
    onSignOut();
  }

  // ========================================
  // FILTERS AND PAGINATION
  // ========================================

  const categories = [
    ...new Set(
      products.map((product) => product.category)
    ),
  ].sort();

  const searchValue = search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      !category || product.category === category;

    let matchesStatus = true;

    if (status === "visible") {
      matchesStatus = product.visible;
    } else if (status === "hidden") {
      matchesStatus = !product.visible;
    } else if (status === "out") {
      matchesStatus = product.quantity === 0;
    }

    const searchableText = [
      product.id,
      product.name,
      product.brand,
      product.category,
    ]
      .join(" ")
      .toLowerCase();

    return (
      matchesCategory &&
      matchesStatus &&
      searchableText.includes(searchValue)
    );
  });

  const pageSize = 20;

  const pageCount = Math.max(
    1,
    Math.ceil(filtered.length / pageSize)
  );

  const currentPage = Math.min(page, pageCount);

  const visibleRows = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function changeFilter(setter) {
    return (event) => {
      setter(event.target.value);
      setPage(1);
    };
  }

  const stats = [
    [
      "Total products",
      products.length,
      "Everything in your catalog",
    ],
    [
      "Live on website",
      products.filter((p) => p.visible).length,
      "Visible to all visitors",
    ],
    [
      "Hidden products",
      products.filter((p) => !p.visible).length,
      "Saved, but not published",
    ],
    [
      "Out of stock",
      products.filter((p) => p.quantity === 0).length,
      "Across live + hidden products",
    ],
  ];

  // ========================================
  // ADMIN LAYOUT
  // ========================================

  return (
    <div className="cc-shell">
      <aside className="cc-sidebar">
        <Link to="/products" className="cc-wordmark">
          <span className="cc-brand-mark">
            <img src="/favicon.png" alt="" />
          </span>

          <span>
            CORE
            <span>COMPUTER & CCTV</span>
          </span>
        </Link>

        <p className="cc-nav-heading">
          WORKSPACE
        </p>

        <div className="cc-active-nav">
          <Package size={18} />
          Products
          <span>{products.length}</span>
        </div>

        <div className="cc-side-bottom">
          <div className="cc-secure">
            <ShieldCheck size={19} />

            <div>
              Admin workspace
              <small>
                Database-protected access
              </small>
            </div>
          </div>

          <Link to="/products">
            View live catalog
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </aside>

      <div className="cc-main">
        <header className="cc-topbar">
          <span>
            Workspace{" "}
            <span className="cc-muted">
              / Product catalog
            </span>
          </span>

          <div>
            <span
              className="cc-account"
              title={session.user.email}
            >
              {session.user.email}
            </span>

            <button
              type="button"
              className="cc-button"
              onClick={handleSignOut}
              disabled={busy || Boolean(editor)}
            >
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        </header>

        <main className="cc-content">
          <div className="cc-title-row">
            <div>
              <p className="cc-eyebrow">
                INVENTORY / PRODUCTS
              </p>

              <h1>
                Your products
                <span className="cc-title-dot">.</span>
              </h1>

              <p className="cc-muted">
                Add and update products, and control which
                products are shown on the website.
              </p>
            </div>

            <button
              type="button"
              className="cc-button primary"
              disabled={busy || loading}
              onClick={() => openEditor()}
            >
              <Plus size={18} />
              Add product
            </button>
          </div>

          <div className="cc-stats">
            {stats.map(([label, count, hint]) => (
              <div key={label}>
                <p>{label}</p>
                <strong>{count}</strong>
                <small>{hint}</small>
              </div>
            ))}
          </div>

          {error && (
            <div
              className="cc-notice error"
              role="alert"
            >
              {error}

              <button
                type="button"
                onClick={reload}
                disabled={busy || loading}
              >
                Refresh
              </button>
            </div>
          )}

          {notice && (
            <div
              className="cc-notice success"
              role="status"
            >
              {notice}
            </div>
          )}

          {importState &&
            !importState.completed_at && (
              <div className="cc-import">
                <div>
                  <strong>
                    Bring your existing products along.
                  </strong>

                  <p>
                    Import {legacyProductCount} products
                    from products.js, including their
                    existing photos. One-time setup.
                  </p>
                </div>

                <button
                  type="button"
                  className="cc-button"
                  onClick={handleImport}
                  disabled={busy || loading}
                >
                  Import existing products
                </button>
              </div>
            )}

          <section className="cc-catalog">
            <div className="cc-toolbar">
              <div className="cc-search">
                <Search size={17} />

                <input
                  type="search"
                  aria-label="Search products"
                  placeholder="Search name, brand or ID…"
                  value={search}
                  onChange={changeFilter(setSearch)}
                />
              </div>

              <div className="cc-filter-controls">
                <select
                  aria-label="Filter by category"
                  value={category}
                  onChange={changeFilter(setCategory)}
                >
                  <option value="">
                    All categories
                  </option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by status"
                  value={status}
                  onChange={changeFilter(setStatus)}
                >
                  <option value="">All statuses</option>
                  <option value="visible">Visible</option>
                  <option value="hidden">Hidden</option>
                  <option value="out">Out of stock</option>
                </select>

                <button
                  type="button"
                  className="cc-button"
                  aria-label="Refresh products"
                  onClick={reload}
                  disabled={busy || loading}
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            </div>

            <div
              className="cc-table-scroll"
              aria-busy={loading}
            >
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Visibility</th>
                    <th className="cc-align-right">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="cc-empty"
                      >
                        Loading products…
                      </td>
                    </tr>
                  ) : visibleRows.length > 0 ? (
                    visibleRows.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="cc-product-cell">
                            <img
                              src={resolveProductImage(
                                product.image
                              )}
                              alt=""
                              loading="lazy"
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

                            <div>
                              <strong>
                                {product.name}
                              </strong>

                              <small>
                                {product.brand}
                                <span>·</span>
                                #{product.id}
                              </small>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className="cc-category">
                            {product.category}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`cc-stock ${
                              product.quantity === 0
                                ? "out"
                                : ""
                            }`}
                          >
                            <i />

                            {product.quantity === 0
                              ? "Out of stock"
                              : `${product.quantity} ${product.unit}`}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`cc-pill ${
                              product.visible
                                ? "green"
                                : "gray"
                            }`}
                          >
                            {product.visible
                              ? "Visible"
                              : "Hidden"}
                          </span>
                        </td>

                        <td>
                          <div className="cc-actions">
                            <button
                              type="button"
                              className="cc-icon"
                              title="Edit product"
                              aria-label={`Edit ${product.name}`}
                              disabled={busy}
                              onClick={() =>
                                openEditor(product)
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              className="cc-icon"
                              title={
                                product.visible
                                  ? "Hide product"
                                  : "Show product"
                              }
                              aria-label={`${
                                product.visible
                                  ? "Hide"
                                  : "Show"
                              } ${product.name}`}
                              disabled={busy}
                              onClick={() =>
                                handleVisibility(product)
                              }
                            >
                              {product.visible ? (
                                <Eye size={17} />
                              ) : (
                                <EyeOff size={17} />
                              )}
                            </button>

                            <button
                              type="button"
                              className="cc-icon danger"
                              title="Delete product"
                              aria-label={`Delete ${product.name}`}
                              disabled={busy}
                              onClick={() =>
                                handleDelete(product)
                              }
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="cc-empty"
                      >
                        <Package size={32} />

                        <h3>
                          {error
                            ? "Catalog unavailable"
                            : products.length
                              ? "No matching products"
                              : "Your catalog starts here"}
                        </h3>

                        <p>
                          {error
                            ? "Resolve the error and refresh."
                            : products.length
                              ? "Try changing your search or filters."
                              : "Import existing products or add a new product."}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <footer className="cc-pagination">
              <span>
                {filtered.length} products · Page{" "}
                {currentPage} of {pageCount}
              </span>

              <div>
                <button
                  type="button"
                  className="cc-button"
                  disabled={
                    loading || currentPage <= 1
                  }
                  onClick={() =>
                    setPage(currentPage - 1)
                  }
                >
                  Previous
                </button>

                <button
                  type="button"
                  className="cc-button"
                  disabled={
                    loading ||
                    currentPage >= pageCount
                  }
                  onClick={() =>
                    setPage(currentPage + 1)
                  }
                >
                  Next
                </button>
              </div>
            </footer>
          </section>

          <p className="cc-footnote">
            <ShieldCheck size={14} />

            Changes are saved to the database.
            The public catalog refreshes on page load,
            when the tab regains focus, and about
            every 60 seconds.
          </p>
        </main>
      </div>

      {editor && (
        <ProductEditor
          key={editor.product?.id ?? "new"}
          product={editor.product}
          categories={categories}
          busy={busy}
          error={error}
          onSave={handleSave}
          onClose={() => setEditor(null)}
        />
      )}
    </div>
  );
}

// ==========================================
// MAIN PAGE: CONFIG + AUTHORIZATION
// ==========================================

export default function AdminProducts() {
  const {
    user,
    loading,
    error,
    login,
    logout,
  } = useAdminSession();

  const session = user ? { user } : null;

  let content;

  if (loading) {
    content = (
      <div className="cc-login" role="status">
        Checking secure admin access…
      </div>
    );
  } else if (!session) {
    content = (
      <AdminLogin initialError={error} onLogin={login} />
    );
  } else {
    content = (
      <ProductManager
        key={session.user.id}
        session={session}
        onSignOut={logout}
      />
    );
  }

  return (
    <div className="cc-admin">
      <Helmet>
        <title>
          Product Admin | Core Computer & CCTV
        </title>

        <meta
          name="robots"
          content="noindex,nofollow"
        />
      </Helmet>

      {content}
    </div>
  );
}