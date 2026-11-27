import {Link, Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div>
      <nav>
        <Link to="/home">Home</Link>
        {" | "}
        <Link to="/cart">Cart</Link>
      </nav>

      <Outlet />
    </div>
  );
}
