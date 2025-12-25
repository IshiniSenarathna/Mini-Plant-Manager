import React from "react";
import type { Plant } from "../types";

const icons = {
  light: { Low: "🌤️", Medium: "☀️", Bright: "🌞" },
  water: { Low: "💧", Moderate: "💧💧", Frequent: "💧💧💧" },
};

type Props = {
  plant: Plant | null;
  onDelete: (id: number) => void;
};

export const PlantCard: React.FC<Props> = ({ plant, onDelete }) => {
  if (!plant) {
    return (
      <div className="alert alert-info">
        Select a plant from the list to view details.
      </div>
    );
  }

  const handleView = () => {
    alert(`Viewing details for ${plant.name}`);
  };

  return (
    <div className="card mt-3">
      <div className="card-body text-start">
        <h3 className="card-title" style={{ fontSize: "1.7rem" }}>
          {plant.name}{" "}
          <span className="text-muted">({plant.scientific})</span>
        </h3>
        <p>{plant.description}</p>
        <span className="badge bg-secondary me-2">{plant.difficulty}</span>
        {plant.rarity && (
          <span className="badge bg-warning text-dark">{plant.rarity}</span>
        )}
        <div className="mt-2">
          Light{" "}
          <span>
            {icons.light[plant.light]} {plant.light}
          </span>
          <br />
          Water{" "}
          <span>
            {icons.water[plant.water]} {plant.water}
          </span>
        </div>
        <div className="mt-3">
          <button
            className="btn btn-outline-primary me-2"
            onClick={handleView}
          >
            View Details
          </button>
          <button
            className="btn btn-outline-danger"
            onClick={() => onDelete(plant.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};
