import { baseApi } from "../../../shared/baseApi";
import type { RegisterResponse, RegisterRequest, LoginRequest } from "../models/types";

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        register: builder.mutation<RegisterResponse, RegisterRequest>({
            query: (data) => ({
                url: "/user/register",
                method: "POST",
                body: data
            })
        }),
        login: builder.mutation<void, LoginRequest>({
            query: (data) => ({
                url: "/user/login",
                method: "POST",
                body: data
            }),
            invalidatesTags: ['Me']
        }),
        logout: builder.mutation<void, void>({
            query: () => ({
                url: "/user/logout",
                method: "POST",
            }),
            invalidatesTags: ['Me']
        })
    })
})

export const {
    useRegisterMutation,
    useLoginMutation,
    useLogoutMutation
} = userApi