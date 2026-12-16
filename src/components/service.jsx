
import Productdevelopment from '/public/icon/product.png';
import ProductDesign from '/public/icon/design.png';
import Appdevelopment from '/public/icon/App.png';
import Customdevelopment from '/public/icon/custom.png';
import Supportteam from '/public/icon/support.png';

export default function Service({ ServiceRef }) {
    return (
        <div ref={ServiceRef} className="w-full h-[100%] flex justify-center pt-30 pb-30">
            <div className="w-full h-full lg:w-320">
                <header className="w-full h-50 flex flex-col items-center">
                    <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">WHAT WE DO</span>

                    <h3 className="font-[Inter] mt-7 text-[30px] font-bold">How we help you build.</h3>
                    <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 w-full lg:w-180 text-center">
                        Backed by developers with 1–3+ years of hands-on experience and 4 delivered projects, we cover product design, web and app development, custom solutions, and ongoing support.
                    </p>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-12 gap-3 h-120 p-15 lg:p-5">
                    <div className="lg:col-span-4 flex gap-3">
                        <div className="bg-[#000000]/90 w-full h-full rounded-3xl p-5 flex flex-col justify-between">
                            <div className='flex flex-col gap-2'>
                                <h3 className='text-[#ffffff] font-[Inter] text-[17px]'>Product Development</h3>
                                <span className='text-[#ffffff]/60 font-[Inter] text-[13px]'>Scalable, high-performance web applications engineered from concept to launch.</span>
                            </div>
                            <div className='w-full flex justify-center'>
                                <img src={Productdevelopment} className='w-100'/>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-3">
                        <div className="bg-[#ffffff] w-full h-58.5 rounded-3xl border border-[#000000]/20 pl-5 pt-5 flex lg:justify-start overflow-hidden relative">
                            <div className='flex flex-col gap-2 absolute w-45'>
                                <h3 className='text-[#000000] font-[Inter] text-[17px]'>Product Design</h3>
                                <span className='text-[#000000]/60 font-[Inter] text-[13px]'>Intuitive UI/UX, wireframes, and interactive design systems crafted for real users.</span>
                            </div>
                            <div className='flex w-full h-full justify-end items-end'>
                                <img src={ProductDesign} className='w-60 -mb-2'/>
                            </div>
                        </div>

                        <div className="bg-[#000000]/90 w-full h-58.5 rounded-3xl pl-5 pt-5 overflow-hidden relative">
                            <div className='flex flex-col gap-2 absolute w-90'>
                                <h3 className='text-[#ffffff] font-[Inter] text-[17px]'>Custom Solutions</h3>
                                <span className='text-[#ffffff]/60 font-[Inter] text-[13px]'>Tailored software, internal tools, and APIs built around your exact workflow.</span>
                            </div>
                            <div className='flex -mb-2 w-full h-full justify-end items-end'>
                                <img src={Customdevelopment}/>
                            </div>
                        </div>
                    </div>

                    
                    <div className="lg:col-span-4 flex flex-col gap-3">
                        <div className="bg-[#000000]/90 w-full h-58.5 rounded-3xl pl-5 pt-5 overflow-hidden relative">
                            <div className='flex flex-col gap-2 absolute w-45'>
                                <h3 className='text-[#ffffff] font-[Inter] text-[17px]'>App Development</h3>
                                <span className='text-[#ffffff]/60 font-[Inter] text-[13px]'>Fast, native-feeling IOS and Android mobile experiences.</span>
                            </div>
                            <div className='flex w-full h-full justify-end items-end'>
                                <img src={Appdevelopment} className='w-65'/>
                            </div>
                        </div>

                        <div className="bg-[#ffffff] w-full h-58.5 rounded-3xl border border-[#000000]/20 pl-5 pt-5 flex lg:justify-start overflow-hidden relative">
                            <div className='flex flex-col gap-2 absolute w-45'>
                                <h3 className='text-[#000000] font-[Inter] text-[17px]'>Ongoin Support</h3>
                                <span className='text-[#000000]/60 font-[Inter] text-[13px]'>Continuous updates, 24/7 uptime monitoring, and proactive maintenance.</span>
                            </div>
                            <div className='flex w-full h-full justify-end items-end'>
                                <img src={Supportteam} className='w-55'/>
                            </div>
                        </div>
                    </div>
                </main>
                    
            </div>
        </div>
    )
}