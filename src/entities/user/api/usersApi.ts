import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { User } from '../model/types';
import { baseApi } from 'shared/api/baseApi';

type DeleteResponse = {
    id: number;           
    isDeleted: boolean;   
    deletedOn?: string;   
};

export const usersApi = baseApi.injectEndpoints({
    endpoints: (build) => ({

      getUsers: build.query<User[], void>({
        query: () => 'users',
        transformResponse: (resp: { users: User[] }) => resp.users,
        providesTags: ['Users'],
      }),

      deleteUser: build.mutation<DeleteResponse, number>({
        query: (id) => ({ url: `users/${id}`, method: 'DELETE' }),
        invalidatesTags: ['Users'],
      }),
    }),
    overrideExisting: false,
});
 

// export const usersApi = createApi({
//  reducerPath: 'usersApi',
//  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
//  tagTypes: ['Users'],
//  endpoints: (build) => ({

//    getUsers: build.query<User[], void>({
//      query: () => 'users',
//      transformResponse: (response: { users: User[] }) => response.users,
//      providesTags: ['Users'],
//    }),

//    deleteUser: build.mutation<DeleteResponse, number>({
//     query: (id) => ({
//       url: `users/${id}`,
//       method: 'DELETE',
//     }),
//     invalidatesTags: ['Users'],
//   })

//  }),

// });

export const { 
    useGetUsersQuery,
    useDeleteUserMutation 
} = usersApi;