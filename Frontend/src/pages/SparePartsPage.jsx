import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StockContext } from "../context/StockContext";
import "../styles/SparePartsPage.css";

const AddSparePartModal = ({ onClose, onAdd }) => {
  const [quantity, setQuantity] = useState("");

  const handleAdd = () => {
    if (quantity && quantity > 0) {
      onAdd(parseInt(quantity));
      setQuantity("");
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Add Quantity</h3>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity"
          autoFocus
        />
        <div className="modal-buttons">
          <button className="add-modal-btn" onClick={handleAdd}>
            Add
          </button>
          <button className="cancel-modal-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const SellSparePartModal = ({ onClose, onSell, maxQuantity }) => {
  const [quantity, setQuantity] = useState("");

  const handleSell = () => {
    if (quantity && quantity > 0 && quantity <= maxQuantity) {
      onSell(parseInt(quantity));
      setQuantity("");
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Sell Quantity</h3>
        <p>Available: {maxQuantity}</p>
        <input
          type="number"
          min="1"
          max={maxQuantity}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity to sell"
          autoFocus
        />
        <div className="modal-buttons">
          <button className="add-modal-btn" onClick={handleSell}>
            Sell
          </button>
          <button className="cancel-modal-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const AddNewItemModal = ({ onClose, onAddItem }) => {
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");

  const handleAddItem = () => {
    if (itemName && itemQuantity && itemQuantity > 0) {
      onAddItem(itemName, parseInt(itemQuantity));
      setItemName("");
      setItemQuantity("");
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Add New Spare Part</h3>
        <input
          type="text"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="Spare Part Name"
          autoFocus
        />
        <input
          type="number"
          min="1"
          value={itemQuantity}
          onChange={(e) => setItemQuantity(e.target.value)}
          placeholder="Quantity"
        />
        <div className="modal-buttons">
          <button className="add-modal-btn" onClick={handleAddItem}>
            Add Item
          </button>
          <button className="cancel-modal-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const SparePartsPage = () => {
  const { carModelId } = useParams();
  const navigate = useNavigate();
  const {
    getCarModelById,
    addSparePartQuantity,
    sellSparePartQuantity,
    deleteSparepart,
    addNewSparepart,
  } = useContext(StockContext);

  const [activeModal, setActiveModal] = useState(null);
  const [selectedPartId, setSelectedPartId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const carModel = getCarModelById(carModelId);

  if (!carModel) {
    return (
      <div className="spare-parts-page">
        <p>Car model not found. Please go back and select a model.</p>
        <button onClick={() => navigate("/products")}>
          ← Back to Products
        </button>
      </div>
    );
  }

  // Handle empty car model (no spare parts yet)
  const isEmpty = carModel.spareParts.length === 0;

  const handleAddClick = (partId) => {
    setSelectedPartId(partId);
    setActiveModal("add");
  };

  const handleSellClick = (partId) => {
    setSelectedPartId(partId);
    setActiveModal("sell");
  };

  const handleAddNew = () => {
    setActiveModal("addNew");
  };

  const handleDeleteClick = (partId) => {
    setDeleteConfirm(partId);
  };

  const confirmDelete = (partId) => {
    deleteSparepart(carModelId, partId);
    setDeleteConfirm(null);
  };

  const handleAddQuantity = (quantity) => {
    addSparePartQuantity(carModelId, selectedPartId, quantity);
    setActiveModal(null);
  };

  const handleSellQuantity = (quantity) => {
    sellSparePartQuantity(carModelId, selectedPartId, quantity);
    setActiveModal(null);
  };

  const handleAddNewItem = (name, quantity) => {
    addNewSparepart(carModelId, name, quantity);
    setActiveModal(null);
  };

  const currentPart = carModel.spareParts.find((p) => p.id === selectedPartId);
  const maxQuantity = currentPart ? currentPart.quantity : 0;

  return (
    <div className="spare-parts-page">
      <h2>
        {carModel.carModel} {carModel.year}
      </h2>
      <p className="spare-parts-subtitle">Spare Parts Inventory</p>

      {isEmpty ? (
        <div className="empty-state">
          <p className="empty-message">No spare parts added yet</p>
          <p className="empty-submessage">
            Click the button below to add your first spare part
          </p>
        </div>
      ) : null}

      <div className="spare-parts-grid">
        {carModel.spareParts.map((part) => (
          <div key={part.id} className="spare-part-box">
            {/* Delete button in top-right corner */}
            <button
              className="delete-btn-corner"
              onClick={() => handleDeleteClick(part.id)}
              title="Delete this spare part"
            >
              ✕
            </button>

            {deleteConfirm === part.id && (
              <div className="delete-confirmation">
                <p>Delete {part.name}?</p>
                <button
                  className="confirm-delete"
                  onClick={() => confirmDelete(part.id)}
                >
                  Yes, Delete
                </button>
                <button
                  className="cancel-delete"
                  onClick={() => setDeleteConfirm(null)}
                >
                  Cancel
                </button>
              </div>
            )}

            <h3>{part.name}</h3>
            <div className="quantity-display">
              {part.quantity > 0 ? (
                <p className="available">
                  Available: <strong>{part.quantity}</strong>
                </p>
              ) : (
                <p className="soldout">SOLDOUT</p>
              )}
            </div>

            <div className="spare-part-buttons">
              <button
                className="action-button add-btn"
                onClick={() => handleAddClick(part.id)}
              >
                Add
              </button>
              <button
                className={`action-button sell-btn ${part.quantity === 0 ? "disabled" : ""}`}
                onClick={() => handleSellClick(part.id)}
                disabled={part.quantity === 0}
              >
                Sell
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="spare-parts-actions">
        <button className="add-new-item-button" onClick={handleAddNew}>
          + Add New Spare Part
        </button>
      </div>

      <div className="spare-parts-navigation">
        <button className="back-button" onClick={() => navigate("/products")}>
          ← Back
        </button>
      </div>

      {/* Modals */}
      {activeModal === "add" && (
        <AddSparePartModal
          onClose={() => setActiveModal(null)}
          onAdd={handleAddQuantity}
        />
      )}

      {activeModal === "sell" && (
        <SellSparePartModal
          onClose={() => setActiveModal(null)}
          onSell={handleSellQuantity}
          maxQuantity={maxQuantity}
        />
      )}

      {activeModal === "addNew" && (
        <AddNewItemModal
          onClose={() => setActiveModal(null)}
          onAddItem={handleAddNewItem}
        />
      )}
    </div>
  );
};

export default SparePartsPage;
