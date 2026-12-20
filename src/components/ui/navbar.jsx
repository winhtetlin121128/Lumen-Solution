const Menuitem = ["Home", "Project", "Services", "How it work", "FAQs", "More"];
import Language from '/public/icon/language.png';
import Dropdown from '../../components/ui/dropdown';

import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function Navbar({ ScrollToSection, HomeRef, ServiceRef, HowitworkRef, FAQRef, ProjectRef }) {

    const [isActive, setIsActive] = useState("Home");
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDropdown, setIsDropdown] = useState(false);
    const Navigate = useNavigate();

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

    const handleDropdown = () => {
        setIsDropdown(prev => !prev)
    }

    useEffect(() => {
        const sections = [
            { name: "Home", ref: HomeRef },
            { name: "Project", ref: ProjectRef },
            { name: "Services", ref: ServiceRef },
            { name: "How it work", ref: HowitworkRef },
            { name: "FAQs", ref: FAQRef },
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsActive(entry.target.dataset.section);
                    }
                });
            },
            {
                root: null,
                threshold: 0,
                rootMargin: "-25% 0px -65% 0px",
            }
        );

        sections.forEach(({ name, ref }) => {
            if (ref?.current) {
                ref.current.dataset.section = name;
                observer.observe(ref.current);
            }
        });

        return () => observer.disconnect();

    }, [HomeRef, ProjectRef, ServiceRef, HowitworkRef, FAQRef]);

    const handleSession = (data) => {
        setIsActive(data)

        data === "Home" ? ScrollToSection(HomeRef) : ""
        data === "Services" ? ScrollToSection(ServiceRef) : ""
        data === "How it work" ? ScrollToSection(HowitworkRef) : ""
        data === "FAQs" ? ScrollToSection(FAQRef) : ""
        data === "Project" ? ScrollToSection(ProjectRef) : ""
        data === "More" ? handleDropdown() : ""
    }

    return (
        <div className={`relative w-full h-18 flex flex-col items-center sticky z-50 top-0 border-[#000000]/20 ${isScrolled ? "border-b border-[#000000]/20 bg-white/80 backdrop-blur-lg" : "bg-white border-b border-transparent"} transition-all duration-200`}>
            <nav className="w-full h-full lg:w-320 flex justify-between items-center pl-5 pr-5">
                <div className="w-[20%] flex items-center gap-3">
                    <span onClick={() => Navigate('/')} className='font-[LilitaOne] text-[18px] text-[#000000]/80 cursor-pointer'>Lumen</span>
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
                    <button onClick={() => Navigate('/contact')} className="pl-3 pr-3 pt-1 pb-1 bg-[#000000] text-[#ffffff] rounded-3xl cursor-pointer">Contact</button>
                </div>
            </nav>

            <Dropdown 
            isDropdown = {isDropdown}
            setIsDropdown = {setIsDropdown}
            />
        </div>
    )
}