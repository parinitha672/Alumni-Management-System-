import { Link, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div>
      <nav>
        <h2>Alumni Management System</h2>

        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/events">Events</Link>
        <Link to="/jobs">Job</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default MainLayout;