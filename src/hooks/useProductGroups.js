// src/hooks/useProductGroups.js

import { useMemo } from "react";

import useProducts from "./useProducts.js";

// Match the existing keys used in your products.js.
const CATEGORY_KEYS = new Map([
  ["Adapter", "adapter"],
  ["Battery", "battery"],
  ["CCTV", "cctv"],
  ["Graphics Card", "graphicsCard"],
  ["Keyboard", "keyboard"],
  ["Monitor", "monitor"],
  ["Motherboard", "motherboard"],
  ["Mouse", "mouse"],
  ["Processor", "processor"],
  ["RAM", "ram"],
  ["Router", "router"],
  ["SSD", "ssd"],
  ["Storage", "storage"],
]);

export default function useProductGroups() {
  const {
    products: allProducts,
    loading,
    error,
    refresh,
  } = useProducts();

  const products = useMemo(() => {
    // A dictionary without inherited keys.
    const grouped = Object.create(null);

    // Keep all existing category keys available,
    // even while loading or when a category is empty.
    for (const key of CATEGORY_KEYS.values()) {
      grouped[key] = [];
    }

    for (const product of allProducts) {
      const key =
        CATEGORY_KEYS.get(product.category) ??
        product.category;

      if (!grouped[key]) {
        grouped[key] = [];
      }

      grouped[key].push(product);
    }

    return grouped;
  }, [allProducts]);

  return {
    // Category-wise database products:
    // products.adapter, products.cctv, etc.
    products,

    // All visible products as one array.
    allProducts,

    loading,
    error,
    refresh,
  };
}