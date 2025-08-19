import { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { GetProfile } from "../api/api";
import SessionHelper from "../helper/SessionHelper";
import { FaUser, FaSignOutAlt, FaTachometerAlt, FaCog, FaAngleLeft } from "react-icons/fa";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [collapsed, setCollapsed] = useState(false); 
  const navigate = useNavigate();

  useEffect(() => {
    GetProfile().then(res => {
      if (res) setUser(res);
      else {
        SessionHelper.logout();
        navigate("/login");
      }
    });
  }, [navigate]);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl font-semibold">Loading your profile...</p>
      </div>
    );
  }

  const handleLogout = () => {
    SessionHelper.logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside
        className={`bg-white shadow-lg flex flex-col transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          {!collapsed && <h1 className="text-2xl font-bold text-blue-600">Dashboard</h1>}
          <button
            className="text-gray-700 text-xl"
            onClick={() => setCollapsed(!collapsed)}
          >
            <FaAngleLeft
              className={`transform transition-transform duration-300 ${
                collapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded hover:bg-blue-100 ${
                isActive ? "bg-blue-200 font-semibold" : ""
              }`
            }
          >
            <FaTachometerAlt />
            {!collapsed && "Home"}
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded hover:bg-blue-100 ${
                isActive ? "bg-blue-200 font-semibold" : ""
              }`
            }
          >
            <FaUser />
            {!collapsed && "Profile"}
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded hover:bg-blue-100 ${
                isActive ? "bg-blue-200 font-semibold" : ""
              }`
            }
          >
            <FaCog />
            {!collapsed && "Settings"}
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-2 mt-4 text-red-600 rounded hover:bg-red-100 w-full"
          >
            <FaSignOutAlt />
            {!collapsed && "Logout"}
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-6">
          Welcome, {user.name}!
        </h2>

        <div className="bg-white p-6 rounded shadow">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Username:</strong> {user.username}</p>
        </div>
      </main>
    </div>
  );
}
