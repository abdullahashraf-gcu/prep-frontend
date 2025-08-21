import React from 'react'

const Loader = () => {
  return (
    <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
    </div>
  )
}

export default Loader