import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      <Link to="/profile">Profil</Link>
      <Link to="/parametres">Paramètres</Link>
    </nav>
  );
}

export default Navbar;