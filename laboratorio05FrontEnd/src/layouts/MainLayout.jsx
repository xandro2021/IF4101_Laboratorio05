import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function MainLayout() {

    return (
        <>
            <Navbar />

            <main className="mx-auto max-w-7xl p-6">
                <Outlet />
            </main>
        </>
    );

}

export default MainLayout;
