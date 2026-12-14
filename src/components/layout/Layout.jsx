import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only rounded-lg bg-navy px-4 py-2 text-sm text-white focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-[100]"
      >
        رفتن به محتوای اصلی
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
