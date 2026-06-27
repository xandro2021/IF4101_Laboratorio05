import {
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import AulaList from "./pages/AulaList";
import AulaForm from "./pages/AulaForm";
import ProfesorList from "./pages/ProfesorList";
import AsignacionList from "./pages/AsignacionList";
import NotFound from "./pages/NotFound";
import ProfesorForm from "./pages/ProfesorForm";
import AsignacionForm from "./pages/AsignacionForm";

function App() {

    return (

        <Routes>

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path="/"
                    element={<Navigate to="/aulas" replace />}
                />

                <Route
                    path="/aulas"
                    element={<AulaList />}
                />

                <Route
                    path="/aulas/nuevo"
                    element={<AulaForm />}
                />

                <Route
                    path="/aulas/:id"
                    element={<AulaForm />}
                />

                <Route
                    path="/profesores"
                    element={<ProfesorList />}
                />

                <Route
                    path="/profesores/nuevo"
                    element={<ProfesorForm />}
                />

                <Route
                    path="/profesores/:id"
                    element={<ProfesorForm />}
                />

                <Route
                    path="/asignaciones"
                    element={<AsignacionList />}
                />

                <Route
                    path="/asignaciones/nuevo"
                    element={<AsignacionForm />}
                />

                <Route
                    path="/asignaciones/:id"
                    element={<AsignacionForm />}
                />

            </Route>

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>

    );

}

export default App;
