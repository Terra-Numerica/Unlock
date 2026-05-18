import { Routes, Route } from "react-router-dom";
import PageAccueil from "./pages/PageAccueil";
import JeuCartes from "./pages/JeuCartes";
import Victoire from "./pages/Victoire";
import CryptoLayout from "./pages/crypto/CryptoLayout";
import CryptoHome from "./pages/crypto/CryptoHome";
import CryptoEnigma from "./pages/crypto/CryptoEnigma";
import CryptoFreqAccess from "./pages/crypto/CryptoFreqAccess";
import CryptoAnalyseFreq from "./pages/crypto/CryptoAnalyseFreq";
import CryptoCorrige from "./pages/crypto/CryptoCorrige";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageAccueil />} />
      <Route path="/jeu/:roomId" element={<JeuCartes />} />
      <Route path="/jeu" element={<JeuCartes />} />
      <Route path="/victoire" element={<Victoire />} />
      <Route path="/crypto" element={<CryptoLayout />}>
        <Route index element={<CryptoHome />} />
        <Route path="enigma" element={<CryptoEnigma />} />
        <Route path="frequences" element={<CryptoFreqAccess />} />
        <Route path="frequences/outil" element={<CryptoAnalyseFreq />} />
        <Route path="corrige" element={<CryptoCorrige />} />
      </Route>
    </Routes>
  );
}

export default App;
