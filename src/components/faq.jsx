
export default function FAQs({ FAQRef }) {
    return (
        <div ref={FAQRef} className="w-full h-full pt-30 flex justify-center">
            <div className="w-full lg:w-320 h-200">
                <header className="w-full h-50 flex flex-col items-center">
                    <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">FAQ</span>

                    <h3 className="font-[Inter] mt-7 text-[30px] font-bold w-100 text-center">Frequently asked questions</h3>
                    <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 w-full lg:w-180 text-center">
                        Can't find what you're looking for? Reach out and we'll answer directly.
                    </p>
                </header>
            </div>
        </div>
    )
}