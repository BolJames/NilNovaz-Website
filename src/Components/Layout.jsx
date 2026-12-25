import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import FloatingCart from "./FloatingCart";
<<<<<<< HEAD
=======
import FloatingWhatsApp from "./FloatingWhatsApp";
>>>>>>> origin/master


function Layout() {
  const { pathname } = useLocation();
  const isProductsPage = pathname === "/products";

  return (
    <>
      <NavBar />
      <FloatingCart />
<<<<<<< HEAD
=======
      <FloatingWhatsApp />
>>>>>>> origin/master

     

      <div className={isProductsPage ? "" : "tech-theme"}>
        <main>
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

<<<<<<< HEAD
export default Layout;
=======
export default Layout;
>>>>>>> origin/master
