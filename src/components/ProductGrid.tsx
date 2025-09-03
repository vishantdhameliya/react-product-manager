import React from "react";
import { Product } from "../types/Product";
import styles from "../styles/ProductGrid.module.css";
import { MdOutlineCurrencyRupee } from "react-icons/md";

type Props = {
  products: Product[];
  onEdit: (p: Product) => void;
};

const ProductGrid: React.FC<Props> = ({ products, onEdit }) => {
  return (
    <div className={styles.grid}>
      {products.map((p) => (
        <div className={styles.card} key={p.id}>
          <div className={styles.header}>
            <div className={styles.name}>{p.name}</div>
            <div className={styles.price}>
              <MdOutlineCurrencyRupee />
              {p.price}
            </div>
          </div>
          <div className={styles.body}>
            <div className={styles.category}>{p.category}</div>
            <div className={styles.desc}>{p.description}</div>
          </div>
          <div className={styles.footer}>
            <div>Stock: {p.stock}</div>
            <div className={styles.actions}>
              <button className={styles.edit} onClick={() => onEdit(p)}>
                Edit
              </button>
            </div>
          </div>
        </div>
      ))}
      {products.length === 0 && (
        <div style={{ color: "#6b7280" }}>No products found</div>
      )}
    </div>
  );
};

export default ProductGrid;
