import { baseApi } from "./baseApi";
import type { UserResponse } from "../model/types";


export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<UserResponse, void>({
      query: () => "/auth/me",
      providesTags: ["Me"],
    }),
  }),
});

export const { useGetMeQuery } = userApi;
