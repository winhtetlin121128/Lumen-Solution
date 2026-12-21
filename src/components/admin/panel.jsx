import Navbar from "./navbar";
import { Outlet } from 'react-router-dom'

export default function Panel() {
    return (
        <div className="w-full h-full border border-[#000000]/10 rounded-xl shadow-lg bg-[#fffffff]/30 overflow-hidden">
            <Navbar/>

            {/* Main Content Box */}
            <div className="flex-1 min-h-0 p-5 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    )
}