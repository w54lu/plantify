import React, { useState } from "react";
import axios from "axios";

export default function AddPlantForm({ onPlantAdded }) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [lastWatered, setLastWatered] = useState("");
  const [wateringInterval, setWateringInterval] = useState(7);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/plants/", {
        name,
        species,
        last_watered: lastWatered,
        watering_interval_days: wateringInterval,
      });
      onPlantAdded(response.data);
      // reset form
      setName("");
      setSpecies("");
      setLastWatered("");
      setWateringInterval(7);
    } catch (err) {
      console.error("Error adding plant:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md mb-4">
      <h3 className="text-xl font-bold mb-2">Add a New Plant 🌿</h3>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Species"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="date"
          placeholder="Last Watered"
          value={lastWatered}
          onChange={(e) => setLastWatered(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="number"
          placeholder="Watering Interval (days)"
          value={wateringInterval}
          onChange={(e) => setWateringInterval(e.target.value)}
          className="w-full p-2 border rounded"
          required
          min={1}
        />
      </div>
      <button
        type="submit"
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        Add Plant
      </button>
    </form>
  );
}
