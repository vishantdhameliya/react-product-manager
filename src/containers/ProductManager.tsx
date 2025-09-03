import React, { useEffect, useMemo, useState } from "react";
import rawProducts from "../data/products.json";
import { Product } from "../types/Product";
import ProductTable from "../components/ProductTable";
import ProductGrid from "../components/ProductGrid";
import ProductModal from "../components/ProductModal";
import Pagination from "../components/Pagination";
import ViewToggle from "../components/ViewToggle";
import { debounce } from "../utils/debounce";
import { FaPlus } from "react-icons/fa";

const ITEMS_PER_PAGE = 10;

type ViewType = "grid" | "list";

const ProductManager: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [view, setView] = useState<ViewType>(() => {
    return (localStorage.getItem("product_view") as ViewType) || "grid";
  });
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    setProducts((rawProducts as Product[]).map((p) => ({ ...p })));
  }, []);

  useEffect(() => {
    localStorage.setItem("product_view", view);
  }, [view]);

  const handleSearch = (value: string) => {
    setPage(1);
    setQuery(value);
  };
  const debouncedSearch = useMemo(() => debounce(handleSearch, 500), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, page]);

  const openAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };
  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setModalOpen(true);
  };

  const onSave = (
    payload: Omit<Product, "id" | "createdAt"> & { id?: number }
  ) => {
    if (payload.id != null) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === payload.id ? { ...item, ...payload } : item
        )
      );
    } else {
      const nextId = Math.max(0, ...products.map((p) => p.id)) + 1;
      const newProduct: Product = {
        ...(payload as Product),
        id: nextId,
        createdAt: new Date().toISOString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setPage(1);
    setModalOpen(false);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 12,
          alignItems: "center",
        }}
      >
        <div style={{ flex: 1 }}>
          <input
            placeholder="Search products by name..."
            onChange={(e) => debouncedSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 24px",
              borderRadius: 8,
              border: "1px solid #d1d5db",
            }}
          />
        </div>

        <ViewToggle view={view} onChange={(v) => setView(v)} />

        <button
          onClick={openAddModal}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            fontWeight: "bolder",
          }}
        >
          <FaPlus style={{ marginRight: 5 }} /> Add Product
        </button>
      </div>

      <div>
        {view === "list" ? (
          <ProductTable products={paginated} onEdit={openEditModal} />
        ) : (
          <ProductGrid products={paginated} onEdit={openEditModal} />
        )}
      </div>

      <div style={{ marginTop: 14 }}>
        <Pagination
          current={page}
          total={pageCount}
          onPageChange={(p) => setPage(p)}
        />
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSave={onSave}
        product={editingProduct}
      />
    </div>
  );
};

export default ProductManager;
