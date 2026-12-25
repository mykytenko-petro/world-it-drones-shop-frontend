import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "../../pages/HomePage";
import { VerifyEmailPage } from "../../pages/verifyEmail/VerifyEmailPage";
import AppLayout from "../layouts/AppLayout";

export function RouterProvider() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<AppLayout />}>
					<Route index element={<HomePage />} />
					<Route
						path="auth/verify-email"
						element={<VerifyEmailPage />}
					/>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
