const Menuitem = ["Home", "Project", "Services", "How it work", "FAQs"];
import Logo from '/public/icon/CyberLogo.png';
import Language from '/public/icon/language.png';

import { useEffect, useState } from "react";
import { data } from "react-router-dom";

export default function Navbar({ ScrollToSection, HomeRef, ServiceRef, HowitworkRef }) {

    const [isActive, setIsActive] = useState("Home");
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80)
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll)

        return() => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, []);

    const handleSession = (data) => {
        setIsActive(data)

        data === "Home" ? ScrollToSection(HomeRef) : ""
        data === "Services" ? ScrollToSection(ServiceRef) : ""
        data === "How it work" ? ScrollToSection(HowitworkRef) : ""
    }

    return (
        <div className={`w-full h-18 flex justify-center sticky z-50 top-0 border-[#000000]/20 ${isScrolled ? "border-b border-[#000000]/20 bg-white/80 backdrop-blur-lg" : "bg-white border-b border-transparent"} transition-all duration-200`}>
            <nav className="w-full h-full lg:w-320 flex justify-between items-center pl-5 pr-5">
                <div className="w-[20%] flex items-center gap-3">
                    <img src={Logo} className='w-8 shadow-lg rounded-xl'/>
                    <span className='font-[Inter] text-[17px]'>Tech Wolves</span>
                </div>

                <ul className="hidden lg:flex gap-1 items-center w-[60%] justify-center text-[13px]">
                    {
                        Menuitem.map((data, index) => {
                            return (
                                <li onClick={() => handleSession(data)} key={index} className={`pl-3 text-[#000000]/60 pr-3 pt-1 pb-1 font-[Inter] hover:bg-[#000000]/20 hover:text-[#000000] transition duration-200 rounded-3xl cursor-pointer ${isActive === data ? 'bg-[#000000]/10 text-[#000000]/100' : ""}`}>
                                    {data}
                                </li>
                            )
                        })
                    }
                </ul>

                <div className="flex gap-5 w-[20%] justify-end text-[13px] font-[Inter]">
                    <button className='flex items-center gap-2 cursor-pointer'><img src={Language} className='w-3.5'/>English</button>
                    <button className="pl-3 pr-3 pt-1 pb-1 bg-[#000000] text-[#ffffff] rounded-3xl cursor-pointer">Contact</button>
                </div>
            </nav>
        </div>
    )
}