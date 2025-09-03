import React from "react";
import { Product } from "../types/Product";
import styles from "../styles/ProductTable.module.css";
import { MdOutlineCurrencyRupee } from "react-icons/md";

type Props = {
  products: Product[];
  onEdit: (p: Product) => void;
};

const ProductTable: React.FC<Props> = ({ products, onEdit }) => {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th style={{ width: 110 }}>Category</th>
            <th style={{ width: 110 }}>Price</th>
            <th style={{ width: 80 }}>Stock</th>
            <th style={{ width: 140 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                <div className={styles.title}>{p.name}</div>
                <div className={styles.desc}>{p.description}</div>
              </td>
              <td>{p.category}</td>
              <td style={{ display: "flex", alignItems: "center" }}>
                <MdOutlineCurrencyRupee />
                {p.price}
              </td>
              <td>{p.stock}</td>
              <td>
                <button className={styles.editBtn} onClick={() => onEdit(p)}>
                  Edit
                </button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td
                colSpan={5}
                style={{ textAlign: "center", padding: 20, color: "#6b7280" }}
              >
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
