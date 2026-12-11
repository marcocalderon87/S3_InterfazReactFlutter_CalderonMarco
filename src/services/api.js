const URL_API =
    "https://jsonplaceholder.typicode.com/users/1/todos";

// Consultar las tareas desde la API.
export async function obtenerTareas() {

    const respuesta = await fetch(URL_API);

    if (!respuesta.ok) {
        throw new Error("Error HTTP: " + respuesta.status);
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos)) {
        throw new Error("La información recibida no es válida.");
    }

    return datos;
}