// src/pages/ProfesorForm.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { actualizarProfesor, crearProfesor, obtenerProfesor } from "../api/api";

function ProfesorForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [profesor, setProfesor] = useState({
    cedula: "",

    nombre: "",

    correo: "",

    telefono: "",

    especialidad: "",

    activo: true,
  });

  useEffect(() => {

    if (!id) return;

    async function cargar() {

      try {

        const data = await obtenerProfesor(id);

        setProfesor(data);

      } catch (error) {

        console.error(error);

        navigate("/profesores");

      }

    }

    cargar();

  }, [id, navigate]);

  function cambiar(e) {
    const { name, value, type, checked } = e.target;

    setProfesor({
      ...profesor,

      [name]: type === "checkbox" ? checked : value,
    });
  }

  async function guardar(e) {
    e.preventDefault();

    if (id) {
      await actualizarProfesor(id, profesor);
    } else {
      await crearProfesor(profesor);
    }

    navigate("/profesores");
  }

  return (
    <div className="mx-auto mt-10 max-w-2xl">
      <div className="rounded-lg bg-white p-8 shadow-lg">
        <h1 className="mb-8 text-3xl font-bold text-slate-800">
          {id ? "Editar Profesor" : "Nuevo Profesor"}
        </h1>

        <form
          onSubmit={guardar}
          className="space-y-6"
        >
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Cédula
            </label>

            <input
              type="text"
              name="cedula"
              value={profesor.cedula}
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
              value={profesor.nombre}
              onChange={cambiar}
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Correo electrónico
            </label>

            <input
              type="email"
              name="correo"
              value={profesor.correo}
              onChange={cambiar}
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Teléfono
            </label>

            <input
              type="text"
              name="telefono"
              value={profesor.telefono}
              onChange={cambiar}
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Especialidad
            </label>

            <input
              type="text"
              name="especialidad"
              value={profesor.especialidad}
              onChange={cambiar}
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="activo"
              name="activo"
              checked={profesor.activo}
              onChange={cambiar}
              className="h-5 w-5 accent-blue-600"
            />

            <label
              htmlFor="activo"
              className="font-medium text-slate-700"
            >
              Activo
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate("/profesores")}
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

export default ProfesorForm;
