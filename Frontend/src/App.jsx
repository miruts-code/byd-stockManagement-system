import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { StockProvider } from "./context/StockContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import SparePartsPage from "./pages/SparePartsPage";
import HistoryPage from "./pages/HistoryPage";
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
