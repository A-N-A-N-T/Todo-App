import { Navigate } from "react-router-dom";

export default function Protected({children}){
    if(!localStorage.getItem('email')){
        return <Navigate to="/Signin" replace />
    }
    return children
}