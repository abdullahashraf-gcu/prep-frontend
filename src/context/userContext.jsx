import React ,{createContext,useState,useEffect} from "react"
import axiosInstance from "../utils/axiosinstance"
import { API_PATHS } from "../utils/apiPaths"

export const UserContext = createContext();

const UserProvider =({children})=>{
    const [user,setUser]= useState(null);
    const [loading,setLoading]=useState(true);
   

     const fetchUser = async () => {
    try {
      const accessToken = localStorage.getItem("token");
      if (!accessToken) {
        setLoading(false);
        return;
      }

      const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
      if (response.data && response.data.user) {
        setUser(response.data.user);
      } else {
        console.error("Invalid response format");
        clearUser();
      }
    } catch (error) {
      console.error("User not authenticated", error);
      if (error.response && error.response.status === 401) {
        clearUser(); 
      }
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
       
        fetchUser();
    }, []);

   
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (!document.hidden && localStorage.getItem("token")) {
                fetchUser();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

  
    const refreshUser = () => {
        setLoading(true);
        fetchUser();
    };

    const updateUser = (userData)=>{
        setUser(userData);
        if (userData.token) {
            localStorage.setItem("token",userData.token)
        }
    };
    
    const clearUser= ()=>{
        setUser(null);
        localStorage.removeItem("token");
    }
    
    return (
        <UserContext.Provider value={{user,loading,updateUser,clearUser,refreshUser}}>
            {children}
        </UserContext.Provider>
    )
}
export default UserProvider;