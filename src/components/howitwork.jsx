
import { Discover, Design, Build, Launch, Complete } from '../assets/connectior.js';
import Progressbar from './ui/progess.jsx';

const Data = [
    {
        "title" : "Discover",
        "description" : "We start with a short call to understand your business, goals, and what a win looks like — then scope the right solution, not the biggest one.",
        "span" : "You finish the first call knowing what gets built, what it costs, and when it lands.",
        "icon" : Discover
    },

    {
        "title" : "Design",
        "description" : "We map out the structure and design mockups around your brand, so you see and approve the direction before a line of code is written.",
        "span" : "Nothing gets built until you have seen it and said yes.",
        "icon" : Design
    },

    {
        "title" : "Build",
        "description" : "Our developers build and test in the open, with regular check-ins so you're never wondering what's happening with your project.",
        "span" : "You watch the work happen on a staging link, not in a status email.",
        "icon" : Build
    },

    {
        "title" : "Launch & Support",
        "description" : "We deploy, hand over training, and stay on as your technical partner — hosting, updates, and support included, not an afterthought.",
        "span" : "Launch day starts the relationship; it doesn't close the file.",
        "icon" : Launch
    },

    {
        "title" : "",
        "description" : "",
        "span" : "",
        "icon" : Complete,
        "color" : true
    }
]

export default function Howitwork({ HowitworkRef }) {
    return (
        <div ref={HowitworkRef} className="w-full flex justify-center items-center pt-30">
            <div className="w-full h-full lg:w-320">
                <header className="w-full h-50 flex flex-col items-center">
                    <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">HOW IT WORK</span>

                    <h3 className="font-[Inter] mt-7 text-[30px] font-bold w-80 text-center">How we take you from idea to launch</h3>
                    <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 w-full lg:w-180 text-center">
                        A transparent, four-stage process with clear milestones, weekly live previews, and zero guesswork—from first design to production launch.
                    </p>
                </header>

                <div className="w-full flex justify-center mt-20 relative pl-10 lg:pl-57 pr-10 lg:pr-55">
                    <div className='flex'><Progressbar targetRef={HowitworkRef}/></div>

                    <ul className='flex flex-col gap-20 w-full relative z-10'>
                        {
                            Data.map((data, index) => {
                                return (
                                    <li key={index} className='flex flex-col font-[Inter] relative'>
                                        <div className='flex gap-10 md:gap-30 lg:gap-30'>
                                            <div className={`w-15 h-15 border border-[#000000]/20 flex justify-center items-center bg-[#ffffff] ${data.color === true ? "bg-blue-400 border-transparent" : ""}`}>
                                                <img src={data.icon} className='w-6 h-6'/>
                                            </div>
                                            <h3 className='font-bold text-[20px] mt-1'>{data.title}</h3>
                                        </div>
                                        <div className='pl-25 md:pl-45 lg:pl-45'>
                                            <p className='text-[15px] leading-7 text-[#000000]/70'>{data.description}</p>
                                            <div className='flex mt-5 items-start gap-5'>
                                                <div className={`w-0.5 h-5 bg-yellow-400 ${data.span === "" ? 'hidden' : ""}`}></div>
                                                <span className='text-[15px]'>{data.span}</span>
                                            </div>
                                        </div>
                                    </li>
                                )
                            })
                        }
                    </ul>                    
                </div>
            </div>
        </div>
    )
}