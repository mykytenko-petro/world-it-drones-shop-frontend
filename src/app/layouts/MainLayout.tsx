import { Outlet } from "react-router";
import { Header } from "../../shared/components/layout/Header";

export function MainLayout() {
    return (
        <>
            <Header/>
            <main>
                <Outlet/>
            </main>
        </>
    );
}