import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#04070c] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-100">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative z-10">
        <NavBar />

        <main className="mx-auto max-w-7xl px-6 py-8">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Layout;