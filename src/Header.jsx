import logo from "./assets/logo.png.webp"

export default function Header() {
    return (<>        
        <div className="fixed  w-full bg-white  ">
            <div className="flex justify-evenly items-center px-6 py-4 relative">

                
                <div>
                    <img src={logo} alt="Logo" className="h-10 px-2 pr-30" />
                </div>

                <div className="hidden lg:flex space-x-6">
                    <h6 className="text-blue-400 cursor-pointer px-5 font-semibold">Home</h6>
                    <h5 className="hover:text-blue-500 cursor-pointer px-5 font-semibold">About</h5>
                    <h5 className="hover:text-blue-500 cursor-pointer px-5 font-semibold">Services</h5>
                    <h5 className="hover:text-blue-500 cursor-pointer px-5 font-semibold">Portfolio</h5>
                    <h5 className="hover:text-blue-500 cursor-pointer px-5 font-semibold">Pages</h5>
                    <h5 className="hover:text-blue-500 cursor-pointer px-5 font-semibold">Blog</h5>
                    <h5 className="hover:text-blue-500 cursor-pointer px-5 font-semibold">Contact</h5>
                </div>

                
                <div className="lg:hidden">
                    <input type="checkbox" id="menu-toggle" className="peer hidden" />
                    <label htmlFor="menu-toggle" className="text-3xl cursor-pointer">
                        ☰
                    </label>

                    
                    <div className="hidden peer-checked:flex flex-col absolute top-full left-0 w-full bg-black text-white shadow-md items-center gap-4 py-4 ">
                        <h6 className="text-blue-400 cursor-pointer">Home</h6>
                        <h5 className="hover:text-blue-500 cursor-pointer">About</h5>
                        <h5 className="hover:text-blue-500 cursor-pointer">Services</h5>
                        <h5 className="hover:text-blue-500 cursor-pointer">Portfolio</h5>
                        <h5 className="hover:text-blue-500 cursor-pointer">Pages</h5>
                        <h5 className="hover:text-blue-500 cursor-pointer">Blog</h5>
                        <h5 className="hover:text-blue-500 cursor-pointer">Contact</h5>
                    </div>
                </div>

            </div>
        </div>
    </>
    )
}
