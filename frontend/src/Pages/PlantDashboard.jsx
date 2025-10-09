import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AddPlantForm from "../Components/AddPlantForm";

export default function PlantDashboard() {
  const [plants, setPlants] = useState([]);
  const navigate = useNavigate();

  const fetchPlants = async () => {
    try {
      const res = await axios.get("http://localhost:8000/plants/");
      setPlants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchPlants();
  }, []);

  const handlePlantAdded = (newPlant) => {
    setPlants((prev) => [...prev, newPlant]);
  };

  const handleRowClick = (plantId) => {
    navigate(`/plants/${plantId}`);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-screen bg-green-50 p-4">
      <button
        onClick={() => setShowForm(!showForm)}
        className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition"
      >
        Add New Plant
      </button>
      <h2 className="text-4xl font-bold mb-6 text-green-800">My Plants 🌱</h2>


      {/* Centered Add Plant Form */}
      {showForm && <div className="w-full max-w-md mb-6">
        <AddPlantForm onPlantAdded={handlePlantAdded} />
      </div>}
      <div className="w-full max-w-md">
        <ul>
          {plants.map((p) => (
            <li
              key={p.id}
              onClick={() => handleRowClick(p.id)}
              className="mb-3 p-4 border rounded shadow-md bg-white"
            >
              <strong>{p.name}</strong> ({p.species}) — last watered {p.last_watered}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
