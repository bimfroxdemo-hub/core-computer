// src/hooks/useProducts.js

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  listProducts,
  publicProduct,
} from "../lib/productApi.js";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ignore outdated requests and updates after unmount.
  const requestVersion = useRef(0);

  const refresh = useCallback(async () => {
    const currentRequest = ++requestVersion.current;

    try {
      const rows = await listProducts();

      if (currentRequest !== requestVersion.current) {
        return;
      }

      setProducts(rows.map(publicProduct));
      setError("");
    } catch (err) {
      if (currentRequest !== requestVersion.current) {
        return;
      }

      const message =
        err?.message ||
        "Could not load products. Please try again.";

      // Log selected diagnostic fields, not credentials/session data.
      console.error(
        "PRODUCT_DATABASE_ERROR",
        JSON.stringify(
          {
            message,
            code: err?.code ?? null,
            details: err?.details ?? null,
            hint: err?.hint ?? null,
          },
          null,
          2
        )
      );

      setError(message);

      // Keep the last successfully loaded products.
      // Do not fall back to static data: hidden/deleted
      // products could otherwise reappear.
    } finally {
      if (currentRequest === requestVersion.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    refresh();

    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") {
        refresh();
      }
    };

    const timer = window.setInterval(
      refreshIfVisible,
      60_000
    );

    window.addEventListener(
      "focus",
      refreshIfVisible
    );

    document.addEventListener(
      "visibilitychange",
      refreshIfVisible
    );

    return () => {
      requestVersion.current += 1;

      window.clearInterval(timer);

      window.removeEventListener(
        "focus",
        refreshIfVisible
      );

      document.removeEventListener(
        "visibilitychange",
        refreshIfVisible
      );
    };
  }, [refresh]);

  return {
    products,
    loading,
    error,
    refresh,
  };
}