import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProductsPage.css";

const ProductsPage = () => {
  const navigate = useNavigate();

  const [carModels, setCarModels] = useState([]);
  const [selectedCarModel, setSelectedCarModel] = useState(null);

  useEffect(() => {
    fetchCarModels();
  }, []);

  const fetchCarModels = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/car-models");
      const result = await response.json();

      if (result.success) {
        // Group rows by carModel
        const grouped = {};

        result.data.forEach((item) => {
          if (!grouped[item.carModel]) {
            grouped[item.carModel] = {
              id: item.id,
              name: item.carModel,
              years: [],
            };
          }

          if (item.year) {
            grouped[item.carModel].years.push(item.year);
          }
        });

        const formatted = Object.values(grouped).map((model) => ({
          ...model,
          years: model.years.length ? model.years : null,
        }));

        setCarModels(formatted);
      }
    } catch (error) {
      console.error("Error fetching car models:", error);
    }
  };

  const handleCarModelClick = (model) => {
    if (model.years) {
      setSelectedCarModel(model);
    } else {
      navigate(`/spare-parts/${model.id}`);
    }
  };

  const handleYearSelect = (year) => {
    navigate(`/spare-parts/${selectedCarModel.id}-${year}`);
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

      {selectedCarModel && (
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
      )}

      <div className="car-models-grid">
        {carModels.map((model) => (
          <div
            key={model.id}
            className="car-model-card"
            onClick={() => handleCarModelClick(model)}
          >
            <p>{model.name}</p>

            {model.years && (
              <span className="year-badge">
                Select Year
              </span>
            )}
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