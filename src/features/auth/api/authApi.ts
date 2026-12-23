import { baseApi } from "../../../shared/api/baseApi";
import type { LoginRequest, UserResponse } from "../types/auth.types";

export const authApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		getMe: builder.query<UserResponse, void>({
			query: () => "/auth/me",
			providesTags: ["Auth"],
		}),
		login: builder.mutation<void, LoginRequest>({
			query: (data) => ({
				url: "/auth/login",
				method: "POST",
				body: data,
			}),
			invalidatesTags: ["Auth"],
		}),
	}),
});

export const { 
	useLoginMutation,
	useGetMeQuery
} = authApi;
