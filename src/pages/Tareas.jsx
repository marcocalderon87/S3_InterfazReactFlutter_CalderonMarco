import { useState, useEffect, useMemo } from "react";

import Tarjeta from "../components/Tarjeta";
import Tarea from "../components/Tarea";
import { obtenerTareas } from "../services/api";

function Tareas() {

    // Estados de la aplicación.
    const [tareas, setTareas] = useState([]);
    const [filtro, setFiltro] = useState("todas");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [recarga, setRecarga] = useState(0);

    // Consultar los datos de la API.
    useEffect(() => {

        let activo = true;

        async function cargarTareas() {

            try {

                const datos = await obtenerTareas();

                if (activo) {
                    setTareas(datos);
                }

            } catch (error) {

                if (activo) {
                    setError(error.message);
                }

            } finally {

                if (activo) {
                    setCargando(false);
                }

            }
        }

        cargarTareas();

        return () => {
            activo = false;
        };

    }, [recarga]);

    // Volver a consultar la API.
    function recargarTareas() {

        setCargando(true);
        setError("");
        setTareas([]);
        setRecarga(anterior => anterior + 1);

    }

    // Calcular los contadores.
const total = tareas.length;

// Calcular las completadas cuando cambien las tareas.
const completadas = useMemo(() => {
    console.count("Calculo de completadas");
    return tareas.reduce((cantidad, tarea) => {

        return tarea.completed
            ? cantidad + 1
            : cantidad;

    }, 0);

}, [tareas]);

const pendientes = total - completadas;

    // Filtrar las tareas.
    const tareasFiltradas = tareas.filter(tarea => {

        if (filtro === "pendientes") {
            return !tarea.completed;
        }

        if (filtro === "completadas") {
            return tarea.completed;
        }

        return true;

    });

    // Mostrar la interfaz.
    return (
        <section>

            <h2>Mis tareas</h2>

            <div className="resumen">

                <Tarjeta
                    titulo="Total de tareas"
                    cantidad={total}
                />

                <Tarjeta
                    titulo="Pendientes"
                    cantidad={pendientes}
                />

                <Tarjeta
                    titulo="Completadas"
                    cantidad={completadas}
                />

            </div>

            <div className="controles">

                <button
                    onClick={recargarTareas}
                    disabled={cargando}
                >
                    Actualizar tareas
                </button>

                <label htmlFor="filtro">
                    Filtrar tareas:
                </label>

                <select
                    id="filtro"
                    value={filtro}
                    disabled={cargando || Boolean(error)}
                    onChange={evento =>
                        setFiltro(evento.target.value)
                    }
                >
                    <option value="todas">
                        Todas
                    </option>

                    <option value="pendientes">
                        Pendientes
                    </option>

                    <option value="completadas">
                        Completadas
                    </option>
                </select>

            </div>

            {cargando && (
                <p role="status">Cargando tareas...</p>
            )}

            {error && (
                <p className="error" role="alert">
                    No se pudieron cargar las tareas:
                    {" "}{error}
                </p>
            )}

            {!cargando && !error && (
                <>
                    <p role="status">
                        Tareas encontradas: {tareasFiltradas.length}
                    </p>

                    {tareasFiltradas.length === 0 && (
                        <p>No hay tareas para mostrar.</p>
                    )}

                    <div className="lista-tareas">

                        {tareasFiltradas.map(tarea => (

                            <Tarea
                                key={tarea.id}
                                tarea={tarea}
                            />

                        ))}

                    </div>
                </>
            )}

        </section>
    );
}

export default Tareas;