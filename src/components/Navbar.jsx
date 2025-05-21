import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider"; // You'll implement this in Phase 3
import { FiLogOut } from "react-icons/fi";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold">🎨 HobbyHub</Link>

        <ul className="flex space-x-4 items-center">
          <NavLink to="/" className="hover:underline">Home</NavLink>
          <NavLink to="/groups" className="hover:underline">All Groups</NavLink>
          {user && (
            <>
              <NavLink to="/createGroup" className="hover:underline">Create Group</NavLink>
              <NavLink to="/myGroups" className="hover:underline">My Groups</NavLink>
            </>
          )}
          {!user ? (
            <>
              <NavLink to="/login" className="hover:underline">Login</NavLink>
              <NavLink to="/register" className="hover:underline">Register</NavLink>
            </>
          ) : (
            <div className="relative group">
              <img
                src={user.photoURL}
                alt="User"
                className="w-8 h-8 rounded-full border-2"
              />
              <div className="absolute hidden group-hover:block bg-white text-black p-2 rounded shadow top-10 right-0 z-10">
                {user.displayName}
                <button
                  onClick={logout}
                  className="block w-full text-left text-red-600 mt-2"
                >
                  <FiLogOut className="inline mr-1" /> Logout
                </button>
              </div>
            </div>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
