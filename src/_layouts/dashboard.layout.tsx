import WarningModal from "@components/modal/WarningModal";
import { useCallback, useState } from "react";
import { Outlet } from "react-router";
import { useAppDispatch, useAppSelector } from "../_store";
import { deleteTokenAuth } from "../_store/auth";
import { getInitials } from "../_utils/helper";
import Container from "./container.layout";
import Sidebar from "./sidebar.layout";

const DashboardLayout: React.FC = () => {
  const [navbarActive, setNavbarActive] = useState<boolean>(true);
  const dispatch = useAppDispatch();
  const toggleSidebar = (): void => {
    setNavbarActive((prev) => !prev);
  };
  const handleLogout = useCallback(() => {
    dispatch(deleteTokenAuth());
  }, []);
  const { user } = useAppSelector((state) => state.auth);
  const [modalLogout, setModalLogout] = useState<boolean>(false);
  const handleModalLogout = () => {
    setModalLogout(!modalLogout);
  };
  return (
    <div className="flex">
      <Sidebar active={navbarActive} toggleSidebar={toggleSidebar} />
      <Container
        className={`${navbarActive ? "w-[calc(100vw-250px)]" : "w-full"}`}
      >
        <div className="flex justify-between p-4">
          <h1 className="text-3xl font-bold">Admin Portal</h1>
          <div className="flex justify-start gap-4 items-center">
          </div>
          <div className="flex justify-start items-center gap-3">
            <div className="flex justify-center p-2 rounded-full bg-gradient-to-b from-[#34D399] to-[#5E9CD6] min-w-[36px]">
              <p className="text-white font-semibold text-sm">
                {getInitials(user?.nama as string)}
              </p>
            </div>
            <div className="flex flex-col">
              <p className="text-sm font-semibold">{user?.nama}</p>
              <p className="text-xs font-normal">
                {user?.role}
              </p>
            </div>
            <div className="h-full w-[1px] bg-[#D9D9D9]"></div>
            <button
              onClick={handleModalLogout}
              className="text-[#CF0606] cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
        <div className="p-4">
          <Outlet />
        </div>
      </Container>
      <WarningModal
        isOpen={modalLogout}
        onClose={handleModalLogout}
        onConfirm={async () => {
          try {
            handleLogout();
          } catch (error) {
            console.log(error);
          }
        }}
        title="Konfirmasi Log out"
        subtitle="Apakah Anda yakin ingin keluar?"
        confirmTitle="Ya, Keluar"
        rejectTitle="Tidak"
      />
    </div>
  );
};

export default DashboardLayout;
