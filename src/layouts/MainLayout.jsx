import { Outlet } from "react-router-dom";

import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import CTA from '../components/common/CTA';

function MainLayout() {
  return (
    <>
      <Navbar />
       <main>
          <Outlet />
      </main>
      <CTA />
      <Footer />
    </>
  );
}

export default MainLayout;