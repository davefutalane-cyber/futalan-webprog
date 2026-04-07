import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,83,45,0.12),_transparent_25%),linear-gradient(180deg,#04070c_0%,#050a11_55%,#04070c_100%)] text-slate-100">
      <div className="min-h-screen bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]">
        <NavBar />
        <main className="mx-auto max-w-7xl px-6 py-10">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;