import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ReactModal from "react-modal";
import { Provider } from "react-redux";
import { store } from "./app/store.ts";
import "./app/styles/global.css";
import { RouterProvider } from "./app/providers/RouterProvider.tsx";

ReactModal.setAppElement("#root");

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Provider store={store}>
			<RouterProvider />
		</Provider>
	</StrictMode>,
);
