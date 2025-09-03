import React from "react";
import styles from "../styles/Pagination.module.css";

type Props = {
  current: number;
  total: number;
  onPageChange: (p: number) => void;
};

const Pagination: React.FC<Props> = ({ current, total, onPageChange }) => {
  if (total <= 1) return null;
  const pages = [];
  for (let i = 1; i <= total; i++) pages.push(i);

  return (
    <div className={styles.wrap}>
      <button
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
      >
        Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          className={p === current ? styles.active : ""}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        disabled={current === total}
        onClick={() => onPageChange(current + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
