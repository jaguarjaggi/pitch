import React, { useState } from 'react';
import { AdminLogin } from './AdminLogin';
import { AdminDashboard } from './AdminDashboard';

export const AdminPage = () => {
    const [isAuth, setIsAuth] = useState(() => {
        return sessionStorage.getItem('pixelspot_admin_auth') === 'true';
    });

    if (!isAuth) {
        return <AdminLogin onLogin={() => setIsAuth(true)} />;
    }

    return <AdminDashboard onLogout={() => setIsAuth(false)} />;
};
