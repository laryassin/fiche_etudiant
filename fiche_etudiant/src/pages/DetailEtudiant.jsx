import { useParams,Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import { useContext } from "react";
import "../App.css";
function DetailEtudiant(){
    const {id} = useParams();
    const {etudiants}=useContext(StudentContext);
    const etudiant = etudiants.find(
        (etudiant) => etudiant.id == Number(id),
    );
    if(!etudiant){
        return(
            <section className="detail-etudiant">
                <h2>Etudiant introuvable !</h2>
                <Link className="retour-link" to="/etudiants">
                    Retour a la liste
                </Link>
            </section>
        );
    }
    return (
        <section className="detail-etudiant">
            <Link className="retour-link" to="/etudiants">
                Retour a la liste
            </Link>
            <h2>Details de l'etudiant</h2>
            <img src={etudiant.image} alt="Photo de l'etudiant" />
        </section>
    );
}

export default DetailEtudiant;