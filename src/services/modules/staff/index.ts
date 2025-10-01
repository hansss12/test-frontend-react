import { ApiResponse } from "@interfaces/global";
import { Api } from "../../api";
import { CreateStaffReq, UpdateStaffReq, UserEntity } from "@interfaces/user";
import { toFormData } from "../../../_utils/helper";

export const staffApi = Api.injectEndpoints({
  endpoints: (build) => ({
    listStaff: build.query<ApiResponse<UserEntity[]>, void>({
      query: () => ({ url: "/staff", method: "GET" }),
      keepUnusedDataFor: 0,
    }),
    createStaff: build.mutation<ApiResponse<UserEntity>, CreateStaffReq>({
      query: (body) => {
        const fd = toFormData(body);
        return { url: "/staff", method: "POST", body: fd };
      },
    }),
    updateStaff: build.mutation<ApiResponse<UserEntity>, UpdateStaffReq>({
      query: ({ id, ...payload }) => {
        const fd = toFormData(payload);
        return { url: `/staff/${id}`, method: "PATCH", body: fd };
      },
    }),
    deleteStaff: build.mutation<ApiResponse<null>, number>({
      query: (id) => ({ url: `/staff/${id}`, method: "DELETE" }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useListStaffQuery,
  useCreateStaffMutation,
  useUpdateStaffMutation,
  useDeleteStaffMutation,
} = staffApi;
