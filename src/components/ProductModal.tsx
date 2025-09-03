import React, { useEffect, useState } from "react";
import { Product } from "../types/Product";
import styles from "../styles/ProductModal.module.css";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (p: Omit<Product, "createdAt">) => void;
  product: Product | null;
};

type FormState = {
  id?: number;
  name: string;
  price: string;
  category: string;
  stock: string;
  description?: string;
};

const ProductModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onSave,
  product,
}) => {
  const [form, setForm] = useState<FormState>({
    name: "",
    price: "",
    category: "",
    stock: "0",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setForm({
        id: product.id,
        name: product.name,
        price: String(product.price),
        category: product.category,
        stock: String(product.stock ?? 0),
        description: product.description ?? "",
      });
      setErrors({});
    } else {
      setForm({
        name: "",
        price: "",
        category: "",
        stock: "0",
        description: "",
      });
      setErrors({});
    }
  }, [product, isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.category.trim()) e.category = "Category is required";
    if (
      !form.price.trim() ||
      isNaN(Number(form.price)) ||
      Number(form.price) < 0
    )
      e.price = "Valid price required";
    if (
      form.stock.trim() === "" ||
      isNaN(Number(form.stock)) ||
      Number(form.stock) < 0
    )
      e.stock = "Valid stock required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    onSave({
      id: form.id,
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      stock: Number(form.stock),
      description: form.description?.trim(),
    } as Omit<Product, "createdAt">);
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <header className={styles.header}>
          <h3>{product ? "Edit Product" : "Add Product"}</h3>
          <button onClick={onClose} className={styles.close}>
            ✕
          </button>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Name *
            <input
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            />
            {errors.name && <div className={styles.err}>{errors.name}</div>}
          </label>

          <label>
            Price (Rs.) *
            <input
              value={form.price}
              onChange={(e) =>
                setForm((s) => ({ ...s, price: e.target.value }))
              }
            />
            {errors.price && <div className={styles.err}>{errors.price}</div>}
          </label>

          <label>
            Category *
            <input
              value={form.category}
              onChange={(e) =>
                setForm((s) => ({ ...s, category: e.target.value }))
              }
            />
            {errors.category && (
              <div className={styles.err}>{errors.category}</div>
            )}
          </label>

          <label>
            Stock
            <input
              value={form.stock}
              onChange={(e) =>
                setForm((s) => ({ ...s, stock: e.target.value }))
              }
            />
            {errors.stock && <div className={styles.err}>{errors.stock}</div>}
          </label>

          <label>
            Description
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((s) => ({ ...s, description: e.target.value }))
              }
            />
          </label>

          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.cancel}>
              Cancel
            </button>
            <button type="submit" className={styles.save}>
              {product ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
