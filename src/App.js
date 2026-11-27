import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PrivacyPolicy from "./pages/legal/PrivacyPolicy";
import TermsOfUse from "./pages/legal/TermsOfUse";
import CookieNotice from "./pages/legal/CookieNotice";
import LegalNotice from "./pages/legal/LegalNotice";
import InspectPage from "./pages/InspectPage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/inspect" element={<InspectPage />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/cookie-notice" element={<CookieNotice />} />
          <Route path="/legal-notice" element={<LegalNotice />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
