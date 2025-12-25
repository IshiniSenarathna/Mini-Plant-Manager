import React, { useState, type FormEvent } from "react";
import type { Plant, Difficulty, Rarity, Light, Water } from "../types";


type Props = {
  onAdd: (plant: Omit<Plant, "id">) => void;
};

const defaultDifficulty: Difficulty = "Easy";
const defaultLight: Light = "Medium";
const defaultWater: Water = "Moderate";
const defaultRarity: Rarity = "Common";

export const PlantForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [scientific, setScientific] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>(defaultDifficulty);
  const [light, setLight] = useState<Light>(defaultLight);
  const [water, setWater] = useState<Water>(defaultWater);
  const [rarity, setRarity] = useState<Rarity>(defaultRarity);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Plant name is required");
      return;
    }

    onAdd({
      name: name.trim(),
      scientific: scientific.trim(),
      difficulty,
      light,
      water,
      rarity,
      description: description.trim(),
    });

    // reset
    setName("");
    setScientific("");
    setDifficulty(defaultDifficulty);
    setLight(defaultLight);
    setWater(defaultWater);
    setRarity(defaultRarity);
    setDescription("");
  };

  const handleClear = () => {
    setName("");
    setScientific("");
    setDifficulty(defaultDifficulty);
    setLight(defaultLight);
    setWater(defaultWater);
    setRarity(defaultRarity);
    setDescription("");
  };

  return (
    <form className="mb-3 text-start" onSubmit={handleSubmit}>
      <h4 className="mb-3">Add New Plant</h4>

      <div className="row mb-2">
        <div className="col">
          <input
            type="text"
            className="form-control"
            placeholder="Plant name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col">
          <input
            type="text"
            className="form-control"
            placeholder="Scientific name"
            value={scientific}
            onChange={(e) => setScientific(e.target.value)}
          />
        </div>
      </div>

      <div className="row mb-2">
        <div className="col">
          <select
            className="form-select"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
        <div className="col">
          <select
            className="form-select"
            value={light}
            onChange={(e) => setLight(e.target.value as Light)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>Bright</option>
          </select>
        </div>
        <div className="col">
          <select
            className="form-select"
            value={water}
            onChange={(e) => setWater(e.target.value as Water)}
          >
            <option>Low</option>
            <option>Moderate</option>
            <option>Frequent</option>
          </select>
        </div>
      </div>

      <div className="mb-2">
        <select
          className="form-select"
          value={rarity}
          onChange={(e) => setRarity(e.target.value as Rarity)}
        >
          <option>Common</option>
          <option>Uncommon</option>
          <option>Rare</option>
        </select>
      </div>

      <textarea
        className="form-control mb-2"
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="btn btn-primary me-2" type="submit">
        Add Plant
      </button>
      <button
        className="btn btn-secondary"
        type="button"
        onClick={handleClear}
      >
        Clear
      </button>
    </form>
  );
};
