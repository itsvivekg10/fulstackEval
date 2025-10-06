import React, { useEffect, useState } from 'react';
import AdminDashboard from './adminDashboard';
import UserDashBoard from './userDashBoard';

const Dashboard = () => {
    const [userRole, setUserRole] = useState(null);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const userData = localStorage.getItem('user');
        
        if (userData) {
            try {
                const parsedUser = JSON.parse(userData);
                setUserRole(parsedUser.role);
                setUserName(parsedUser.userName || 'User');
            } catch (error) {
                console.error('Error parsing user data:', error);
                // Handle error - redirect to login
                window.location.href = '/login';
            }
        } else {
            // Redirect to login if no user data
            window.location.href = '/login';
        }
    }, []);

    if (!userRole) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            {/* Common header */}
            <header className="bg-white shadow-sm p-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Welcome, {userName}!
                </h1>
                <p className="text-gray-600">Role: {userRole}</p>
            </header>

            {/* Role-based content */}
            {userRole === 'admin' && (
               <AdminDashboard/>
            )}

            {userRole === 'user' && (
            <UserDashBoard/>
            )}
        </div>
    );
}

export default Dashboard;