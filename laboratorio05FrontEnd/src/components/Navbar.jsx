import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/login", {
            replace: true,
        });

    }

    return (

        <nav className="bg-slate-800 text-white shadow">

            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

                <div className="flex items-center gap-8">

                    <h1 className="text-xl font-bold">

                        Gestión Académica

                    </h1>

                    <NavLink
                        to="/aulas"
                        className="hover:text-cyan-300"
                    >
                        Aulas
                    </NavLink>

                    <NavLink
                        to="/profesores"
                        className="hover:text-cyan-300"
                    >
                        Profesores
                    </NavLink>

                    <NavLink
                        to="/asignaciones"
                        className="hover:text-cyan-300"
                    >
                        Asignaciones
                    </NavLink>

                </div>

                <button
                    onClick={logout}
                    className="rounded bg-red-600 px-4 py-2 hover:bg-red-700"
                >
                    Cerrar sesión
                </button>

            </div>

        </nav>

    );

}

export default Navbar;
