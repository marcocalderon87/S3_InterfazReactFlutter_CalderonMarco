import { test, expect, vi, afterEach } from "vitest";

import { obtenerTareas } from "../services/api";

afterEach(() => {
    vi.unstubAllGlobals();
});

// Prueba 1: Respuesta correcta.
test("La API devuelve las tareas", async () => {

    const datos = [
        {
            id: 1,
            title: "Revisar Internet",
            completed: false
        }
    ];

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
        ok: true,
        json: async () => datos
    }));

    expect(await obtenerTareas()).toEqual(datos);

});

// Prueba 2: Error HTTP.
test("Detecta un error HTTP", async () => {

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
        ok: false,
        status: 404
    }));

    await expect(
        obtenerTareas()
    ).rejects.toThrow("Error HTTP: 404");

});

// Prueba 3: Datos incorrectos.
test("Detecta una respuesta incorrecta", async () => {

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({})
    }));

    await expect(
        obtenerTareas()
    ).rejects.toThrow("La información recibida no es válida.");

});

// Prueba 4: Error de conexion.
test("Detecta un fallo de conexion", async () => {

    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(
        new Error("Sin conexion")
    ));

    await expect(
        obtenerTareas()
    ).rejects.toThrow("Sin conexion");

});