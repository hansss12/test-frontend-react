export interface UserEntity {
  id: number;
  nama: string;
  posisi: string;
  role: "superadmin" | "admin";
  email: string;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
  isSelf: boolean;
}

export interface CreateUserReq {
  nama: string;
  posisi: string;
  role: "superadmin" | "admin";
  email: string;
  password: string;
  photo?: File;
}

export interface UpdateUserReq {
  id: number;
  nama?: string;
  posisi?: string;
  role?: "superadmin" | "admin";
  email?: string;
  password?: string;
  photo?: File;
}

export interface CreateStaffReq {
  nama: string;
  posisi: string;
  email: string;
  password: string;
  photo: File;
}

export interface UpdateStaffReq {
  id: number;
  nama?: string;
  posisi?: string;
  email?: string;
  password?: string;
  photo?: File;
}
