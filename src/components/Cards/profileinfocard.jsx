import React, { useState, useEffect, useRef } from 'react'
import { UserContext } from '../../context/userContext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { LuLogOut, LuUser, LuChevronDown } from 'react-icons/lu'
import pp from "../../assets/defaultUser.png"

const ProfileInfoCard = () => {
    const {user,clearUser,loading}=useContext(UserContext);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    
    const navigate = useNavigate();
  
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    
    const handleLogout=()=>{
       
        localStorage.clear();
        sessionStorage.clear();
        clearUser();
        setIsDropdownOpen(false);
        window.location.href = "/";
        
    };

  
    if (loading) {
        return (
            <div className='flex items-center gap-3 px-3 py-2 rounded-lg'>
                <div className='w-10 h-10 bg-gray-200 rounded-full animate-pulse'></div>
                <div className='flex flex-col gap-1'>
                    <div className='w-20 h-3 bg-gray-200 rounded animate-pulse'></div>
                    <div className='w-12 h-2 bg-gray-200 rounded animate-pulse'></div>
                </div>
            </div>
        );
    }

    
    if (!user) {
        return null;
    }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 group"
      >
        <img 
          src={user.profileImageUrl || pp} 
          alt="Profile" 
          className='w-10 h-10 bg-gray-200 rounded-full object-cover border-2 border-white shadow-sm group-hover:shadow-md transition-all duration-200'
          onError={(e) => {
              e.target.src = pp;
          }}
        />
        <div className="hidden md:block text-left">
          <div className='text-sm font-semibold text-gray-800 leading-tight'>
           {user.name || 'User'}
          </div>
          <div className='text-xs text-gray-500'>
            {user.email || 'user@example.com'}
          </div>
        </div>
        <LuChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100">
            <div className="text-sm font-medium text-gray-800">{user.name || 'User'}</div>
            <div className="text-xs text-gray-500 truncate">{user.email || 'user@example.com'}</div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
          >
            <LuLogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfileInfoCard