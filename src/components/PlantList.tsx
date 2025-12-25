import React from "react";
import type { Plant } from "../types";

type Props = {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (plant: Plant) => void;
};

const difficultyBadge = (difficulty: string) => (
  <span
    className={`badge me-2 ${
      difficulty === "Easy"
        ? "bg-light text-success"
        : difficulty === "Medium"
        ? "bg-warning text-dark"
        : "bg-danger"
    }`}
  >
    {difficulty}
  </span>
);


const rarityBadge = (rarity?: string) =>
  rarity ? (
    <span
      className={`badge ${
        rarity === "Common"
          ? "bg-info"
          : rarity === "Uncommon"
          ? "bg-primary"
          : "bg-secondary"
      }`}
    >
      {rarity}
    </span>
  ) : null;

export const PlantList: React.FC<Props> = ({
  plants,
  selectedId,
  onSelect,
}) => (
  <ul className="list-group mb-3">
    {plants.map((plant) => (
      <li
        key={plant.id}
        className={
          "list-group-item d-flex justify-content-between align-items-center py-2 " +
          (selectedId === plant.id ? "bg-success text-white" : "")
        }
        style={{ cursor: "pointer" }}
        onClick={() => onSelect(plant)}
      >

        <div>
          <b>{plant.name}</b>
          <br />
          <span className={selectedId === plant.id ? "text-white-50" : "text-muted"}>
            {plant.scientific}
          </span>
        </div>

        <div>
          {difficultyBadge(plant.difficulty)}
          {rarityBadge(plant.rarity)}
        </div>
      </li>

    ))}
  </ul>
);
