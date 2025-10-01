import DeleteModal from "@components/modal/DeleteModal";
import { HeaderUser } from "@data/table/User";
import { UserEntity } from "@interfaces/user";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { ColoredDots, EmptyState } from "../../assets";
import SuccessModal from "../../components/modal/SuccessModal";
import SvgRecolor from "../../components/SVGRecolor";
import { Table } from "../../components/Table";
import { menu1 } from "../../constant/icon";
import { useDeleteDoctorMock, useListDoctorsMock } from "./useListDoctorMock";
import { FullPageLoader } from "@components/Loader";

export const userPath = "/doctor";
const UserPage = () => {
  const { data, refetch } = useListDoctorsMock();
  const [deleteDoctor, { isLoading }] = useDeleteDoctorMock();
  const [modal, setModal] = useState({ success: false, delete: false });
  const [selectedId, setSelectedId] = useState<number>()
  const [listDeleted, setListDeleted] = useState<number[]>([])
  const toggleModal = (key: "success" | "delete") => {
    setModal((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  const filteredData = useMemo<UserEntity[]>(() => {
    const rows = data?.data ?? [];
    if (!listDeleted.length) return rows;
    const hidden = new Set(listDeleted);
    return rows.filter((r) => !hidden.has(r.id));
  }, [data, listDeleted]);
  const handleDelete = async () => {
    try {
      if (selectedId) {
        const res = await deleteDoctor();
        if (res.success) {
          setListDeleted((prev) => (prev.includes(selectedId) ? prev : [...prev, selectedId]));
          toggleModal("delete");
          await refetch();
          setListDeleted(prev => ([...prev, selectedId]))
          setTimeout(() => {
            toggleModal("success");
          }, 350);
        }
      }
    } catch (error) {
      toast.error("Gagal menghapus (mock)");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <FullPageLoader visible={isLoading} text="memuat..." />
      <div className="w-full bg-white rounded-2xl relative p-4">
        <img src={ColoredDots} className="w-[80px] absolute right-2 top-2" />
        <div className="flex justify-start items-center gap-2">
          <div className="p-2 rounded-full bg-gradient-to-b from-[#5E9CD6] to-[#34D399]">
            <SvgRecolor svg={menu1} color="#ffffff" height="20" width="20" />
          </div>
          <h1 className="text-xl font-bold">List Doctor</h1>
        </div>
        {filteredData !== undefined ? (
          <div className="col-span-1 mt-5">
            <div className="flex flex-col mt-5">
              <div className="overflow-x-auto">
                <div className="align-middle inline-block min-w-full">
                  <div className="overflow-hidden shadow-2xl rounded-s-lg bg-white">
                    <Table<UserEntity>
                      columns={HeaderUser(toggleModal, setSelectedId)}
                      data={filteredData}
                      loading={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center mt-5">
            <img src={EmptyState} className="w-[350px]" />
            <h3 className="text-lg font-semibold mt-4">
              Proyek tidak tersedia
            </h3>
            <p className="text-base">saat ini masih belum tersedia projek</p>
          </div>
        )}
        <SuccessModal
          isOpen={modal.success}
          onClose={() => toggleModal("success")}
          title={"Delete Berhasil"}
          subtitle={
            "User sudah berhasil di hapus"
          }
        />
        <DeleteModal
          isOpen={modal.delete}
          onClose={() => toggleModal("delete")}
          title="Konfirmasi Hapus User"
          subtitle="Apakah Anda yakin ingin menghapus user ini?"
          onConfirm={() => {
            void handleDelete();
          }}
        />
      </div>
    </div>
  );
};

export default UserPage;
