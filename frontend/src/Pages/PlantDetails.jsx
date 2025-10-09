import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function PlantDetails() {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8000/plants/${id}`)
      .then(res => setPlant(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!plant) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-1/2 text-center">
        <h1 className="text-2xl font-bold text-green-700 mb-4">{plant.name}</h1>
        <p><strong>Species:</strong> {plant.species}</p>
        <p><strong>Last Watered:</strong> {plant.last_watered || "Not recorded"}</p>
        <p><strong>Health Notes:</strong> {plant.health_notes || "No notes yet"}</p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default PlantDetails;