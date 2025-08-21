import React, { useContext, useEffect } from 'react'
import { UserContext } from '../../context/userContext'
import { useNavigate } from 'react-router-dom'
import Navbar from '../navbar'
import Loader from '../loaders/loaders'

const DashboardLayout = ({children}) => {
    const {user, loading}= useContext(UserContext)
    const navigate = useNavigate();
    
    useEffect(() => {
        if (!loading && !user) {
            navigate('/');
        }
    }, [user, loading, navigate]);
    
    
    if (loading) {
        return (
           <Loader/>
        );
    }
    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        );
    }

  return (
    <div>
        <Navbar/>
        <div>{children}</div>
    </div>
  )
}

export default DashboardLayout