import React from "react";
import ProductManager from "./containers/ProductManager";

const App: React.FC = () => {
  return (
    <div
      style={{
        padding: 70,
        fontFamily: "Inter, Arial, sans-serif",
        background: "#f6f7fb",
        minHeight: "100vh",
      }}
    >
      <header style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0, color: "#1f2937" }}>Product Manager</h1>
      </header>

      <main>
        <ProductManager />
      </main>
    </div>
  );
};

export default App;
