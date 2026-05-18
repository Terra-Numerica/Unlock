import { Link } from "react-router-dom";

export default function CryptoCorrige() {
  return (
    <div className="crypto-panel">
      <h1>corrige_ds.txt</h1>
      <Link to="/crypto" className="crypto-btn" style={{ textDecoration: "none", display: "inline-block", marginBottom: "1rem" }}>
        ← Retour
      </Link>
      <div className="crypto-form-row">
        <label>Contenu</label>
        <div className="crypto-texte">
          <p>
            {`Inymh ! Rz d'zbyfb lya eyrfkz oyfa mhsa ymzj efdykzozdb nzsaaf y pzrhpzn bhsa kza ozaaytza csags'y k'zbylz efdykz. Ezkfrfbybfhda. Mhsa mhsa pzoydpzj lzsb zbnz gsf mhsa y pfb gsz mhsa pzmfzj bnhsmzn kz rhnnftz pz k'zqyozd pz pzoyfd. Zb ifzd r'zbyfb ohf. Zd zeezb, k'zqyozd zbyfb df lksa df ohfda gsz rz gsz mhsa mzdzj pz eyfnz. Afdrznza ezkfrfbybfhda ysq chszsna, mhsa ymzj phdr ybbzfdb ky dhbz oyqfoykz !`}
          </p>
        </div>
      </div>
      <div className="crypto-form-row">
        <label>Mot secret</label>
        <p style={{ fontFamily: "ui-monospace, monospace", fontSize: "1.1rem" }}>
          bphsvbpzo
        </p>
      </div>
    </div>
  );
}
