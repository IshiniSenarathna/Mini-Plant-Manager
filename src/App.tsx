import React, { useMemo, useState } from "react";
import type { Plant } from "./types";
import { PlantList } from "./components/PlantList";
import { PlantCard } from "./components/PlantCard";
import { PlantForm } from "./components/PlantForm";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import PeopleDropdown from "./components/PeopleDropdown";

type Props = { initialPlants: Plant[] };

export const App: React.FC<Props> = ({ initialPlants }) => {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(
    initialPlants[0] ?? null
  );
  const [searchText, setSearchText] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<
    "All" | "Easy" | "Medium" | "Hard"
  >("All");
  const [successMessage, setSuccessMessage] = useState("");

  const handleAdd = (plantWithoutId: Omit<Plant, "id">) => {
    const newId =
      plants.length > 0 ? Math.max(...plants.map((p) => p.id)) + 1 : 1;
    const newPlant: Plant = { id: newId, ...plantWithoutId };
    setPlants((prev) => [...prev, newPlant]);
    setSelectedPlant(newPlant);
    setSuccessMessage(`Added ${newPlant.name}`);
    setTimeout(() => setSuccessMessage(""), 2500);
  };

  const handleDelete = (id: number) => {
    setPlants((prev) => prev.filter((p) => p.id !== id));
    if (selectedPlant?.id === id) {
      setSelectedPlant(null);
    }
  };

  const handleResetFilters = () => {
    setSearchText("");
    setDifficultyFilter("All");
  };

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      const matchName = plant.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchDifficulty =
        difficultyFilter === "All" || plant.difficulty === difficultyFilter;
      return matchName && matchDifficulty;
    });
  }, [plants, searchText, difficultyFilter]);

  return (
    <div className="d-flex flex-column min-vh-100 text-start">
      <Header />

      <Banner>
        <h2 className="display-5 fw-semibold mb-1">
          <span className="position-relative d-inline-block text-padding pb-2 px-5">
            Welcome to Your Mini Nursery
            <span
              className="position-absolute "
              style={{
                left: 55,

                bottom: 2,
                width: 80,          // length of the green line
                height: 4,
                backgroundColor: "#198754",
                borderRadius: 999,
              }}
            />
          </span>
        </h2>

        <p className="text-muted mb-0 text-padding px-5">
          Manage your plant collection efficiently and effortlessly.
        </p>
      </Banner>



      <main className="container mb-4 flex-grow-1">
        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}

        <div className="row g-4">
          {/* LEFT COLUMN */}
          <div className="col-md-4">
            <input
              className="form-control mb-2"
              placeholder="Search plants..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <PlantList
              plants={filteredPlants}
              selectedId={selectedPlant?.id ?? null}
              onSelect={(plant) => setSelectedPlant(plant)}
            />

            <PeopleDropdown />

            <select
              className="form-select mt-2"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as any)}
            >
              <option value="All">All difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button
              className="btn btn-secondary w-100 mt-2"
              type="button"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>

          </div>

          {/* RIGHT COLUMN */}
          <div className="col-md-8">
            <PlantForm onAdd={handleAdd} />
            <PlantCard plant={selectedPlant} onDelete={handleDelete} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
