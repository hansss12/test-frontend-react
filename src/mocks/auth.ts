import { ApiResponse } from "@interfaces/global";
import { DataLogin, LoginReqI, Profile } from "@interfaces/login";
import { delay } from "../_utils/helper";

export const DUMMY_ACCOUNTS: Record<
  string,
  { password: string; profile: Profile; token: string }
> = {
  "raihan@company.com": {
    password: "Superadmin123!",
    token: "dummy.superadmin.token",
    profile: {
      id: 1,
      nama: "Raihan Aqil",
      posisi: "Owner",
      role: "superadmin",
      email: "raihan@company.com",
      photoUrl: null,
    },
  },
  "admin@company.com": {
    password: "Pass1234!",
    token: "dummy.admin.token",
    profile: {
      id: 2,
      nama: "Agus",
      posisi: "Staff",
      role: "admin",
      email: "admin@company.com",
      photoUrl: null,
    },
  },
};

export async function dummyLogin(
  payload: LoginReqI
): Promise<ApiResponse<DataLogin>> {
  const { email, password } = payload;
  await delay(500);

  const rec = DUMMY_ACCOUNTS[email?.trim().toLowerCase()];
  if (!rec || rec.password !== password) {
    return {
      success: false,
      message: "Invalid credentials",
      response_code: 401,
      data: { token: "", user: rec?.profile },
    };
  }

  return {
    success: true,
    message: "Login success (dummy)",
    response_code: 200,
    data: { token: rec.token, user: rec.profile },
  };
}
