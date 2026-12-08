import {Link} from "react-router-dom";

function NotFound(){
    return(
        <section>
            <h1>404</h1>
            <p>Oops ! Cette page n'existe pas.</p>
            <Link to="/">Retiur a l'acceuil</Link>
        </section>
    );
}
export default NotFound;