// src/pages/AulaForm.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { actualizarAula, crearAula, obtenerAula } from "../api/api";

function AulaForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [aula, setAula] = useState({
        codigo: "",
        nombre: "",
        capacidad: 0,
        ubicacion: "",
        disponible: true,
    });

    useEffect(() => {
        if (!id) return;

        async function cargar() {
            setAula(await obtenerAula(id));
        }

        cargar();
    }, [id]);

    function cambiar(e) {
        const { name, value, type, checked } = e.target;

        setAula({
            ...aula,

            [name]: type === "checkbox" ? checked : value,
        });
    }

    async function guardar(e) {
        e.preventDefault();

        if (id) {
            await actualizarAula(id, aula);
        } else {
            await crearAula(aula);
        }

        navigate("/aulas");
    }

    return (
        <div className="mx-auto mt-10 max-w-2xl">
            <div className="rounded-lg bg-white p-8 shadow-lg">
                <h1 className="mb-8 text-3xl font-bold text-slate-800">
                    {id ? "Editar Aula" : "Nueva Aula"}
                </h1>

                <form
                    onSubmit={guardar}
                    className="space-y-6"
                >
                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Código
                        </label>

                        <input
                            type="text"
                            name="codigo"
                            value={aula.codigo}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Nombre
                        </label>

                        <input
                            type="text"
                            name="nombre"
                            value={aula.nombre}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Capacidad
                        </label>

                        <input
                            type="number"
                            name="capacidad"
                            value={aula.capacidad}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Ubicación
                        </label>

                        <input
                            type="text"
                            name="ubicacion"
                            value={aula.ubicacion}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="disponible"
                            name="disponible"
                            checked={aula.disponible}
                            onChange={cambiar}
                            className="h-5 w-5 accent-blue-600"
                        />

                        <label
                            htmlFor="disponible"
                            className="font-medium text-slate-700"
                        >
                            Disponible
                        </label>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate("/aulas")}
                            className="rounded-md bg-slate-500 px-5 py-2 text-white transition hover:bg-slate-600"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="rounded-md bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AulaForm;
