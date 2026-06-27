// src/pages/AsignacionForm.jsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    actualizarAsignacion,
    crearAsignacion,
    obtenerAsignacion,
    obtenerProfesores,
    obtenerAulas,
} from "../api/api";

function AsignacionForm() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [asignacion, setAsignacion] = useState({
        profesor: "",
        aula: "",
        curso: "",
        dia: "",
        hora_inicio: "",
        hora_fin: "",
    });

    const [profesores, setProfesores] = useState([]);
    const [aulas, setAulas] = useState([]);

    useEffect(() => {

        async function cargarDatos() {

            try {

                const [listaProfesores, listaAulas] = await Promise.all([
                    obtenerProfesores(),
                    obtenerAulas(),
                ]);

                setProfesores(listaProfesores);
                setAulas(listaAulas);

            } catch (error) {

                console.error(error);

            }

        }

        cargarDatos();

    }, []);

    useEffect(() => {

        if (!id) return;

        async function cargar() {

            try {

                const data = await obtenerAsignacion(id);

                setAsignacion({
                    profesor: data.profesor,
                    aula: data.aula,
                    curso: data.curso,
                    dia: data.dia,
                    hora_inicio: data.hora_inicio,
                    hora_fin: data.hora_fin,
                });

            } catch (error) {

                console.error(error);

                navigate("/asignaciones");

            }

        }

        cargar();

    }, [id, navigate]);

    function cambiar(e) {

        const { name, value } = e.target;

        let nuevoValor = value;

        if (name === "profesor" || name === "aula") {
            nuevoValor = Number(value);
        }

        setAsignacion({
            ...asignacion,
            [name]: nuevoValor,
        });

    }

    async function guardar(e) {

        e.preventDefault();

        const datos = {
            profesor: asignacion.profesor,
            aula: asignacion.aula,
            curso: asignacion.curso,
            dia: asignacion.dia,
            hora_inicio: asignacion.hora_inicio,
            hora_fin: asignacion.hora_fin,
        };

        try {

            if (id) {

                await actualizarAsignacion(id, datos);

            } else {

                await crearAsignacion(datos);

            }

            navigate("/asignaciones");

        } catch (error) {

            console.error(error);

            alert("No fue posible guardar la asignación.");

        }

    }

    return (

        <div className="mx-auto mt-10 max-w-2xl">

            <div className="rounded-lg bg-white p-8 shadow-lg">

                <h1 className="mb-8 text-3xl font-bold text-slate-800">

                    {id ? "Editar Asignación" : "Nueva Asignación"}

                </h1>

                <form
                    onSubmit={guardar}
                    className="space-y-6"
                >

                    <div>

                        <label className="mb-2 block font-medium text-slate-700">
                            Profesor
                        </label>

                        <select
                            name="profesor"
                            value={asignacion.profesor}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        >

                            <option value="">
                                Seleccione un profesor
                            </option>

                            {profesores.map((p) => (

                                <option
                                    key={p.id}
                                    value={p.id}
                                >
                                    {p.nombre}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div>

                        <label className="mb-2 block font-medium text-slate-700">
                            Aula
                        </label>

                        <select
                            name="aula"
                            value={asignacion.aula}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        >

                            <option value="">
                                Seleccione un aula
                            </option>

                            {aulas.map((a) => (

                                <option
                                    key={a.id}
                                    value={a.id}
                                >
                                    {a.codigo} - {a.nombre}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div>

                        <label className="mb-2 block font-medium text-slate-700">
                            Curso
                        </label>

                        <input
                            type="text"
                            name="curso"
                            value={asignacion.curso}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                    </div>

                    <div>

                        <label className="mb-2 block font-medium text-slate-700">
                            Día
                        </label>

                        <select
                            name="dia"
                            value={asignacion.dia}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        >

                            <option value="">
                                Seleccione un día
                            </option>

                            <option value="Lunes">Lunes</option>
                            <option value="Martes">Martes</option>
                            <option value="Miércoles">Miércoles</option>
                            <option value="Jueves">Jueves</option>
                            <option value="Viernes">Viernes</option>
                            <option value="Sábado">Sábado</option>

                        </select>

                    </div>

                    <div>

                        <label className="mb-2 block font-medium text-slate-700">
                            Hora de inicio
                        </label>

                        <input
                            type="time"
                            name="hora_inicio"
                            value={asignacion.hora_inicio}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                    </div>

                    <div>

                        <label className="mb-2 block font-medium text-slate-700">
                            Hora de finalización
                        </label>

                        <input
                            type="time"
                            name="hora_fin"
                            value={asignacion.hora_fin}
                            onChange={cambiar}
                            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                    </div>

                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => navigate("/asignaciones")}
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

export default AsignacionForm;
