import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import InspectPage from "./pages/InspectPage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/inspect" element={<InspectPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
