const { enigma, verifAlphabet } = require("../cryptoEnigma");

function registerCryptoRoutes(app) {
  app.post("/api/crypto/enigma", (req, res) => {
    const { rotor1, rotor2, rotor3, reflector, texte } = req.body || {};
    if (
      !rotor1 ||
      !rotor2 ||
      !rotor3 ||
      !reflector ||
      texte === undefined ||
      texte === null
    ) {
      return res.status(400).json({ error: "Paramètres manquants" });
    }
    const t = String(texte).toLowerCase();
    const r1 = String(rotor1).toLowerCase();
    const r2 = String(rotor2).toLowerCase();
    const r3 = String(rotor3).toLowerCase();
    const ref = String(reflector).toLowerCase();
    const invalidRotors =
      !verifAlphabet(r1) || !verifAlphabet(r2) || !verifAlphabet(r3);
    if (invalidRotors) {
      return res.json({ invalidRotors: true, decoded_message: null, texte: t });
    }
    try {
      const decoded_message = enigma(t, r1, r2, r3, ref, [0, 0, 0]);
      return res.json({ invalidRotors: false, decoded_message, texte: t });
    } catch (e) {
      return res.status(500).json({ error: e.message || "Erreur Enigma" });
    }
  });
}

module.exports = { registerCryptoRoutes };
