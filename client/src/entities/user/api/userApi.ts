import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { User, UsersQueryParams, DashboardStats } from "../model";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["User", "Users"],
  endpoints: (builder) => ({
    getUsers: builder.query<{ data: User[]; total: number }, UsersQueryParams>({
      query: (queryParams) => {
        const searchParams = new URLSearchParams();
        if (queryParams._page != null)
          searchParams.set("_page", String(queryParams._page));
        if (queryParams._limit != null)
          searchParams.set("_limit", String(queryParams._limit));
        if (queryParams._sort) searchParams.set("_sort", queryParams._sort);
        if (queryParams._order) searchParams.set("_order", queryParams._order);
        const searchText = queryParams.q ?? queryParams.search;
        if (searchText) searchParams.set("q", searchText);
        if (queryParams.gender) searchParams.set("gender", queryParams.gender);
        if (queryParams.status) searchParams.set("status", queryParams.status);
        const queryString = searchParams.toString();
        return queryString ? `/users?${queryString}` : "/users";
      },
      transformResponse: (responseBody: User[], meta) => {
        const totalCount = Number(
          meta?.response?.headers.get("X-Total-Count") ?? responseBody.length,
        );
        return { data: responseBody, total: totalCount };
      },
      providesTags: ["Users"],
    }),

    getUser: builder.query<User, number>({
      query: (userId) => `/users/${userId}`,
      providesTags: (_unusedCachedUser, _unusedError, requestedUserId) => [
        { type: "User", id: requestedUserId },
      ],
    }),

    updateUser: builder.mutation<User, { id: number; data: Partial<User> }>({
      query: ({ id: userId, data: patchBody }) => ({
        url: `/users/${userId}`,
        method: "PATCH",
        body: patchBody,
      }),
      invalidatesTags: (
        _unusedUpdatedUser,
        _unusedMutationError,
        { id: updatedUserId },
      ) => [{ type: "User", id: updatedUserId }, "Users"],
    }),

    getStats: builder.query<DashboardStats, void>({
      query: () => "/stats",
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useUpdateUserMutation,
  useGetStatsQuery,
} = userApi;
