import React from "react";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Store from "../pages/store/Store";
import { Route, Routes } from "react-router-dom";
import Services from "../pages/services/Services";
import Login from "../pages/admin/login/Login";
import Register from "../pages/admin/register/Register";
import AddProduct from "../components/admin/addProduct/AddProducts";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/about",
      element: <About />,
    },

    {
      link: "/store",
      element: <Store />,
    },
    {
      link: "/services",
      element: <Services />,
    },
    {
      link: "/login",
      element: <Login />,
    },
    {
      link: "/register",
      element: <Register />,
    },
    {
      link: "/addProduct",
      element: <AddProduct />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item) => (
          <Route path={item.link} element={item.element} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
