
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingContact from "../components/FloatingContact";


function MainLayout() {
  return (
    <>
      <ScrollToTop />
      
      <Navbar />

      {/* Page content changes depending on the route */}
      <main>
        <Outlet />
      </main>

      <Footer />

      <FloatingContact />
    </>
  );
}

export default MainLayout;