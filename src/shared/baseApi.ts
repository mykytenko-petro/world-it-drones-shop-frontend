import { createApi, fetchBaseQuery,
    type BaseQueryFn, type FetchArgs,
    type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";

const mutex = new Mutex()

export const baseQuery = fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    credentials: "include"
})

export const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions)=>{
    await mutex.waitForUnlock()
    let result = await baseQuery(args, api, extraOptions)
    if (result.error && result.error.status === 401){
        if(!mutex.isLocked()){
            const release = await mutex.acquire()
            try{
                const refreshResult = await baseQuery(
                    {
                        url: "/user/refresh",
                        method: "POST"
                    },
                    api, 
                    extraOptions
                )
                if (refreshResult.data){
                    result = await baseQuery(args,api, extraOptions)
                }
            } catch(error){
                console.log(error)
            } finally{
                release()
            }
        } else {
            await mutex.waitForUnlock()
            result = await baseQuery(args, api, extraOptions)
        }
    }
    return result
} 
export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    tagTypes: ['Me'],
    endpoints: () => ({})  
})