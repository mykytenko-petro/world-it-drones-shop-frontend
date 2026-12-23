import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ApiProvider } from "@reduxjs/toolkit/query/react";
import App from "./app/App.tsx";
import { baseApi } from "./shared/api/baseApi.ts";
import "./app/styles/tokens.css"


createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<ApiProvider api={baseApi}>
			<App />
		</ApiProvider>
	</StrictMode>,
);
