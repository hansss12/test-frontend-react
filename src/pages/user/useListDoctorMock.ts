import { ApiResponse } from "@interfaces/global";
import { UserEntity } from "@interfaces/user";
import { deleteDoctorMock, fetchDoctorsMock } from "../../mocks/doctor";
import { useCallback, useEffect, useState } from "react";

export function useListDoctorsMock() {
  const [data, setData] = useState<ApiResponse<UserEntity[]> | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetchDoctorsMock();
    setData(res);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    data,
    loading,
    refetch: load,
  };
}

export function useDeleteDoctorMock() {
  const [loading, setLoading] = useState(false);

  const remove = useCallback(async () => {
    setLoading(true);
    const res = await deleteDoctorMock();
    setLoading(false);
    return res;
  }, []);

  return [remove, { isLoading: loading }] as const;
}
