import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { obtenerAulas, eliminarAula } from "../api/api";

function AulaList() {

    const [aulas, setAulas] = useState([]);
    const navigate = useNavigate();

    async function cargarAulas() {
        setAulas(await obtenerAulas());
    }

    async function borrar(id) {

        if (!confirm("¿Eliminar aula?")) {
            return;
        }

        await eliminarAula(id);

        cargarAulas();
    }

    useEffect(() => {
        cargarAulas();
    }, []);

    return (

        <div className="mx-auto mt-10 max-w-7xl">

            <div className="mb-5 flex justify-between">

                <h2 className="text-3xl font-bold">
                    Aulas
                </h2>

                <button
                    onClick={() => navigate("/aulas/nuevo")}
                    className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                    Nueva Aula
                </button>

            </div>

            <table className="w-full border">

                <thead className="bg-slate-200">

                    <tr>

                        <th className="border p-2">Código</th>
                        <th className="border p-2">Nombre</th>
                        <th className="border p-2">Capacidad</th>
                        <th className="border p-2">Ubicación</th>
                        <th className="border p-2">Disponible</th>
                        <th className="border p-2">Acciones</th>

                    </tr>

                </thead>

                <tbody>

                    {aulas.map((aula) => (

                        <tr key={aula.id}>

                            <td className="border p-2">{aula.codigo}</td>

                            <td className="border p-2">{aula.nombre}</td>

                            <td className="border p-2">{aula.capacidad}</td>

                            <td className="border p-2">{aula.ubicacion}</td>

                            <td className="border p-2">

                                {aula.disponible ? "Sí" : "No"}

                            </td>

                            <td className="border p-2">

                                <div className="flex gap-2">

                                    <button
                                        onClick={() => navigate(`/aulas/${aula.id}`)}
                                        className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => borrar(aula.id)}
                                        className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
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

export default AulaList;
