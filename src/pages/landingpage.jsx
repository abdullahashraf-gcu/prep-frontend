import { useEffect, useState } from "react";
import React from "react";
import { APP_FEATURES } from "../utils/data";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/hero.png";
import Login from "./auth/login";
import SignUp from "./auth/signup";
import Modal from "../components/modal";
import { useContext } from "react";
import { UserContext } from "../context/userContext";
import ProfileInfoCard from "../components/Cards/profileinfocard";
import Footer from "@/components/footer";

const LandingPage = () => {
  const {user, loading}= useContext(UserContext);
  const navigate = useNavigate();

  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");


  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard");
    }
  }, [user, loading, navigate]);

 
  const handleCTA = () => {
    if(!user){
      setOpenAuthModal(true)
    }else{
      setOpenAuthModal(false)
      navigate("/dashboard")

    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFCEF] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full min-h-full bg-[#FFFCEF]">
        <div className="w-[500px] h-[500px] bg-amber-200/25 blur-[65px] absolute top-0 left-0" />
        <div className="container mx-auto px-4 pt-6 pb-[20px] relative z-10">
          <header className=" flex justify-between items-center mb-16">
            <div className="text-xl text-black font-bold">
             JB SmartPrep
            </div>
            {user?<ProfileInfoCard/>:
            <button
              className="bg-linear-to-r from-[#FF9324] to-[#e99a4b] text-sm font-semibold text-white hover:bg-black px-7 py-2 rounded-lg  hover:text-white transition-colors cursor-pointer hover:shadow-2xl hover:shadow-orange-300"
              onClick={() => {
                setOpenAuthModal(true);
              }}
            >
              Login / Sign up
            </button>}
          </header>
          <div className="flex flex-col md:flex-row items-center">
            <div className=" w-full md:w-1/2 mb-8 md:mb-0">
              <div className=" flex items-center justify-left mb-2">
                <div className="flex items-center gap-2 text-[13px] font-semibold bg-amber-100 text-amber-600 px-3 py-1 rounded-full border border-amber-600 ">
                  AI POWERED
                </div>
              </div>

              <h1 className="text-5xl text-black font-medium mb-6 leading-tight">
                Ace Interviews with <br />
                <span className="text-transparent bg-clip-text bg-[radial-gradient(circle,_#FF9234_0%,_#FCD760_100%)] bg-[lnegth:200%_200%] animate-text-shine font-semibold">
                  AI-Powered
                </span>{" "}
                Learning
              </h1>
            </div>
            <div className="w-full md:w-1/2">
              <p className="text-[17px] text-gray-900  mr-0 md:mr-20 mb-6">
                Get role specific questions, expands answers when you need
                detailed explanation, dive deeper into concepts , Organize
                everything at one place, From preparation to job placement , JB
                SmartPrep is your best partner
              </p>

              <button
                className=" text-sm font-medium text-white bg-black shadow-lg shadow-orange-600/5 py-3 px-5 rounded-md my-1 hover:bg-yellow-100 hover:text-black cursor-pointer"
                onClick={handleCTA}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full min-h-full relative z-10">
      <div>
        <section className="flex items-center justify-center bg-[#FFFCEF]">
          <img src={heroImg} alt="hero img" className="w-[80vw] rounded-lg" />
        </section>
      </div>

      <div className="w-full min-h-full bg-[#FFFCEF] mt-10">
        <div className="container mx-auto px-4 pt-10 pb-20">
          <section className="mt-5">
            <h2 className="text-2xl font-medium text-center mb-12">
              Features That Make You Standout
            </h2>
            <div className="flex flex-col items-center gap-8 px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                {APP_FEATURES.slice(0, 3).map((feature) => (
                  <div
                    key={feature.id}
                    className="bg-[#FFFEF8] px-6 py-4 rounded-xl shadow-xs hover:shadow-lg  shadow-amber-100 transition border border-amber-200"
                  >
                    <h3 className="text-base font-semibold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                {APP_FEATURES.slice(3).map((feature) => (
                  <div
                    key={feature.id}
                    className="bg-[#FFFEF8] p-6 rounded-xl shadow-xs hover:shadow-lg shadow-amber-100 transition border border-amber-200"
                  >
                    <h3 className="text-base font-semibold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

    <Footer></Footer>
      </div>
      
      <Modal
      isOpen={openAuthModal}
      onClose={()=>{
        setOpenAuthModal(false)
        setCurrentPage('login')
      }}
      hideHeader>
        <div>
          {currentPage==='login'&&(<Login setCurrentPage={setCurrentPage}/>)}
          {currentPage==='signup'&&(<SignUp setCurrentPage={setCurrentPage}/>)}
        </div>
      </Modal>
    </>
  );
};

export default LandingPage;
