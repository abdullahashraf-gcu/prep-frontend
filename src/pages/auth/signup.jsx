import React, { useState, useEffect } from 'react'
import {useNavigate} from "react-router-dom"
import Input from '../../components/inputs/input'
import ProfilePhotoSelector from '../../components/profilePhotoSelector'
import { validateEmail } from '../../utils/helper'
import uploadImage from '../../utils/uploadimage'
import axiosInstance from '../../utils/axiosinstance'
import { API_PATHS } from '../../utils/apiPaths'
import { UserContext } from '../../context/userContext';
import { useContext } from 'react'

const SignUp = ({setCurrentPage}) => {
  const[profilePic,SetProfilePic]=useState(null)
  const[fullName,setFullName]=useState("")
  const[email,setEmail]=useState("")
  const[password, setPassword]=useState("")
  const [error,setError]= useState({})
  const {user, updateUser, loading}=useContext(UserContext);
  let profileImageUrl;
 
  const navigate = useNavigate();


  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard");
    }
  }, [user, loading, navigate]);

  const handleLogin= async(e)=>{
     e.preventDefault();
     if(!fullName){
      setError({
        type:"name",
        message:"Please enter your full name"
      })
      return;
     }
     if(!validateEmail(email)){
           setError({
             type:"email",
             message: "Please enter a valid email"
           })
           return;
          }
    if(!password || password.length<8){
      setError({
        type:"password",
        message: "Please enter a valid password "
      })
      return;
    }
  
      setError({type:"null",message:"null"})
  
      try {
        if(profilePic){
          const imgUpRes = await uploadImage(profilePic);
          profileImageUrl = imgUpRes.imageUrl||"";
        }

        const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
          name:fullName,
          email,
          password,
          profileImageUrl
        })

        const {token}= response.data;
        
      if(token){
        localStorage.setItem("token",token);
        console.log(user)
        updateUser(response.data)
        console.log(user)
        navigate("/dashboard")
      }
      } catch (error) {
           console.log(error)
        if(error.response && error.response.data.message){
          setError({
            type:"pass",
            message:error.response.data.message
          })
      }else{
        setError({
          type:"pass",
          message:"Something went wrong at Login Api call , Please try again later"
        })
      }
    }
  };


  if (loading) {
    return (
      <div className='w-[90vw] md:w-[33vw] p-7 flex items-center justify-center'>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
     <div className='w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center'>
         <h3 className='text-lg font-semibold text-black'>Create an Account</h3>
         <p className='text-xs text-slate-700 mt-[5px] mb-6'>Enter your details and Join the hustle</p>
        <form onSubmit={handleLogin}>
          <ProfilePhotoSelector image={profilePic} setImage={SetProfilePic}/>
          <div className='grid grid-cols-1 gap-2'>
          <Input
          value={fullName}
          onChange={(e)=>setFullName(e.target.value)}
          label="Full Name"
          placeholder="Enter your fullname"
          type="text"/>
          {(error&& error.type==="name")&& (<p className='text-red-500 text-xs pb-2.5'>{error.message}</p>)}

          <Input
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          label="email address"
          placeholder="abc@example.com"
          type="text"/> 
          {(error&& error.type==="email")&& (<p className='text-red-500 text-xs pb-2.5'>{error.message}</p>)}

          <Input
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          label="Password"
          placeholder="Enter Min 8 characters password"
          type="password"/>
    
          {(error&& error.type==="password"||error.type==="pass")&& (<p className='text-red-500 text-xs pb-2.5'>{error.message}</p>)}

    
          <button type='submit' className='btn-primary'>
            Sign Up
          </button>
          <p className='text-[13px] text-slate-800 mt-3 text-center'>
            Already have an Account? {"  "} 
            <button className='font-medium text-primary underline cursor-pointer' onClick={()=>{
              setCurrentPage("login")
            }}> Login</button>
          </p>
            </div>
        </form>
        </div>
  )
}

export default SignUp