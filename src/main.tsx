import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { App } from "./App";
import type { Plant } from "./types";

const plants: Plant[] = [
  {
    id: 1,
    name: "Pilea peperomioides",
    scientific: "Pilea peperomioides",
    difficulty: "Easy",
    light: "Bright",
    water: "Moderate",
    rarity: "Uncommon",
    description:
      "Coin-shaped leaves; easy to propagate; prefers bright, indirect light.",
  },
  {
    id: 2,
    name: "String of Hearts",
    scientific: "Ceropegia woodii",
    difficulty: "Medium",
    light: "Bright",
    water: "Moderate",
    rarity: "Rare",
    description:
      "Trailing vines and heart-shaped leaves; needs bright filtered light.",
  },
  {
    id: 3,
    name: "ZZ Plant",
    scientific: "Zamioculcas zamiifolia",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description:
      "Air purifying, thrives on neglect; tolerates low light.",
  },
];

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App initialPlants={plants} />
  </React.StrictMode>
);
