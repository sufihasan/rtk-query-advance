// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// export const pokemonApi = createApi({})

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
    tagTypes: ['Users'], // step 1 for tag
    endpoints: (builder) => ({
        // get all user from the server
        getUsers: builder.query({
            query: () => '/users',
            providesTags: ['Users']   // step 2 for tag
        }),

        // add a new user to server
        addUser: builder.mutation({
            query: (data) => ({
                url: '/users',
                method: 'POST',
                body: data
            }),
            invalidatesTags: ['Users'] // step 3 invalid tag
        }),

        // delete user from api
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/users/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Users']
        })

    })
})

export const { useGetUsersQuery, useAddUserMutation, useDeleteUserMutation } = userApi