import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ReactModal from "react-modal";

import App from "./app/App";
import { AppProviders } from "./app/providers/AppProviders";

import "./app/styles/global.css";

ReactModal.setAppElement("#root");

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <AppProviders>
            <App />
        </AppProviders>
    </StrictMode>,
);