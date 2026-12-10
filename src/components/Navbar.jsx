import { NavLink } from "react-router";

function Navbar() {

    return (
        <header>

            <h1>TaskFlow S3</h1>

            <p>Gestión y consulta de tareas</p>

            <nav aria-label="Menú principal">

                <NavLink to="/" end>
                    Inicio
                </NavLink>

                <NavLink to="/tareas">
                    Mis tareas
                </NavLink>

            </nav>

        </header>
    );
}

export default Navbar;