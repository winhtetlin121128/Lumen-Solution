import { useEffect } from "react";

const TEAM = ["About Us", "Careers", "Blog", "Contact"];
const PRODUCT = ["Website", "Mobile App", "System", "Design"];
const RESOURCES = ["Help Center", "Documentation", "Community"];

export default function Footer({ HomeRef, ScrollToSection}) {

    const getTime = () => {
        const Lastyear = new Date().getFullYear();
        return Lastyear
    }

    return (
        <div className="w-full h-[100%] lg:h-100 border-t border-[#000000]/20 bg-[#000000] flex justify-center">
            <footer className="w-full lg:w-320 h-full flex flex-col items-center gap-3 pl-15 pr-15 pt-5">
                <div className="w-full flex flex-col gap-2">
                    <div className="w-full flex-col lg:flex-row flex items-center gap-3 border-b border-[#ffffff]/20 pb-10">
                        <div className="lg:w-[50%] flex flex-col items-start">
                            <h3 className="font-[LilitaOne] text-[18px] text-[#ffffff]">Lumen</h3>
                            <div className="gap-3 font-[Inter] bg-[#ffffff]/10 text-[13px] border border-[#ffffff]/20 font-medium pl-4 pr-4 pt-1 pb-1 flex justify-center items-center mt-3 rounded-3xl">
                                <div className="w-2 h-2 rounded-3xl bg-green-600"> </div>
                                <span className=" text-[#ffffff]">One Stop IT Solution</span>
                            </div>
                            <p className="font-[Inter] text-[13px] leading-6 mt-5 w-full lg:w-80 text-[#ffffff]/70">Lumen is a leading developer team from Myanmar, empowering businesses worldwide through innovative digital transformation solutions.</p>
                        </div>

                        <div className="lg:w-[50%] flex justify-end gap-20">
                            <div className="flex flex-col font-[Inter]">
                                <h3 className="text-[13px] font-medium text-[#ffffff]">TEAM</h3>

                                <ul className="flex flex-col gap-1 mt-5">
                                    {
                                        TEAM.map((data, index) => {
                                            return (
                                                <li key={index} className="text-[13px] cursor-pointer text-[#ffffff]/70">{data}</li>
                                            )
                                        })
                                    }
                                </ul>
                            </div>

                            <div className="flex flex-col font-[Inter]">
                                <h3 className="text-[13px] font-medium text-[#ffffff]">PRODUCT</h3>

                                <ul className="flex flex-col gap-1 mt-5">
                                    {
                                        PRODUCT.map((data, index) => {
                                            return (
                                                <li key={index} className="text-[13px] cursor-pointer text-[#ffffff]/70">{data}</li>
                                            )
                                        })
                                    }
                                </ul>
                            </div>

                            <div className="flex flex-col font-[Inter]">
                                <h3 className="text-[13px] font-medium text-[#ffffff]">RESOURCES</h3>

                                <ul className="flex flex-col gap-1 mt-5">
                                    {
                                        RESOURCES.map((data, index) => {
                                            return (
                                                <li key={index} className="text-[13px] cursor-pointer text-[#ffffff]/70">{data}</li>
                                            )
                                        })
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="w-full text-[#ffffff]/60 flex justify-between">
                        <span className="text-[13px] font-[Inter]">&copy; {getTime()} Lumen, All Right Reserved.</span>
                        <button onClick={() => ScrollToSection(HomeRef)} className="font-[Inter] text-[13px] cursor-pointer hover:text-[#ffffff] transitioin duration-100">Scroll To Top</button>
                    </div>
                </div>

                <div className="w-full overflow-hidden">
                    <h3 className="text-[#ffffff] text-[80px] lg:text-[140px] font-[LilitaOne] w-full text-center">LUMEN</h3>
                </div>
            </footer>
        </div>
    )
}