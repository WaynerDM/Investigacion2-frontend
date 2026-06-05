import { Link } from "@tanstack/react-router"
import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext"

const NavBar = () => {
  const { user, logout } = useContext(AuthContext)

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow">
      <div className="flex gap-4">
        <Link to="/" className="text-lg font-medium hover:text-gray-300">
          Home
        </Link>

        {user && user.role === "admin" && (
          <Link to="/users" className="text-lg font-medium hover:text-gray-300">
            Users
          </Link>
        )}
      </div>

      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span>{user.email}</span>

            <button
              onClick={logout}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login" className="text-lg font-medium hover:text-gray-300">
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}

export default NavBar