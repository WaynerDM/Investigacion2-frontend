import UsersList from "../Components/UsersList"
import Login from "../Components/Login"
import AddUserButton from "../Components/AddUserButton"
import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext.jsx"

const UsersPage = () => {
  const { user } = useContext(AuthContext)

  if (!user) {
    return <Login />
  }

  if (user.role !== "admin") {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold text-red-600">Acceso denegado</h2>
        <p>Solo los usuarios con rol admin pueden acceder a esta página.</p>
      </div>
    )
  }

  return (
    <div className="p-4">
      <AddUserButton />
      <UsersList />
    </div>
  )
}

export default UsersPage