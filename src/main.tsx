import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Nav from "./components/nav.tsx";
import Contact from "./components/contact.tsx";
import Homepage from "./pages/Homepage.tsx";
import About from "./pages/About.tsx";
import Contactpage from "./pages/Contactpage.tsx";
import NotFound from "./pages/NotFound.tsx";

import ArticlePage from "./pages/ArticlePage.tsx";
ArticlePage;

//routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />,
    errorElement: <NotFound />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/article/:id",
    element: <ArticlePage />,
    errorElement: <NotFound />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main className="flex flex-col min-h-screen">
      <Nav />
      <div className="flex-grow">
        <RouterProvider router={router} />
      </div>
      <Contact />
    </main>
  </StrictMode>
);
