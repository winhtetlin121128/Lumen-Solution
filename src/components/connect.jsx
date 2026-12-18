
export default function Connect() {
    return (
        <div className="flex justify-center items-center p-5 pb-30 lg:pl-30 lg:pr-30">
            <div className="lg:h-100 flex items-center w-full lg:w-320 md:border lg:border border-[#000000]/20 shadow-sm">
                <div className="w-[50%] lg:p-20 md:p-10 border-r border-[#000000]/20 h-full md:flex lg:flex flex-col gap-20 hidden">
                    <h3 className="font-[Inter] font-medium text-[17px] text-[#000000]/60">BUILT WITH LUMEN</h3>
                    <p className="font-[Inter] text-[20px] lg:text-[30px] font-medium lg:w-100">Join the Lumen developer community and discuss about solution.</p>
                </div>

                <div className="w-full md:w-[50%] lg:w-[50%] h-full flex justify-center items-center p-10 lg:p-20 flex-col gap-10">
                    <h3 className="font-[Inter] font-medium text-[17px] text-[#000000]/60 w-full pl-5">Stay Connected</h3>
                    <div className="w-[90%] h-30 border border-[#000000]/20 rounded-xl bg-[#f2f5f3] flex flex-col justify-center items-center pl-5 pr-5 gap-3">
                        <input type="text" placeholder="Enter your email" className="h-10 w-full pl-3 rounded-md border-gray-400 outline-gray-400 transition duration-200 ease-in-out font-[Inter] text-[13px] "/>
                        <button className="bg-[#000000] text-[#ffffff] w-full h-10 font-[Inter] text-[15px] rounded-md cursor-pointer active:scale-[0.95] transition duration-200">Join for community</button>
                    </div>
                </div>
            </div>
        </div>
    )
}