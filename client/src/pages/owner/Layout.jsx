import { Outlet } from "react-router-dom";
import NavbarOwner from "../../components/owner/NavbarOwner";
import SideBar from "../../components/owner/SideBar";
import { useAppContext } from "../../context/AppContext";
import { useEffect } from "react";

const Layout = () => {
  const { isOwner, user, navigate } = useAppContext();

  useEffect(() => {
    if (!isOwner && (user || !localStorage.getItem("token"))) {
      navigate("/");
    }
  }, [isOwner, user, navigate]);

  if (!isOwner) return null;

  return (
    <div className="flex min-h-screen flex-col">
      <NavbarOwner />
      <div className="flex flex-1">
        <SideBar />
        <main className="min-w-0 flex-1 pb-10"><Outlet /></main>
      </div>
    </div>
  );
};

export default Layout;
