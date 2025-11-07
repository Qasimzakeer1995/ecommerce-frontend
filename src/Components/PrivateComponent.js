import React from "react";
import { useNavigate , Outlet, Navigate } from "react-router-dom";

const PrivateComponent = () => {
    const auth = localStorage.getItem('user');
    return auth?<Outlet />:<Navigate to="/signup" />
}

export default PrivateComponent;