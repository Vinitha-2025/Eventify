
import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function ProtectedRoute({children}){

    const location = useLocation()
    const {user,load} = useAuth()

    if(load){
        return <p className="text-center mt-10">Loading...</p>
    }

    if(!user){
        return <Navigate to="/login" state={{from: location, eventName: location.state?.event?.name || location.state?.event?.data?.name}} replace />
    }

    return children
}

export default ProtectedRoute
