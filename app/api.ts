"use client";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface User {
    id: number;
    name: string;
    age: number;
}

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000"}),
    endpoints: (builder) => ({
        getUser: builder.query<User[], number>({
            query: (id) => `/user/${id}`,
        })
    })
});

export const { useGetUserQuery, useLazyGetUserQuery } = api;