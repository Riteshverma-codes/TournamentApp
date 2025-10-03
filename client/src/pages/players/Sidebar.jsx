import { Link } from "react-router-dom";

export function AppSidebar() {
  return (
    <div className="fixed top-14 z-50 left-0 h-full w-16 bg-[#0E121B] flex flex-col items-center py-4">
      {/* free fire logo */}
        <div className="relative group flex justify-center">
          <Link to="/" className="p-2 flex items-center justify-center">
            <img src="/ff-logo.jpeg"
             alt="ff game logo"
             className="rounded-[0.8rem] w-11 h-11 cursor-pointer"
             />
          </Link>
          <span style={{zIndex:999}} className="absolute left-16 top-1/2 -translate-y-1/2 px-2 py-1 text-sm z-[999] bg-gray-800 text-white rounded-md hidden group-hover:block transition-opacity duration-200 whitespace-nowrap">
            Free Fire 
          </span>
        </div>
        {/* pubg logo */}
        <div className="relative group flex justify-center">
          <Link to="/" className="p-2 flex items-center justify-center">
            <img src="/bgm-logo.jpeg"
             alt="ff game logo"
             className="rounded-[0.8rem] w-11 h-11 cursor-pointer"
             />
          </Link>
          <span style={{zIndex:999}} className="absolute left-16 top-1/2 -translate-y-1/2 px-2 py-1 text-sm z-[999] bg-gray-800 text-white rounded-md hidden group-hover:block transition-opacity duration-200 whitespace-nowrap">
              PUBG: BATTLEGROUNDS
          </span>
        </div>
    </div>
  )
}
