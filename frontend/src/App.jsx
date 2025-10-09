import React, { useState } from "react";
import Landing from "./Landing";
import PlantDashboard from "./Pages/PlantDashboard";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PlantDetails from "./Pages/PlantDetails";

function App() {
  const [showLanding, setShowLanding] = useState(true);

  return showLanding ? (
    <Landing onEnter={() => setShowLanding(false)} />
  ) : (
    <Router>
      <Routes>
        <Route path="/" element={<PlantDashboard />} />
        <Route path="/plants/:id" element={<PlantDetails />} />
      </Routes>
    </Router>
  );
}

export default App;