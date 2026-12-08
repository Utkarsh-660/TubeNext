import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar.jsx";

function Layout() {

  console.log("checking layout ")
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;