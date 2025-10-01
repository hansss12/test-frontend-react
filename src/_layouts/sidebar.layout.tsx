import SvgRecolor from "@components/SVGRecolor";
import { menu1 } from "@constant/icon";
import { adminMenuItem, MenuItem, superAdminMenuItem } from "@constant/sidebar-menu";
import { useAppSelector } from "../_store";
import { NavLink, useLocation } from "react-router";
import { CompanyLogo, DotsBottom } from "../assets";

interface SidebarProps {
  active: boolean;
  toggleSidebar: () => void;
}
const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const buildPath = (item: MenuItem, parent?: MenuItem) => {
  const base = `/${slugify(item.name)}`;
  if (!parent) return base;
  return `/${slugify(parent.name)}${base}`;
};

const Sidebar: React.FC<SidebarProps> = ({ active }) => {
  const location = useLocation();
  const { user } = useAppSelector(state => state.auth)
  const isSuperAdmin = user?.role === "superadmin"
  const renderLink = (item: MenuItem, path: string) => {
    const active =
      location.pathname === path || location.pathname.startsWith(path + "/");
    return (
      <NavLink
        key={path}
        to={path}
        className={({ isActive }) =>
          `transition-all duration-500 p-2 cursor-pointer rounded-xl relative ${isActive || active
            ? "bg-gradient-to-r from-[#5E9CD6] to-[#FFFFFF] text-white"
            : "text-slate-800 hover:text-[#5E9CD6] hover:font-semibold"
          }`
        }
      >
        {active || location.pathname === path ? (
          <div className="absolute left-0 h-full top-0 bg-[#5E9CD6] w-2" />
        ) : null}
        <div className="flex items-center gap-2 ml-4">
          {active || location.pathname === path ? (
            <SvgRecolor svg={menu1} color="#FFFFFF" height="20" width="20" />
          ) : (
            <SvgRecolor svg={menu1} color="#000000" height="20" width="20" />
          )}
          <p
            className={`text-base ${active ? "font-semibold" : "font-normal"}`}
          >
            {item.name}
          </p>
        </div>
      </NavLink>
    );
  };
  return (
    <aside
      className={`z-[999] max-h-screen h-screen overflow-auto relative top-0 transition-all flex flex-col justify-between ${active ? "left-0 w-[250px]" : "-left-[250px] w-[0%]"
        }`}
    >
      <div className="flex flex-col">
        <div className="flex justify-center py-6 w-full">
          <img src={CompanyLogo} alt="kai-logo" className="h-[100px] object-contain w-[200px]" />
        </div>
        <div className="w-full h-[1px] bg-[#5E9CD6]"></div>
      </div>
      <div className="flex flex-col w-full h-full">
        <div className="mt-2">
          <h2 className="font-semibold text-lg px-4">Menu</h2>
        </div>

        {isSuperAdmin ? superAdminMenuItem?.map((parent) => {
          return (
            <div key={parent.name} className="mt-1">
              <div className="flex flex-col">
                {renderLink(parent, parent.path ? parent.path : buildPath(parent))}
              </div>
            </div>
          );
        }) : adminMenuItem?.map((parent) => {
          return (
            <div key={parent.name} className="mt-1">
              <div className="flex flex-col">
                {renderLink(parent, parent.path ? parent.path : buildPath(parent))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="">
        <div className="bg-gradient-to-b from-[#FFFFFF] to-[#5E9CD6] h-[180px] relative">
          <img
            src={DotsBottom}
            alt="login-dots-1"
            className="absolute left-0 bottom-0 w-16 h-16"
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
