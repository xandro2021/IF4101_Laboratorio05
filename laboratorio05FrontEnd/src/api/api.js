// src/api/api.js
const BASE_URL = "http://127.0.0.1:8000";

async function request(endpoint, options = {}) {

    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Token ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        throw new Error(await response.text());
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
}


export function login(username, password) {

            console.log(username);
            console.log(password);

    return request("/api-token-auth/", {
        method: "POST",
        body: JSON.stringify({
            username,
            password,
        }),
    });

}

// Inicio Aulas
export function obtenerAulas() {

    return request("/api/aulas/");

}

export function obtenerAula(id) {

    return request(`/api/aulas/${id}/`);

}

export function crearAula(aula) {

    return request("/api/aulas/", {
        method: "POST",
        body: JSON.stringify(aula),
    });

}

export function actualizarAula(id, aula) {

    return request(`/api/aulas/${id}/`, {
        method: "PUT",
        body: JSON.stringify(aula),
    });

}

export function eliminarAula(id) {

    return request(`/api/aulas/${id}/`, {
        method: "DELETE",
    });

}

// Fin de Aulas

/* **************************************************** */
// Inicio profesores

export function obtenerProfesores() {

    return request("/api/profesores/");

}

export function obtenerProfesor(id) {

    return request(`/api/profesores/${id}/`);

}

export function crearProfesor(profesor) {

    return request("/api/profesores/", {
        method: "POST",
        body: JSON.stringify(profesor),
    });

}

export function actualizarProfesor(id, profesor) {

    return request(`/api/profesores/${id}/`, {
        method: "PUT",
        body: JSON.stringify(profesor),
    });

}

export function eliminarProfesor(id) {

    return request(`/api/profesores/${id}/`, {
        method: "DELETE",
    });

}

// FIN profesores
/* **************************************************** */

// Inicio ASIGNACIONES

export function obtenerAsignaciones() {

    return request("/api/asignaciones/");

}

export function obtenerAsignacion(id) {

    return request(`/api/asignaciones/${id}/`);

}

export function crearAsignacion(asignacion) {

    return request("/api/asignaciones/", {
        method: "POST",
        body: JSON.stringify(asignacion),
    });

}

export function actualizarAsignacion(id, asignacion) {

    return request(`/api/asignaciones/${id}/`, {
        method: "PUT",
        body: JSON.stringify(asignacion),
    });

}

export function eliminarAsignacion(id) {

    return request(`/api/asignaciones/${id}/`, {
        method: "DELETE",
    });

}

// FIN Asignaciones
/* **************************************************** */
