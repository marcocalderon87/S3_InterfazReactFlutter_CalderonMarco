import { Link } from "react-router";

function Inicio() {

    return (
        <section className="bienvenida">

            <h2>Bienvenido a TaskFlow S4</h2>

            <p>
                Esta aplicación permite consultar tareas
                desde una API externa y filtrarlas según
                su estado.
            </p>

            <p>
                Proyecto final desarrollado con React para
                aplicar los conocimientos de consumo de APIs,
                buenas prácticas, optimización y despliegue.
            </p>

            <Link to="/tareas" className="boton">
                Ver mis tareas
            </Link>

        </section>
    );
}

export default Inicio;