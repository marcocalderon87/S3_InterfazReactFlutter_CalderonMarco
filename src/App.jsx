import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Tareas from "./pages/Tareas";

function App() {

    return (
        <>
            <Navbar />

            <main>

                <Routes>

                    <Route
                        path="/"
                        element={<Inicio />}
                    />

                    <Route
                        path="/tareas"
                        element={<Tareas />}
                    />

                    <Route
                        path="*"
                        element={<p>Página no encontrada.</p>}
                    />

                </Routes>

            </main>

            <footer>
                Universidad Fidélitas - Proyecto S3
            </footer>
        </>
    );
}

export default App;