import { ApiResponse } from "@interfaces/global";
import { createSlice } from "@reduxjs/toolkit";
import { DataLogin, Profile } from "../../interfaces/login";

export interface AuthStateI {
  accessToken?: string;
  user?: Profile;
}

const initialState: AuthStateI = {
  accessToken: undefined,
  user: undefined,
};

type LoginInfoPayload = {
  payload: ApiResponse<DataLogin>;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    saveTokenAuth: (state: AuthStateI, { payload }: LoginInfoPayload) => {
      state.accessToken = payload.data.token;
      state.user = payload.data.user;
    },
    deleteTokenAuth: (state) => {
      state.accessToken = undefined;
      state.user = undefined;
    },
  },
});

export const { saveTokenAuth, deleteTokenAuth } = authSlice.actions;

export default authSlice.reducer;
