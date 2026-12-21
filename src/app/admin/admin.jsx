import { Outlet } from 'react-router-dom';
import Panel from '../../components/admin/panel';
import Sidebar from '../../components/admin/sidebar';

export default function Adminroute() {
    return (
        <div className="w-full h-screen flex items-start bg-[#000000]/10 p-3 gap-3">
            <Sidebar />
            <div className="flex-1 h-full min-w-0 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    )
}