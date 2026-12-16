
export default function Howitwork({ HowitworkRef }) {
    return (
        <div ref={HowitworkRef} className="w-full h-[100vh] flex justify-center items-center pt-30">
            <div className="w-full h-full lg:w-320">
                <header className="w-full h-50 flex flex-col items-center">
                    <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">HOW IT WORK</span>

                    <h3 className="font-[Inter] mt-7 text-[30px] font-bold w-80 text-center">How we take you from idea to launch.</h3>
                    <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 w-full lg:w-180 text-center">
                        A transparent, four-stage process with clear milestones, weekly live previews, and zero guesswork—from first design to production launch.
                    </p>
                </header>
            </div>
        </div>
    )
}