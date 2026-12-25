import { baseApi } from "../../../shared/api/baseApi";
import type {
	LoginRequest,
	RegisterRequest,
	RegisterResponse,
	UserResponse,
} from "../types/auth.types";

export const authApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		register: builder.mutation<RegisterResponse, RegisterRequest>({
			query: (data) => ({
				url: "/user/register",
				method: "POST",
				body: data,
			}),
		}),
		login: builder.mutation<void, LoginRequest>({
			query: (data) => ({
				url: "/auth/login",
				method: "POST",
				body: data,
			}),
			invalidatesTags: ["Auth"],
		}),
		logout: builder.mutation<void, void>({
			query: () => ({
				url: "/user/logout",
				method: "POST",
			}),
			invalidatesTags: ["Auth"],
		}),
		getMe: builder.query<UserResponse, void>({
			query: () => "/auth/me",
			providesTags: ["Auth"],
		}),
	}),
});

export const {
	useLoginMutation,
	useRegisterMutation,
	useLogoutMutation,
	useGetMeQuery,
} = authApi;
