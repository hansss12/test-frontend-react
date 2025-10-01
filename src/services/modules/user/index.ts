import { ApiResponse } from "@interfaces/global";
import { Api } from "../../api";
import { CreateUserReq, UpdateUserReq, UserEntity } from "@interfaces/user";
import { toFormData } from "../../../_utils/helper";

export const usersApi = Api.injectEndpoints({
  endpoints: (build) => ({
    listUsers: build.query<ApiResponse<UserEntity[]>, void>({
      query: () => ({ url: "/users", method: "GET" }),
      keepUnusedDataFor: 0,
    }),

    getUserById: build.query<ApiResponse<UserEntity>, number>({
      query: (id) => ({ url: `/users/${id}`, method: "GET" }),
      keepUnusedDataFor: 0,
    }),
    createUser: build.mutation<ApiResponse<UserEntity>, CreateUserReq>({
      query: (body) => {
        const { role, photo, ...rest } = body;
        const fd = toFormData({
          ...rest,
          role,
          ...(role === "admin" && photo ? { photo } : {}),
        });
        return {
          url: "/users",
          method: "POST",
          body: fd,
        };
      },
    }),
    updateUser: build.mutation<ApiResponse<UserEntity>, UpdateUserReq>({
      query: ({ id, ...payload }) => {
        const { role, photo, ...rest } = payload;
        const fd = toFormData({
          ...rest,
          ...(role ? { role } : {}),
          ...(role === "superadmin" ? {} : photo ? { photo } : {}),
        });
        return {
          url: `/users/${id}`,
          method: "PATCH",
          body: fd,
        };
      },
    }),

    deleteUser: build.mutation<ApiResponse<null>, number>({
      query: (id) => ({ url: `/users/${id}`, method: "DELETE" }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useListUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
