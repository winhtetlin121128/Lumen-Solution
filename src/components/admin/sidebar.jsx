import { useState } from "react";
import { Home, Task, Project, Inbox, Spam, Staff } from '../../assets/connectior.js';
import { NavLink } from "react-router-dom";

const Listicon = [Home, Task, Project, Inbox, Spam, Staff]


const General = ["Home", "Task", "Project", "Inbox", "Spam", "Staff"];
const Setting = ["Get help", "Settings"]

export default function Sidebar() {

    const [isActived, setIsActived] = useState('Home');

    return (
        <div className="w-60 h-full border border-[#000000]/10 rounded-xl shadow-lg bg-[#ffffff]/30 hidden lg:flex">
            <div className="w-full h-full">
                <div className="w-fll h-15 flex justify-center items-center border-b border-[#000000]/20">
                    <h3 className="font-[Inter] font-bold">Lumen</h3>
                </div>

                <div className="w-full flex justify-center items-center relative">
                    <input type="search" placeholder="Type e.g" className="shadow-md border-0.5 border border-[#000000]/20 text-[13px] font-[Inter] w-[85%] h-9 pl-3 pr-3 rounded-3xl mt-3 outline-none transition duration-200"/>
                    <span className="absolute font-[Inter] text-[11px] text-[#000000]/60 right-8 top-5.5">Ctrl + K</span>
                </div>

                <div className="flex flex-col justify-between">
                    <div className="w-full font-[Inter] pl-5 pr-5 pt-5">
                        <label className="text-[#000000]/80 font-bold  text-[15px]">General</label>
                        <ul className="w-full flex flex-col gap-3 text-[15px] mt-3">
                            {
                                General.map((data, index) => {

                                    const path = data === "Home" ? "/admin" : `/admin/${data.toLowerCase()}`;

                                    return (
                                        <li onClick={() => setIsActived(data)} key={index} >
                                            <NavLink to={path} className={`font-[Inter] text-[#000000]/90 text-[13px] h-10 pl-2 pr-3 rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300 ${ isActived === data ? 'bg-white/50 shadow-lg ring-1 ring-black/5' : 'hover:bg-white/20'}`}>
                                                <img src={Listicon[index]} className="w-4"/>
                                                {data}
                                            </NavLink>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}