import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProductsPage.css";

const ProductsPage = () => {
  const navigate = useNavigate();
  const [selectedCarModel, setSelectedCarModel] = useState(null);

  const carModels = [
    { id: "seagull", name: "Byd Seagull", years: ["2024", "2025"] },
    { id: "e2", name: "Byd E2", years: null },
    { id: "song-plus", name: "Byd Song Plus", years: ["2024", "2025"] },
    { id: "yuan-up", name: "Byd Yuan Up", years: ["2024", "2025"] },
    { id: "yuan-plus", name: "Byd Yuan Plus", years: null },
    { id: "selion-06", name: "Byd Selion 06", years: null },
    { id: "id4", name: "I'D4", years: null },
    { id: "id6", name: "I'D6", years: null },
    { id: "changan-e-star", name: "Changan E-Star", years: null },
    { id: "bz3x", name: "BZ3X", years: null },
    { id: "bz4x", name: "BZ4X", years: null },
    { id: "neta-u", name: "Neta U", years: null },
    { id: "neta-aya", name: "Neta Aya", years: null },
    { id: "jetour-x70-plus", name: "Jetour X70 Plus", years: null },
    { id: "leopard-3", name: "Leopard 3", years: null },
    { id: "leopard-4", name: "Leopard 4", years: null },
    { id: "leopard-8", name: "Leopard 8", years: null },
  ];

  const handleCarModelClick = (model) => {
    if (model.years) {
      setSelectedCarModel(model);
    } else {
      navigate(`/spare-parts/${model.id}`);
    }
  };

  const handleYearSelect = (year) => {
    const fullId = `${selectedCarModel.id}-${year}`;
    navigate(`/spare-parts/${fullId}`);
  };

  const handleBackClick = () => {
    navigate("/");
  };

  const handleNextClick = () => {
    navigate("/history");
  };

  return (
    <div className="products-page">
      <h2>BYD Car Models & Others</h2>

      {selectedCarModel ? (
        <div className="year-selector-modal">
          <div className="year-selector-content">
            <h3>Select Year for {selectedCarModel.name}</h3>
            <div className="year-buttons">
              {selectedCarModel.years.map((year) => (
                <button
                  key={year}
                  className="year-button"
                  onClick={() => handleYearSelect(year)}
                >
                  {year}
                </button>
              ))}
            </div>
            <button
              className="close-button"
              onClick={() => setSelectedCarModel(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      <div className="car-models-grid">
        {carModels.map((model) => (
          <div
            key={model.id}
            className="car-model-card"
            onClick={() => handleCarModelClick(model)}
          >
            <p>{model.name}</p>
            {model.years && <span className="year-badge">Select Year</span>}
          </div>
        ))}
      </div>

      <div className="products-navigation">
        <button className="back-button" onClick={handleBackClick}>
          ← Back
        </button>
        <button className="next-button1" onClick={handleNextClick}>
          Next →
        </button>
      </div>
    </div>
  );
};

export default ProductsPage;
