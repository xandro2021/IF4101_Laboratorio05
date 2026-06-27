import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { eliminarProfesor, obtenerProfesores } from "../api/api";

function ProfesorList() {
    const [profesores, setProfesores] = useState([]);

    const navigate = useNavigate();

    async function cargarProfesores() {
        setProfesores(await obtenerProfesores());
    }

    useEffect(() => {
        cargarProfesores();
    }, []);

    async function borrar(id) {
        if (!confirm("¿Eliminar profesor?")) {
            return;
        }

        await eliminarProfesor(id);

        cargarProfesores();
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold">
                    Profesores
                </h1>

                <button
                    onClick={() => navigate("/profesores/nuevo")}
                    className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                    Nuevo Profesor
                </button>
            </div>

            <table className="w-full border border-slate-300">
                <thead className="bg-slate-200">
                    <tr>
                        <th className="border p-2">Cédula</th>

                        <th className="border p-2">Nombre</th>

                        <th className="border p-2">Correo</th>

                        <th className="border p-2">Teléfono</th>

                        <th className="border p-2">Especialidad</th>

                        <th className="border p-2">Activo</th>

                        <th className="border p-2">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {profesores.map((profesor) => (
                        <tr key={profesor.id}>
                            <td className="border p-2">
                                {profesor.cedula}
                            </td>

                            <td className="border p-2">
                                {profesor.nombre}
                            </td>

                            <td className="border p-2">
                                {profesor.correo}
                            </td>

                            <td className="border p-2">
                                {profesor.telefono}
                            </td>

                            <td className="border p-2">
                                {profesor.especialidad}
                            </td>

                            <td className="border p-2">
                                {profesor.activo ? "Sí" : "No"}
                            </td>

                            <td className="border p-2">
                                <div className="flex gap-2">
                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/profesores/${profesor.id}`,
                                            )}
                                        className="rounded bg-blue-600 px-3 py-1 text-white"
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => borrar(profesor.id)}
                                        className="rounded bg-red-600 px-3 py-1 text-white"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProfesorList;
