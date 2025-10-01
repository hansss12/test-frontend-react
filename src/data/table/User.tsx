import { UserEntity } from "@interfaces/user";
import Button from "../../components/Button";
import { Columns } from "../../components/Table";
import SvgRecolor from "@components/SVGRecolor";
import { documentIcon } from "@constant/icon";
import moment from "moment";

export const HeaderUser = (
  toggleModal: (key: "success" | "delete") => void,
  setSelectedId: React.Dispatch<React.SetStateAction<number | undefined>>,
): Columns<UserEntity>[] => {
  return [
    {
      fieldId: "index",
      label: "No",
    },
    {
      fieldId: "nama",
      label: "Nama",
      renderHeader: () => (
        <div className="flex justify-start">
          <p>Nama</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-start items-center gap-2">
          {data?.photoUrl ? (
            <img
              src={`${import.meta.env.VITE_APP_REST_HOST}${data?.photoUrl}`}
              className="rounded-full h-8 w-8 object-cover"
            />
          ) : null}
          <p className="font-normal">{data?.nama}</p>
        </div>
      ),
    },
    {
      fieldId: "email",
      label: "Email",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Email</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{data?.email}</p>
        </div>
      ),
    },
    {
      fieldId: "role",
      label: "Role",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Role</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          {data?.role === "admin" ? (
            <span className="inline-flex items-center rounded-md bg-gray-600/10 px-2 py-1 text-xs font-medium text-gray-600 inset-ring inset-ring-gray-600/20">
              Admin
            </span>
          ) : (
            <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 inset-ring inset-ring-red-600/10">
              Super Admin
            </span>
          )}
        </div>
      ),
    },
    {
      fieldId: "posisi",
      label: "Posisi",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Posisi</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{data?.posisi}</p>
        </div>
      ),
    },
    {
      fieldId: "created_at",
      label: "Joined At",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Joined At</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{moment(data?.createdAt).format("MMMM Do YYYY")}</p>
        </div>
      ),
    },
    {
      fieldId: "id",
      label: "Aksi",
      renderHeader: () => (
        <div className="flex justify-start">
          <p>Aksi</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-start gap-10 w-full">
          {data?.isSelf ? null :
            <div className="w-fit">
              <Button
                leftIcon={
                  <SvgRecolor
                    color="#CF0606"
                    svg={documentIcon}
                    height="24"
                    width="24"
                  />
                }
                onClick={() => {
                  setSelectedId(data?.id!)
                  toggleModal("delete")
                }}
                title={"Hapus"}
                type="button"
                className="bg-transparent !px-0 font-normal !text-[#CF0606]"
              />
            </div>
          }
        </div>
      ),
    },
  ];
};
