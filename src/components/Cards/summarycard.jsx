import React from 'react'
import { LuTrash2 } from 'react-icons/lu';
import { getInitials } from '../../utils/helper';

const SummaryCard = ({
    colors,role,topicsToFocus,experience,questions,description,lastUpdated,onSelect,onDelete,
}) => {
  return (
    <div className='bg-white border border-gray-300/60 rounded-xl p-2 overflow-hidden cursor-pointer hover:shadow-xl shadow-gray-100 relative group transition-all duration-300 hover:scale-[1.02]' 
    onClick={onSelect}>
       <div className='rounded-lg p-4 cursor-pointer relative' 
       style={{background:colors.bgcolor}}>
         <div className='flex items-start'>
            <div className='flex shrink-0 w-12 h-12 bg-white rounded-md items-center justify-center mr-4 shadow-sm'>
                <span className='text-lg font-semibold text-black'>
                    {getInitials(role)}
                </span>
            </div>
            <div className='flex-grow min-w-0'>
                <div className='flex justify-between items-start'>
                    <div className='min-w-0 flex-1'>
                        <h2 className='text-[18px] font-medium truncate'>
                            {role}
                        </h2>
                        <p className='text-xs text-gray-900 truncate'>
                            {topicsToFocus}
                        </p>
                    </div>
                </div>
            </div>
         </div>
         <button className='hidden group-hover:flex items-center gap-1 text-xs text-rose-500 font-medium bg-rose-50 px-2 py-1 rounded-md text-nowrap border border-rose-100 hover:border-rose-200 hover:bg-rose-100 cursor-pointer absolute top-2 right-2 transition-all duration-200'
         onClick={(e)=>{
           e.stopPropagation();
           onDelete();
         }}>
            <LuTrash2 className="w-3 h-3" />
            
         </button>
       </div>

       <div className='px-3 py-3'>
            <div className='flex items-center gap-2 mt-4 flex-wrap'>
                <div className='text-[10px] font-bold text-black px-2 py-1 border-[0.5px] border-gray-900 rounded-lg'>
                    {Number(experience) || experience === 0 ? Number(experience) : experience} {Number(experience) === 1 ? "Year" : "Years"}
                </div>
                <div className='text-[10px] font-bold text-black px-2 py-1 border-[0.5px] border-gray-900 rounded-lg'>
                    {questions} Q&A
                </div>
                {lastUpdated && (
                  <div className='text-[10px] font-bold text-black px-2 py-1 border-[0.5px] border-gray-900 rounded-lg'>
                    {lastUpdated}
                  </div>
                )}
            </div>

            <p className='text-[12px] font-medium text-gray-500 line-clamp-2 mt-3 leading-relaxed'>
                {description || "No description available"}
            </p>
            
       </div>
    </div>
  )
}

export default SummaryCard