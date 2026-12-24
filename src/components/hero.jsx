import Service from "./service";
import Techstack from "./ui/techstack";
import Arrow from '/public/icon/arrow.png';
import { Image1, Image2, Image3, Image4, Image5, Image6, Image7 } from '../assets/connectior.js';
import { useEffect } from "react";

const Profiles = [Image1, Image2, Image3, Image4, Image5, Image6, Image7 ]

export default function HeroSession({ ScrollToSection, HomeRef, ProjectRef }) {

    return (
        <div ref={HomeRef} className="w-full pt-20 justify-center flex items-center">
            <div className="w-full lg:w-320 pb-20"> 
                <header className="flex justify-center w-full h-20 items-center">
                    <span className="flex pl-4 pr-4 pt-1 pb-1 border border-[#000000]/20 font-[Inter] rounded-3xl flex items-center gap-2 text-[13px] text-[#000000]/60"><div className="w-2 h-2 rounded-3xl bg-green-600"></div>// Open for new projects</span>
                </header>

                <div className="w-full flex flex-col items-center">
                    <h3 className="font-[Inter] text-[30px] font-medium text-[#000000]/80">From bold ideas,</h3>
                    <h3 className="font-[Inter] text-[30px] font-medium text-[#000000]/80 text-center"> to powerful <span className="font-bold">digital products.</span></h3>

                    <p className="text-[15px] w-full lg:w-150 text-center mt-5 text-[#000000]/60 font-[Inter]">
                        We are Lumen — a passionate team of developers, innovators, and problem-solvers building digital experiences that make a difference.
                    </p>

                    <button onClick={() => ScrollToSection(ProjectRef)} className="bg-[#000000] text-[#ffffff] mt-10 pl-4 pr-4 pt-2 pb-2 rounded-3xl text-[15px] cursor-pointer flex items-center gap-3 hover:scale-[1.05] transition duration-150 shadow-lg">Get Started <div className="border p-1 rounded-3xl"><img src={Arrow} className="w-3"/></div></button>
                </div>

                <Techstack />

                <p className="text-[15px] w-full text-center mt-10 font-[Inter] font-medium text-[#000000]/70">Trusted technologies and developers from ( <span className="text-[#000000]/60">Vietnam, Myanmar</span> ) </p>

                <ul className="h-10 flex justify-center mt-5 items-center">
                    {
                        Profiles.map((data, index) => {
                            return (
                                <div style={{ backgroundImage: `url(${data})`}} key={index} className="h-9 w-9 rounded-[50%] -ml-2 bg-cover"></div>
                            )
                        })
                    }
                    <span className="font-[Inter] ml-3 text-[15px] text-[#000000]/70 text-blue-400">10+</span>
                </ul>
            </div>
        </div>
    )
}