import React, { useContext } from "react"
import{ BrowserRouter as Router,Routes,Route} from"react-router-dom"
import {Toaster}from "react-hot-toast"

import Login from "./pages/auth/login"
import SignUp from "./pages/auth/signup"
import LandingPage from "./pages/landingpage"
import Home from "./pages/home/home"
import Preperation from "./pages/prep/preperation"
import UserProvider, { UserContext } from "./context/userContext"

// Loading component for when user context is initializing
const AppRoutes = () => {
  const { loading } = useContext(UserContext);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/home" element={<LandingPage/>}/>
      <Route path="/" element={<LandingPage/>}/>
      <Route path="dashboard" element={<Home/>}/>
      <Route path="interview-prep/:sessionId" element={<Preperation/>}/>
    </Routes>
  );
};

function App() {
  return (
    <>
    <UserProvider>
     <Router>
       <AppRoutes />
     </Router>

    <Toaster toastOptions={{
      className:"",
      style:{
        fontSize:"10px"
      }
    }}/>
    </UserProvider>
    </>
  )
}

export default App
