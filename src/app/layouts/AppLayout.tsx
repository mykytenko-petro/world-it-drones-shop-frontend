import { Outlet } from "react-router";
import { Header } from "../../shared/components/layout/Header";

export default function AppLayout() {
	return (
		<main>
			<Header />
			<Outlet></Outlet>
		</main>
	);
}
