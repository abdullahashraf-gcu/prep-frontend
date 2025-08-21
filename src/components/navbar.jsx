import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import ProfileInfoCard from './Cards/profileinfocard'
import { LuBrain, LuHouse } from 'react-icons/lu'

const Navbar = () => {
  const Location=useLocation();
  
  return (
    <div className='h-16 bg-white/95 backdrop-blur-md border-b border-gray-200/60 shadow-sm sticky top-0 z-30'>
        <div className='container mx-auto flex items-center justify-between h-full px-4 md:px-6'> 
            <Link to={"/dashboard"} className="flex items-center gap-3 group">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200">
                  <LuBrain className="w-5 h-5 text-white" />
                </div>
                <h2 className='text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent'>
                JB SmartPrep
                </h2>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className={`${Location.pathname === "/dashboard" ? "hidden md:hidden" : "hidden md:flex"} items-center gap-2 px-4 py-2 text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-200`}
              >
                <LuHouse className="w-4 h-4" />
                <span className="font-medium">Dashboard</span>
              </Link>
              <ProfileInfoCard/>
            </div>
        </div>
     </div>
  )
}

export default Navbar