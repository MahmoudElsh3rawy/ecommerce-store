import React, { useEffect } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';

const ProtectedRoutes = ({ isAuth, children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const targetUrl = location.pathname + location.search;

    useEffect(() => {
        if (!isAuth) {
            // Use the navigate function to redirect inside the useEffect
            navigate(`/login?redirect=${encodeURIComponent(targetUrl)}`);
        }
    }, [isAuth, navigate, targetUrl]);

    return children ? children : <Outlet />;
};

export default ProtectedRoutes;
