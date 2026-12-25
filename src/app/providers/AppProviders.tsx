import type { ReactNode } from "react";
import { BrowserRouter } from "react-router";
import { ApiProvider } from "@reduxjs/toolkit/query/react";
import { baseApi } from "../../shared/api/baseApi";

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <BrowserRouter>
            <ApiProvider api={baseApi}>
                {children}
            </ApiProvider>
        </BrowserRouter>
    );
}