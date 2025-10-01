import { LoginI, LoginReqI } from "../../../interfaces/login";
import { Api } from "../../api";

export const userApi = Api.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginI, LoginReqI>({
      query(body) {
        return {
          url: "/auth/login",
          method: "POST",
          body,
        };
      },
    }),
    logout: build.mutation<LoginI, void>({
      query(body) {
        return {
          url: "/auth/logout",
          method: "GET",
          body,
        };
      },
    }),
    checkToken: build.query<void, void>({
      query() {
        return {
          url: "/auth/checkToken",
          method: "GET",
        };
      },
    }),
  }),
  overrideExisting: false,
});

export const { useLoginMutation, useLogoutMutation, useCheckTokenQuery } =
  userApi;
