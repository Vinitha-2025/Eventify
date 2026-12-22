
import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function ProtectedRoute({children}){

    const location = useLocation()
    const {user,loading} = useAuth()

    if(loading){
        return <p className="text-center mt-10">Loading...</p>
    }

    if(!user){
        return <Navigate to="/login" state={{from: location}} replace />
    }

    return children
}

export default ProtectedRoute
