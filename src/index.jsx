import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Account from "./pages/Account";
import "./styles/index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },

  {
    path: "/login",
    element: <Login />
  },

  {
    path: "/register",
    element: <Register />
  },
  
  {
    path: "/account",
    element: <Account />
  }
]);

const root = createRoot(document.getElementById("root"));

root.render(
  <RouterProvider router={router} />
);