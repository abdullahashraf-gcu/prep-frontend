import { LuHeart, LuCode, LuBrain } from "react-icons/lu"

const Footer = () => {
  return (
    <footer className="bg-[#FFFCEF] border-t border-gray-300/20">
      <div className="max-w-6xl mx-auto px-6 py-8">
       
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
         
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-amber-600">
              <LuBrain className="w-5 h-5" />
              <span className="font-semibold text-lg">JB SmartPrep</span>
            </div>
          </div>

        
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <LuCode className="w-4 h-4 text-amber-500" />
            <span>Crafted with by Abdullah</span>
          </div>

         
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Innovation</span>
            {" "}
            <span className="text-amber-600 font-semibold">Excellence</span>
            <LuHeart className="w-4 h-4 text-amber-500 animate-pulse" />
          </div>
        </div>

        
        <div className="mt-6 pt-4 border-t border-amber-200/30">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-4">
              <span>© 2024 JB SmartPrep</span>
              <span className="hidden sm:inline">•</span>
              <span>Ace your next preparation</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Ready to help you succeed</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer