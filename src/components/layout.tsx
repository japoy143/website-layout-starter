import { Outlet } from "react-router-dom";
import Nav from "./nav.tsx"; // Adjust the path as needed
import Contact from "./contact.tsx"; // Adjust the path as needed

const Layout = () => {
  return (
    <main className="flex flex-col min-h-screen">
      <Nav />
      <div className="flex-grow">
        <Outlet />
      </div>
      <Contact />
    </main>
  );
};

export default Layout;
