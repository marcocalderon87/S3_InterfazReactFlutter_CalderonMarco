import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";

// Cargar la pantalla cuando se necesite.
const Tareas = lazy(() => import("./pages/Tareas"));

function App() {

    return (
        <>
            <Navbar />

            <main id="contenido" tabIndex={-1}>

                <Suspense fallback={
                    <p role="status">Cargando pantalla...</p>
                }>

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

                </Suspense>

            </main>

            <footer>
                Universidad Fidélitas - Proyecto final
            </footer>
        </>
    );
}

export default App;