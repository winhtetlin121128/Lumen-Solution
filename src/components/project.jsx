import { Gradient, MeeEain, Lumen, Developx} from '../assets/connectior.js';

const project = [
    {
        "title" : "Gradient",
        "imgcover" : Gradient
    },

    {
        "title" : "Mee Eain",
        "imgcover" : MeeEain
    },

    {
        "title" : "Lumen",
        "imgcover" : Lumen
    },

    {
        "title" : "Developx",
        "imgcover" : Developx
    }
]

export default function Projectshowcase({ ProjectRef }) {
    return (
        <div ref={ProjectRef} className="w-full flex justify-center pt-30 pb-20">
            <div className="w-full h-full lg:w-320">
                <header className="w-full h-50 flex flex-col items-center">
                    <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">PROJECT</span>

                    <h3 className="font-[Inter] mt-7 text-[30px] font-bold">Project we build with care</h3>
                    <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 w-full lg:w-180 text-center">
                       Our projects combine innovative technology and design for impactful solutions.
                    </p>
                </header>

                <div className='w-full  overflow-hidden mask-x-from-85% mask-x-to-98%'>
                    <ul className='project-vertical-scroll w-full flex justify-center items-center'>
                        {
                            [...project,...project].map((data, index) => {
                                return (
                                    <li key={index} className='w-100'>
                                        <div style={{ backgroundImage: `url(${data.imgcover})`}} className='bg-cover bg-center w-90 h-60 shadow-lg'></div>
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