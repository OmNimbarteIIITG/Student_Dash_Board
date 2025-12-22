import { Routes, Route } from "react-router-dom";

// First Aid pages
import FirstAid from "./pages/First_Aid/FirstAid";
import Burns from "./pages/First_Aid/Burns";
import Bleeding from "./pages/First_Aid/Bleeding";
import Unconscious from "./pages/First_Aid/Unconscious";
import Heart from "./pages/First_Aid/Heart";
import SnakeBite from "./pages/First_Aid/SnakeBite";
import RoadAccident from "./pages/First_Aid/RoadAccident";
import Choking from "./pages/First_Aid/Choking";
import Poisoning from "./pages/First_Aid/Poisoning";
import Ambulance from "./pages/Ambulance/Ambulance";
import BloodBank from "./pages/BloodBank/BloodBank";


import "./App.css";

export default function App() {
  return (
    <Routes>
      {/* Home / First Aid Grid */}
      <Route path="/" element={<FirstAid />} />

      {/* First Aid Detail Pages */}
      <Route path="/first-aid/burns" element={<Burns />} />
      <Route path="/first-aid/bleeding" element={<Bleeding />} />
      <Route path="/first-aid/unconscious" element={<Unconscious />} />
      <Route path="/first-aid/heart" element={<Heart />} />
      <Route path="/first-aid/snake-bite" element={<SnakeBite />} />
      <Route path="/first-aid/road-accident" element={<RoadAccident />} />
      <Route path="/first-aid/choking" element={<Choking />} />
      <Route path="/first-aid/poisoning" element={<Poisoning />} />

      {/* Ambulance Page */}
      <Route path="/ambulance" element={<Ambulance />} />

      {/* Blood Bank Page */}
      <Route path="/bloodbank" element={<BloodBank />} />

      <Route path="*" element={<div className="error_box"><h2 className="error">404: Page Not Found</h2></div>} />

    </Routes>
  );
}