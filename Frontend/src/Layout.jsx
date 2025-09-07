import { Outlet, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";

const Layout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <NavBar />
      <main className="flex-1 flex flex-col overflow-auto p-4">
        <div className="flex-grow h-full ">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
