import React, { useContext, useEffect, useState } from 'react'
import DashboardLayout from '../../components/layouts/dashboardlayout'
import {LuPlus, LuLoader} from "react-icons/lu";
import {CARD_BG} from "../../utils/data"
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/userContext';
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";


dayjs.extend(advancedFormat);


const formatDate = (dateString) => {
  if (!dateString) return "";
  
  try {
    const date = dayjs(dateString);
    if (date.isValid()) {
      return date.format("Do MMM YYYY");
    }
  } catch (error) {
    console.error("Date parsing error:", error);
  }
  
  return "";
};
import SummaryCard from '../../components/Cards/summarycard';
import Modal from '../../components/modal';
import CreateSessionForm from '../../components/createsessionform';

const Home = () => {
  const navigate = useNavigate();

  const [openCreateModal,setOpenCreateModal]=useState(false)
  const [sessions,setSessions]=useState([])
  const [openDeleteAlert,setOpenDeleteAlert]=useState({
    open: false,
    data:null
  })
  const{user,loading}=useContext(UserContext)
  const[sLoading,setIsSLoading]=useState(true)

 

  const deleteSession = async(sessionData)=>{
    try {
      const response = await axiosInstance.delete(API_PATHS.SESSION.DELETE(sessionData._id));
      if (response.status === 200) {
       
        setSessions(prevSessions => prevSessions.filter(session => session._id !== sessionData._id));
        toast.success("Session deleted successfully!");
        setOpenDeleteAlert({ open: false, data: null });
      }
    } catch (error) {
      console.error("Error deleting session:", error);
      toast.error("Failed to delete session");
    }
  }

  useEffect(()=>{
     const fetchAllSessions = async ()=>{
    try {
      setIsSLoading(true);
      const response =   await axiosInstance.get('/api/sessions/my-sessions');
      setSessions(response.data.sessions)
      console.log(response.data.sessions)
    } catch (error) {
     console.error("Error fetching session data",error)
     toast.error("Failed to fetch sessions");
    } finally {
      setIsSLoading(false);
    }
  };
    fetchAllSessions();
  },[])
    if (loading || sLoading) {
        return (
            <DashboardLayout>
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="flex items-center gap-3">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
                        <span className="text-gray-600">Loading sessions...</span>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

  return (
    <DashboardLayout>
      <div className='container mx-auto pt-4 pb-4'>
       <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-7 pt-2 pb-8 px-4 md:px-1 '>
       {sessions?.length > 0 ? (
         sessions.map((data,index)=>(<SummaryCard
         key={data?._id}
         colors={CARD_BG[index% CARD_BG.length]}
         role={data?.role||""}
         topicsToFocus={data?.topicsToFocus}
         experience={data?.experience||"-"}
         questions={data?.questions?.length || "-"}
         description={data?.description||""}
                   lastUpdated={formatDate(data.updatedAt || data.createdAt)}
         onSelect={()=>{navigate(`/interview-prep/${data?._id}`)}}
         onDelete={()=>{ setOpenDeleteAlert({open:true,data})
         }}/>))
       ) : (
         <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-500">
           <LuLoader className="text-4xl mb-4 text-gray-300" />
           <h3 className="text-lg font-medium mb-2">No sessions yet</h3>
           <p className="text-sm text-center">Create your first interview preparation session to get started</p>
         </div>
       )}
       </div>
       <button className='h-12 md:h-12 flex items-center justify-center bg-linear-to-r from-[#FF9324] to-[#e99a4b] hover:bg-[#f5b371] text-sm font-semibold text-white  px-5 md:px-7 py-1 md:py-2 rounded-xl  hover:text-white transition ease-in-out cursor-pointer hover:shadow-xl hover:shadow-grey-200 fixed bottom-8 md:bottom-15 right-8 md:right-15'
       
       onClick={()=>{setOpenCreateModal(true)}}>
        <LuPlus className='text-2xl text-white'/>
          Add new
       </button>
      </div>

      
      <Modal 
        isOpen={openDeleteAlert.open}
        onClose={() => setOpenDeleteAlert({ open: false, data: null })}
      >
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Delete Session</h3>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete the session "{openDeleteAlert.data?.role}"? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setOpenDeleteAlert({ open: false, data: null })}
              className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => deleteSession(openDeleteAlert.data)}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={openCreateModal}
        onClose={()=>{setOpenCreateModal(false)}}
        hideHeader
      >
        <div>
        <CreateSessionForm/>
         </div>
      </Modal>
    </DashboardLayout>
  )
}

export default Home