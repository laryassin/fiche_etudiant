import {Link} from "react-router-dom";
import "../App.css"
export const Navbar =() =>{
  return (
    <nav>
      <Link to="/">Acceuil</Link>
      <Link to ="/etudiants">Etudiants</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  )
}

export default Navbar;