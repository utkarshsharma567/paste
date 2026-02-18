import React from "react";
import { Outlet, Link } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar/>

      {/* Yahan pages render honge */}
      <Outlet />
    </>
  );
};

export default Layout;
