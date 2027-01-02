import {
	type BaseQueryFn,
	createApi,
	type FetchArgs,
	type FetchBaseQueryError,
	fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
	baseUrl: "http://localhost:8000",
	credentials: "include",
});

const baseQueryWithReauth: BaseQueryFn<
	string | FetchArgs,
	unknown,
	FetchBaseQueryError
> = async (args, api, extraOptions) => {
	await mutex.waitForUnlock(); // wait for unlock

	let result = await baseQuery(args, api, extraOptions); // creation of base query

	// resolution of reauth
	if (result.error && result.error.status === 401) {
		// check of unauthorized error
		if (!mutex.isLocked()) {
			// check if mutex unlocked
			const release = await mutex.acquire(); // lock the mutex

			// trying to refresh token
			try {
				const refreshResult = await baseQuery(
					{
						url: "/auth/refresh",
						method: "POST",
					},
					api,
					extraOptions,
				);
				// if succed getting data
				if (refreshResult.data) {
					result = await baseQuery(args, api, extraOptions);
				}
			} catch (error) {
				// if fails report error
				console.log(error);
			} finally {
				release(); // in any case we unlock the mutex
			}
		} else {
			// wait for resolution
			await mutex.waitForUnlock();

			// retry query
			result = await baseQuery(args, api, extraOptions);
		}
	}

	return result;
};

export const baseApi = createApi({
	reducerPath: "api",
	tagTypes: [],
	baseQuery: baseQueryWithReauth,
	endpoints: (builder) => ({
		me: builder.query<{ id: number; email: string }, void>({
			query: () => "/auth/me",
		}),
		verifyEmail: builder.mutation<{ id: number }, { token: string }>({
			query: (body) => ({ url: "/auth/verify-email", method: "POST", body }),
		}),
	})
})

export const { useMeQuery, useVerifyEmailMutation } = baseApi
