import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StockContext } from "../context/StockContext";
import "../styles/HistoryPage.css";

const HistoryPage = () => {
  const navigate = useNavigate();
  const { history, getHistoryByTimeframe } = useContext(StockContext);
  const [timeframe, setTimeframe] = useState("all");

  const displayedHistory =
    timeframe === "all" ? history : getHistoryByTimeframe(timeframe);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="history-page">
      <h2>Sales History</h2>

      <div className="filter-section">
        <label htmlFor="timeframe-select">Filter by: </label>
        <select
          id="timeframe-select"
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="timeframe-select"
        >
          <option value="all">All Time</option>
          <option value="day">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {displayedHistory.length === 0 ? (
        <div className="no-history">
          <p>No sales records found for the selected timeframe.</p>
        </div>
      ) : (
        <div className="history-list">
          {displayedHistory.map((item) => (
            <div key={item.id} className="history-item">
              <div className="history-info">
                <h4>{item.sparePartName}</h4>
                <p className="car-model">
                  {item.carModel} {item.year}
                </p>
                <p className="sold-date">{formatDate(item.soldDate)}</p>
              </div>
              <div className="quantity-badge">
                <span>{item.quantity} sold</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="history-navigation">
        <button className="back-button" onClick={() => navigate("/products")}>
          ← Back
        </button>
      </div>
    </div>
  );
};

export default HistoryPage;
