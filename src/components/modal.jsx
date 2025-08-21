import React, { useEffect } from 'react'
import {IoCloseCircleSharp} from 'react-icons/io5'


const Modal = ({children,isOpen,onClose, title,hideHeader}) => {
    useEffect(()=>{
        console.log(isOpen)
    },[isOpen])
    if(!isOpen)return null;
  return (
    <div className='fixed inset-0 z-50 flex justify-center items-center w-full h-full bg-black/40'>
    <div className={`relative flex  flex-col bg-white shadow-lg rounded-lg overflow-hidden`}>
         {!hideHeader &&(<div className='flex items-center justify-between p-4 border-b border-gray-200'>
            <h3 className='md:text-lg font-medium text-gray-900'>{title}</h3>
         </div>
         )}

         <button type='button'
         className='absolute right-[20px] top-[20px]'
         onClick={onClose}>
           <IoCloseCircleSharp size={25}/>
         </button>
         <div className='flex-1 overflow-y-auto custom-scrollbar '>
            {children}
         </div>
    </div>
    </div> 
  )
}

export default Modal