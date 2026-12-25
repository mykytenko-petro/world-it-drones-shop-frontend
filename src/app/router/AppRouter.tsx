import { Route, Routes } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { VerifyEmailPage } from "../../pages/verifyEmail/VerifyEmailPage";

export function AppRouter() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<div />} />
                <Route
                    path="auth/verify-email"
                    element={<VerifyEmailPage />}
                />
            </Route>
        </Routes>
    );
}