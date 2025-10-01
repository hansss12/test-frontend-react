import { ApiResponse } from "@interfaces/global";
import { UserEntity } from "@interfaces/user";
import { delay } from "../_utils/helper";

export const DOCTORS: Array<
  Pick<UserEntity, "id" | "nama" | "posisi" | "email">
> = [
  {
    id: 1,
    nama: "dr. Andi Pratama",
    posisi: "Sp. Penyakit Dalam",
    email: "andi.pd@hospital.com",
  },
  {
    id: 2,
    nama: "dr. Siti Rahma",
    posisi: "Sp. Anak",
    email: "siti.anak@hospital.com",
  },
  {
    id: 3,
    nama: "dr. Budi Santoso",
    posisi: "Sp. Bedah",
    email: "budi.bedah@hospital.com",
  },
  {
    id: 4,
    nama: "dr. Rina Kartika",
    posisi: "Sp. Saraf",
    email: "rina.saraf@hospital.com",
  },
  {
    id: 5,
    nama: "dr. Danu Prakoso",
    posisi: "Sp. Jantung",
    email: "danu.jantung@hospital.com",
  },
];

export function mapDoctorsToUsers(): UserEntity[] {
  return DOCTORS.map((d) => ({
    id: d.id,
    nama: d.nama,
    posisi: d.posisi,
    role: "admin",
    email: d.email,
    photoUrl: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isSelf: false,
  }));
}
export async function fetchDoctorsMock(): Promise<ApiResponse<UserEntity[]>> {
  delay(500);
  return {
    success: true,
    message: "Doctors fetched (mock)",
    response_code: 200,
    data: mapDoctorsToUsers(),
  };
}
export async function deleteDoctorMock(): Promise<ApiResponse<null>> {
  delay(500);
  return {
    success: true,
    message: "Doctor deleted (mock)",
    response_code: 200,
    data: null,
  };
}
