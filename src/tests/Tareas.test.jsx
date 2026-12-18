
import {
    test,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import {
    render,
    screen,
    fireEvent,
    cleanup
} from "@testing-library/react";

import { MemoryRouter } from "react-router";

import App from "../App";
import Tarjeta from "../components/Tarjeta";
import Tareas from "../pages/Tareas";

import { obtenerTareas } from "../services/api";

// Simular el servicio de la API.
vi.mock("../services/api", () => ({
    obtenerTareas: vi.fn()
}));

// Datos de ejemplo para realizar las pruebas.
const datos = [
    {
        id: 1,
        title: "Revisar Internet",
        completed: false
    },
    {
        id: 2,
        title: "Configurar impresora",
        completed: true
    }
];

beforeEach(() => {
    obtenerTareas.mockReset();
    obtenerTareas.mockResolvedValue(datos);
});

afterEach(() => {
    cleanup();
});

// Prueba 1: Componente reutilizable.
test("Muestra el contador correctamente", () => {

    render(
        <Tarjeta titulo="Total de tareas" cantidad={20} />
    );

    expect(
        screen.getByText("Total de tareas")
    ).toBeTruthy();

    expect(screen.getByText("20")).toBeTruthy();

});

// Prueba 2: Cargar tareas.
test("Muestra las tareas recibidas", async () => {

    render(<Tareas />);

    expect(
        await screen.findByText("Revisar Internet")
    ).toBeTruthy();

    expect(
        screen.getByText("Configurar impresora")
    ).toBeTruthy();

    expect(
        screen.getByText("Tareas encontradas: 2")
    ).toBeTruthy();

});

// Prueba 3: Filtrar tareas.
test("Filtra tareas segun su estado", async () => {

    render(<Tareas />);

    await screen.findByText("Revisar Internet");

    const filtro = screen.getByRole("combobox");

    fireEvent.change(filtro, {
        target: { value: "pendientes" }
    });

    expect(
        screen.getByText("Revisar Internet")
    ).toBeTruthy();

    expect(
        screen.queryByText("Configurar impresora")
    ).toBeNull();

    fireEvent.change(filtro, {
        target: { value: "completadas" }
    });

    expect(
        screen.getByText("Configurar impresora")
    ).toBeTruthy();

    expect(
        screen.queryByText("Revisar Internet")
    ).toBeNull();

    expect(obtenerTareas).toHaveBeenCalledTimes(1);

});

// Prueba 4: Estado de carga.
test("Muestra el mensaje de carga", () => {

    obtenerTareas.mockImplementation(
        () => new Promise(() => {})
    );

    render(<Tareas />);

    expect(
        screen.getByText("Cargando tareas...")
    ).toBeTruthy();

    expect(
        screen.getByRole("button", {
            name: "Actualizar tareas"
        }).disabled
    ).toBe(true);

});

// Prueba 5: Manejo de errores.
test("Muestra un error y permite volver a cargar", async () => {

    obtenerTareas.mockRejectedValueOnce(
        new Error("Error de conexion")
    );

    render(<Tareas />);

    expect(
        await screen.findByRole("alert")
    ).toBeTruthy();

    fireEvent.click(
        screen.getByRole("button", {
            name: "Actualizar tareas"
        })
    );

    expect(
        await screen.findByText("Revisar Internet")
    ).toBeTruthy();

    expect(
        screen.queryByRole("alert")
    ).toBeNull();

});

// Prueba 6: Respuesta sin datos.
test("Muestra un mensaje cuando no hay tareas", async () => {

    obtenerTareas.mockResolvedValue([]);

    render(<Tareas />);

    expect(
        await screen.findByText("No hay tareas para mostrar.")
    ).toBeTruthy();

});

// Prueba 7: Navegacion.
test("Permite navegar entre las pantallas", async () => {

    render(
        <MemoryRouter>
            <App />
        </MemoryRouter>
    );

    fireEvent.click(
        screen.getByRole("link", {
            name: "Mis tareas"
        })
    );

    expect(
        await screen.findByText("Revisar Internet")
    ).toBeTruthy();

    fireEvent.click(
        screen.getByRole("link", {
            name: "Inicio"
        })
    );

    expect(
        screen.getByText("Bienvenido a TaskFlow S4")
    ).toBeTruthy();

});