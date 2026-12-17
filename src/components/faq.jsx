import { useState } from "react"

const FAQData = [
    {
        "quiz" : "How long does it take to design and launch a product?",
        "ans" : "A typical website takes 2 to 6 weeks, while larger custom web or moble platforms generally run 6 to 12+ weeks. You'll recive a milestone timeline on day one and see live progress every week."
    },

    {
        "quiz" : "How much does a project typically cost?",
        "ans" : "Projects typically range from $500 to $25,000, depending on the overall scope, required features, technical functionality, and delivery timeline. After a quick discovery call, we provide a clear, fixed quote upfront so you know the exact investment before we begin."
    },

    {
        "quiz" : "What if we need changes or new features mid-project?",
        "ans" : "We build in structured feedback checkpoints during design and weekly sprint reviews during development so adjustments are easy to catch early. If you decide to add major new features mid-build, we’ll walk through the impact on timeline and cost upfront before proceeding."
    },

    {
        "quiz" : "How do we stay updated and communicate during the project?",
        "ans" : "You’ll have direct access to the builders via Slack, Discord, or email, along with weekly sprint demos and a live preview link—so you never have to chase down status updates."
    },

    {
        "quiz" : "Do we own the code, designs, and accounts after launch?",
        "ans" : "100%. Once the project is complete, we transfer full ownership of the source code, design files, domains, and cloud infrastructure directly to your team—no lock-in or proprietary traps."
    },

    {
        "quiz" : "Do you offer support and updates after launch?",
        "ans" : "Yes. Every launch includes a post-launch handover and stabilization window, and we offer flexible ongoing maintenance, monitoring, and feature-iteration plans as your product grows."
    }
]

export default function FAQs({ FAQRef }) {

    const [isOpen, setIsOpen] = useState(null);

    return (
        <div ref={FAQRef} className="w-full h-full pt-30 flex justify-center">
            <div className="w-full lg:w-320 pb-30">
                <header className="w-full h-50 flex flex-col items-center">
                    <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">FAQ</span>

                    <h3 className="font-[Inter] mt-7 text-[30px] font-bold w-full lg:w-100 text-center">Frequently asked questions</h3>
                    <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 w-full lg:w-180 text-center">
                        Can't find what you're looking for? Reach out and we'll answer directly.
                    </p>
                </header>

                <div className="w-full flex justify-center mt-10 lg:mt-0">
                    <ul className="w-[90%] lg:w-[50%] border-t border-[#000000]/20 flex flex-col items-center">
                        {
                            FAQData.map((data, index) => {
                                return (
                                    <li
                                        key={index}
                                        className="font-[Inter] w-full py-4 pr-5 border-b border-black/20"
                                    >
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-[15px] font-medium">
                                                {data.quiz}
                                            </h3>

                                            <button
                                                onClick={() => setIsOpen(isOpen === index ? null : index)}
                                                className={`font-medium text-[20px] flex items-center justify-center text-blue-600 transition-transform duration-400 ${
                                                    isOpen === index ? "rotate-45" : "rotate-0"
                                                }`}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div
                                            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                                                isOpen === index
                                                    ? "grid-rows-[1fr] opacity-100"
                                                    : "grid-rows-[0fr] opacity-0"
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="w-full mt-5 text-[13px] leading-6 text-[#000000]/70">
                                                    {data.ans}
                                                </div>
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