import {useState,useContext} from "react";
import "../App.css";
import {initialEtudiants} from "../data/Student";
import StudentForm from "../components/StudentForm";
import StudentCard from "../StudentCard";
import { StudentContext } from "../context/StudentContext";
function Etudiants(){
    const [recherche, setRecherche] = useState("");
    const {etudiants, setEtudiants} = useContext(StudentContext)

    const [etudiantAModifier, setEtudiantAModifier] = useState(null);
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);

    function ajouterEtudiant(nouvelEtudiant) {
  const etudiantAvecId = {
    ...nouvelEtudiant,
    id: Date.now(),
  };
  setEtudiants((oldEtudiants) => [...oldEtudiants, etudiantAvecId])
  }
  function supprimerEtudiant(mail) {
    setEtudiants(oldEtudiants =>{return oldEtudiants.filter(etudiant => etudiant.mail !== mail)})
  }
  function enregistrerModification(etudiantModifie){
    setEtudiants((oldEtudiants) => oldEtudiants.map((etudiant) =>
      etudiant.id == etudiantAModifier.id
    ? {...etudiantModifie, id: etudiant.id}
    : etudiant,
    )
   );
   setEtudiantAModifier(null);
}
  function modifierEtudiant(etudiant){
    setEtudiantAModifier(etudiant);
  }
  const studentsFiltres = etudiants.filter((student) => {
  const texte = recherche.toLowerCase();})
//   return (
//     student.nom.toLowerCase().includes(texte) ||
//     student.prenom.toLowerCase().includes(texte) ||
//     student.fil.toLowerCase().includes(texte)
//   );
//   });
  return(
    <>
    <input type="text" placeholder='chercher' value={recherche} onChange={(event) => setRecherche(event.target.value)}/>
      <div className='Student-list'>
        
        {etudiants.map((student) => ( 
          <StudentCard
            prenom={student.prenom}
            nom ={student.nom}
            key={student.mail}
            mail={student.mail}
            number={student.number}
            fil={student.fil}
            groupe={student.groupe}
            ville={student.ville}
            image={student.image}
            annee={student.annee}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
            
          />
        ))}
      </div>
    <div className='actions'>
      <button onClick={ajouterEtudiant}>+ Ajouter un etudiant</button>
    </div>
    <StudentForm key={etudiantAModifier ? etudiantAModifier?.id : "nouveau"} onAjouterEtudiant={ajouterEtudiant} etudiantAModifier={etudiantAModifier} onModifierEtudiant={enregistrerModification}/> 
    </>
);
  }


export default Etudiants;