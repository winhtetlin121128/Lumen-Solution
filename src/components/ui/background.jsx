
export default function background() {
    return (
        <div className="w-full hidden h-170 flex justify-center">
            <div className="w-full h-full flex relative">
                <div className="w-full">
                    <div className="justify-start flex mt-50">
                        <div className="w-50 h-50 bg-purple-50 rounded-[50%] -ml-10 backdrop-blur-3xl flex"></div>
                    </div>
                    <div className="justify-end flex">
                        <div className="w-50 h-50 bg-purple-50 rounded-[50%] -mr-10 backdrop-blur-3xl flex"></div>
                    </div>

                    
                </div>

                <div className="absolute backdrop-blur-lg w-full h-full">

                </div>
            </div>
        </div>
    )
}