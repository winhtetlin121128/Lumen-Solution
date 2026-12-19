import Navbar from "../components/ui/navbar"
import Footer from '../components/ui/footer'

import { motion } from 'motion/react'

export default function Contactroute() {
    return (
        <motion.div 
        initial = {{ opacity: 0}}
        animate = {{ opacity: 1 }}
        transition={{ delay: 0.20, duration: 0.30 }}
        className="w-full flex flex-col justify-between">
            <div className="w-full">
                <Navbar />
                <div className="w-full justify-center pb-10 flex p-3 lg:p-10">
                    <div className="w-full lg:w-320 h-full flex flex-col lg:flex-row">
                        <div className="w-full lg:w-[50%] h-full p-10">
                            <header className="w-full flex flex-col items-center lg:items-start">
                                <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">PROJECT</span>

                                <h3 className="font-[Inter] mt-7 text-[30px] font-bold text-center">Let Build Something Together</h3>
                                <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 lg:w-110 text-center lg:text-start">
                                    Have a project in mind, a question, or just want to say hi? We'd love to hear from you.
                                </p>
                            </header>

                            <div className="h-full w-full mt-10 flex flex-col gap-3">
                                <li className="list-none font-[Inter] flex flex-col gap-1">
                                    <h3 className="text-[18px] font-medium ">Our Office</h3>
                                    <p className="text-[15px] text-[#000000]/60">Yangon, Myanmar - Hanoi, Vietnam</p>
                                </li>
                                <li className="list-none font-[Inter] flex flex-col gap-1">
                                    <h3 className="text-[18px] font-medium ">Email</h3>
                                    <p className="text-[15px] text-[#000000]/60">lumensolution@gmail.com</p>
                                </li>
                                <li className="list-none font-[Inter] flex flex-col gap-1">
                                    <h3 className="text-[18px] font-medium ">Opening Hours</h3>
                                    <p className="text-[15px] text-[#000000]/60">10:00 AM - 17:00 PM <span className="text-green-400">( Open now )</span></p>
                                </li>
                            </div>
                        </div>
                        <div className="w-full lg:w-[50%] h-full lg:p-5 flex justify-center">
                            <form className="h-full w-full  border border-[#000000]/20 rounded-2xl shadow-lg p-5">
                                <h3 className="font-[Inter] font-bold text-[20px] text-center lg:text-start">Send a message</h3>
                                <p className="font-[Inter] text-[13px] text-[#000000]/60 text-center lg:text-start">We'll get back to you as soon as possible.</p>

                                <div className="lg:pl-3 lg:pr-3 mt-5">
                                    <div className="flex gap-3">
                                        <input type="text" placeholder="Your name" className="border border-[#000000]/20 w-full h-13 rounded-md pl-3 font-[Inter] text-[13px] text-[#000000]/70"/>
                                        <input type="text" placeholder="name@example.com" className="border border-[#000000]/20 w-full h-13 rounded-md pl-3 font-[Inter] text-[13px] text-[#000000]/70"/>
                                    </div>

                                    <textarea type="text" placeholder="About you want to discuss ...." className="border border-[#000000]/20 w-full h-50 rounded-md pl-3 font-[Inter] text-[13px] mt-3 pt-3 resize-none"/>
                                </div>

                                <button className="bg-[#000000] text-[#ffffff] ml-3 pl-4 pr-4 pt-2 pb-2 font-[Inter] mt-5 rounded-3xl text-[15px] cursor-pointer">Submit a message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </motion.div>
    )
}