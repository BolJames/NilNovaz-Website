import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import FloatingCart from "./FloatingCart";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import FloatingWhatsApp from "./FloatingWhatsApp";
>>>>>>> origin/master
=======
import FloatingWhatsApp from "./FloatingWhatsApp";
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f


function Layout() {
  const { pathname } = useLocation();
  const isProductsPage = pathname === "/products";

  return (
    <>
      <NavBar />
      <FloatingCart />
<<<<<<< HEAD
<<<<<<< HEAD
=======
      <FloatingWhatsApp />
>>>>>>> origin/master
=======
      <FloatingWhatsApp />
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f

     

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
<<<<<<< HEAD
export default Layout;
=======
export default Layout;
>>>>>>> origin/master
=======
export default Layout;
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
