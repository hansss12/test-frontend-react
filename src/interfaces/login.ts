export interface User {
  id: string;
  email: string;
  username: string;
  role: string;
}

export interface LoginReqI {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginI {
  success: boolean;
  response_code: number;
  message: string;
  data: DataLogin;
  error: Error;
}

export interface DataLogin {
  token: string;
  user: Profile;
}

export interface Profile {
  id: number;
  nama: string;
  posisi: string;
  role: string;
  email: string;
  photoUrl: any;
}
export interface MenusI {
  id: number;
  name: string;
  children?: Children[];
  path?: string;
}

export interface Children {
  id: number;
  name: string;
  path?: string;
  parentId: number;
}
