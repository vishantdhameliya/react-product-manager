import React from "react";
import styles from "../styles/ViewToggle.module.css";
import { FaThLarge, FaList } from "react-icons/fa";

type Props = {
  view: "grid" | "list";
  onChange: (v: "grid" | "list") => void;
};

const ViewToggle: React.FC<Props> = ({ view, onChange }) => {
  return (
    <div className={styles.toggleWrap}>
      <button
        className={`${styles.btn} ${view === "grid" ? styles.active : ""}`}
        onClick={() => onChange("grid")}
        title="Grid view"
      >
        <FaThLarge />
      </button>
      <button
        className={`${styles.btn} ${view === "list" ? styles.active : ""}`}
        onClick={() => onChange("list")}
        title="List view"
      >
        <FaList />
      </button>
    </div>
  );
};

export default ViewToggle;
