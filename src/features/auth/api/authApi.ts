import { baseApi } from "../../../shared/api/baseApi";


export type LoginRequest = {
	email: string;
	password: string;
};

export const authApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		login: builder.mutation<void, LoginRequest>({
			query: (data) => ({
				url: "/auth/login",
				method: "POST",
				body: data,
			}),
			invalidatesTags: ["Me"],
		}),
	}),
});

export const { useLoginMutation } = authApi;
