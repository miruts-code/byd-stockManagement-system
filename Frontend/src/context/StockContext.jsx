import React, { createContext, useState, useEffect } from "react";

export const StockContext = createContext();

export const StockProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);
  const [history, setHistory] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedInventory = localStorage.getItem("inventory");
    const savedHistory = localStorage.getItem("history");

    if (savedInventory) {
      setInventory(JSON.parse(savedInventory));
    } else {
      // Initialize all car models with sample data for Seagull 2024
      const initialInventory = [
        {
          id: "seagull-2024",
          carModel: "Byd Seagull",
          year: "2024",
          spareParts: [
            { id: "sp-1", name: "Oil Filter", quantity: 50 },
            { id: "sp-2", name: "Air Filter", quantity: 30 },
            { id: "sp-3", name: "Spark Plugs (Set)", quantity: 15 },
          ],
        },
        {
          id: "seagull-2025",
          carModel: "Byd Seagull",
          year: "2025",
          spareParts: [],
        },
        { id: "e2", carModel: "Byd E2", year: null, spareParts: [] },
        {
          id: "song-plus-2024",
          carModel: "Byd Song Plus",
          year: "2024",
          spareParts: [],
        },
        {
          id: "song-plus-2025",
          carModel: "Byd Song Plus",
          year: "2025",
          spareParts: [],
        },
        {
          id: "yuan-up-2024",
          carModel: "Byd Yuan Up",
          year: "2024",
          spareParts: [],
        },
        {
          id: "yuan-up-2025",
          carModel: "Byd Yuan Up",
          year: "2025",
          spareParts: [],
        },
        {
          id: "yuan-plus",
          carModel: "Byd Yuan Plus",
          year: null,
          spareParts: [],
        },
        {
          id: "selion-06",
          carModel: "Byd Selion 06",
          year: null,
          spareParts: [],
        },
        { id: "id4", carModel: "I'D4", year: null, spareParts: [] },
        { id: "id6", carModel: "I'D6", year: null, spareParts: [] },
        {
          id: "changan-e-star",
          carModel: "Changan E-Star",
          year: null,
          spareParts: [],
        },
        { id: "bz3x", carModel: "BZ3X", year: null, spareParts: [] },
        { id: "bz4x", carModel: "BZ4X", year: null, spareParts: [] },
        { id: "neta-u", carModel: "Neta U", year: null, spareParts: [] },
        { id: "neta-aya", carModel: "Neta Aya", year: null, spareParts: [] },
        {
          id: "jetour-x70-plus",
          carModel: "Jetour X70 Plus",
          year: null,
          spareParts: [],
        },
        { id: "leopard-3", carModel: "Leopard 3", year: null, spareParts: [] },
        { id: "leopard-4", carModel: "Leopard 4", year: null, spareParts: [] },
        { id: "leopard-8", carModel: "Leopard 8", year: null, spareParts: [] },
      ];
      setInventory(initialInventory);
      localStorage.setItem("inventory", JSON.stringify(initialInventory));
    }

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save inventory to localStorage whenever it changes
  useEffect(() => {
    if (inventory.length > 0) {
      localStorage.setItem("inventory", JSON.stringify(inventory));
    }
  }, [inventory]);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  const addSparePartQuantity = (carModelId, sparePartId, quantity) => {
    setInventory((prevInventory) =>
      prevInventory.map((model) => {
        if (model.id === carModelId) {
          return {
            ...model,
            spareParts: model.spareParts.map((part) => {
              if (part.id === sparePartId) {
                return { ...part, quantity: part.quantity + quantity };
              }
              return part;
            }),
          };
        }
        return model;
      }),
    );
  };

  const sellSparePartQuantity = (carModelId, sparePartId, quantity) => {
    setInventory((prevInventory) =>
      prevInventory.map((model) => {
        if (model.id === carModelId) {
          return {
            ...model,
            spareParts: model.spareParts.map((part) => {
              if (part.id === sparePartId && part.quantity > 0) {
                const actualQuantitySold = Math.min(quantity, part.quantity);
                // Add to history
                setHistory((prevHistory) => [
                  ...prevHistory,
                  {
                    id: Date.now(),
                    carModel: model.carModel,
                    year: model.year,
                    sparePartName: part.name,
                    quantity: actualQuantitySold,
                    soldDate: new Date().toISOString(),
                  },
                ]);
                return {
                  ...part,
                  quantity: part.quantity - actualQuantitySold,
                };
              }
              return part;
            }),
          };
        }
        return model;
      }),
    );
  };

  const deleteSparepart = (carModelId, sparePartId) => {
    setInventory((prevInventory) =>
      prevInventory.map((model) => {
        if (model.id === carModelId) {
          return {
            ...model,
            spareParts: model.spareParts.filter(
              (part) => part.id !== sparePartId,
            ),
          };
        }
        return model;
      }),
    );
  };

  const addNewSparepart = (carModelId, name, quantity) => {
    setInventory((prevInventory) =>
      prevInventory.map((model) => {
        if (model.id === carModelId) {
          const newPart = {
            id: `sp-${Date.now()}`,
            name: name,
            quantity: quantity,
          };
          return {
            ...model,
            spareParts: [...model.spareParts, newPart],
          };
        }
        return model;
      }),
    );
  };

  const getCarModelById = (carModelId) => {
    return inventory.find((model) => model.id === carModelId);
  };

  const getAllCarModels = () => {
    return inventory;
  };

  const getHistoryByTimeframe = (timeframe) => {
    const now = new Date();
    return history.filter((item) => {
      const itemDate = new Date(item.soldDate);
      const diffTime = now - itemDate;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);

      if (timeframe === "day") return diffDays <= 1;
      if (timeframe === "week") return diffDays <= 7;
      if (timeframe === "month") return diffDays <= 30;
      if (timeframe === "year") return diffDays <= 365;
      return true;
    });
  };

  const value = {
    inventory,
    history,
    addSparePartQuantity,
    sellSparePartQuantity,
    deleteSparepart,
    addNewSparepart,
    getCarModelById,
    getAllCarModels,
    getHistoryByTimeframe,
  };

  return (
    <StockContext.Provider value={value}>{children}</StockContext.Provider>
  );
};
