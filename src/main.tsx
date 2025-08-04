import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// Import all your page components
import Homepage from "./pages/Homepage.tsx";
import About from "./pages/About.tsx";
import Contactpage from "./pages/Contactpage.tsx";
import NotFound from "./pages/NotFound.tsx";
import ArticlePage from "./pages/ArticlePage.tsx";
import Layout from "./components/layout.tsx";
// Import the new Layout component

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true, // This makes the Homepage the default child route for "/"
        element: <Homepage />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contactpage />,
      },
      {
        path: "article/:id",
        element: <ArticlePage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
