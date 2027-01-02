import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "../../pages/HomePage";
import AppLayout from "../layouts/AppLayout";
import AuthCallback from "../../features/auth/ui/pages/AuthCallback";

export function RouterProvider() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<AppLayout />}>
					<Route index element={<HomePage />} />
				</Route>
				<Route path={"/auth/callback"} element={<AuthCallback/>}/>
			</Routes>
		</BrowserRouter>
	);
}
