import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation on mount
    setIsVisible(true);
  }, []);

  const handleNextClick = () => {
    navigate("/products");
  };

  return (
    <div className="home-page">
      <div className={`welcome-content ${isVisible ? "fade-in" : ""}`}>
        <h1>Welcome to TMS Import Stock Management System</h1>
        <p>Manage your BYD spare parts inventory efficiently</p>
      </div>
      <button className="next-button" onClick={handleNextClick}>
        Next →
      </button>
    </div>
  );
};

export default HomePage;
