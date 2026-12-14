const Menuitem = ["Home", "Project", "Process", "How it Work", "FAQs"]

export default function Navbar() {
    return (
        <div className="w-full h-20 ">
            <nav className="w-full h-full lg:w-320 flex items-center pl-5 pr-5">
                <h3 className="w-[20%] text-start">TECHWOLVES</h3>

                <ul className="flex gap-1 items-center w-[60%] justify-center">
                    {
                        Menuitem.map((data, index) => {
                            return (
                                <li key={index} className="pl-3 pr-3 pt-1 pb-1">
                                    {data}
                                </li>
                            )
                        })
                    }
                </ul>

                <div className="flex gap-3 border w-[20%] justify-end">
                    <button>English</button>
                    <button>Contact</button>
                </div>
            </nav>
        </div>
    )
}