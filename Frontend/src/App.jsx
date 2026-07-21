import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { StockProvider } from "./context/StockContext";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import ProductsPage from "./components/ProductsPage";
import SparePartsPage from "./components/SparePartsPage";
import HistoryPage from "./components/HistoryPage";
import "./App.css";

function App() {
  return (
    <StockProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route
              path="/spare-parts/:carModelId"
              element={<SparePartsPage />}
            />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </main>
      </Router>
    </StockProvider>
  );
}

export default App;
