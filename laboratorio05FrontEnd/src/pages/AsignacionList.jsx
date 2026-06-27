// src/pages/AsignacionesList.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    obtenerAsignaciones,
    eliminarAsignacion,
} from "../api/api";

function AsignacionList() {

    const [asignaciones, setAsignaciones] = useState([]);

    const navigate = useNavigate();

    async function cargar() {

        setAsignaciones(await obtenerAsignaciones());

    }

    useEffect(() => {

        cargar();

    }, []);

    async function borrar(id) {

        if (!confirm("¿Eliminar asignación?")) {
            return;
        }

        await eliminarAsignacion(id);

        cargar();

    }

    return (

        <div>

            <div className="mb-6 flex justify-between">

                <h1 className="text-3xl font-bold">
                    Asignaciones
                </h1>

                <button
                    onClick={() => navigate("/asignaciones/nuevo")}
                    className="rounded bg-green-600 px-4 py-2 text-white"
                >
                    Nueva Asignación
                </button>

            </div>

            <table className="w-full border">

                <thead className="bg-slate-200">

                    <tr>

                        <th className="border p-2">Profesor</th>

                        <th className="border p-2">Aula</th>

                        <th className="border p-2">Curso</th>

                        <th className="border p-2">Día</th>

                        <th className="border p-2">Hora Inicio</th>

                        <th className="border p-2">Hora Fin</th>

                        <th className="border p-2">Acciones</th>

                    </tr>

                </thead>

                <tbody>

                    {asignaciones.map((a) => (

                        <tr key={a.id}>

                            <td className="border p-2">{a.profesor_nombre}</td>

                            <td className="border p-2">{a.aula_nombre}</td>

                            <td className="border p-2">{a.curso}</td>

                            <td className="border p-2">{a.dia}</td>

                            <td className="border p-2">{a.hora_inicio}</td>

                            <td className="border p-2">{a.hora_fin}</td>

                            <td className="border p-2">

                                <div className="flex gap-2">

                                    <button
                                        onClick={() => navigate(`/asignaciones/${a.id}`)}
                                        className="rounded bg-blue-600 px-3 py-1 text-white"
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => borrar(a.id)}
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

export default AsignacionList;
