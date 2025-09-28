import logo from "./assets/home-right.png.webp"
import about from "./assets/about-us.png.webp"
import logo1 from "./assets/logo1.png.webp"
import logo2 from "./assets/logo2.png.webp"
import logo3 from "./assets/logo3.png.webp"
import logo4 from "./assets/logo4.png.webp"
import logo5 from "./assets/logo5.png.webp"
import logo6 from "./assets/logo6.png.webp"
import logo7 from "./assets/logo9.png.webp"
import { FaPhone } from "react-icons/fa6";
import logo8 from "./assets/s1.png.webp"
import logo9 from "./assets/s2.png.webp"
import logo10 from "./assets/s3.png.webp"
import logo11 from "./assets/s4.png.webp"
import logo12 from "./assets/p1.jpg.webp"
import logo13 from "./assets/p2.jpg.webp"
import logo14 from "./assets/p3.jpg.webp"
import logo15 from "./assets/p4.jpg.webp"
import logo16 from "./assets/p5.jpg.webp"
import logo17 from "./assets/p6.jpg.webp"
import logo18 from "./assets/p7.jpg.webp"
import logo19 from "./assets/p8.jpg.webp"
import logo20 from "./assets/p9.jpg.webp"
import logo21 from "./assets/t1.jpg.webp"
import logo22 from "./assets/t2.jpg.webp"
import logo23 from "../public/subscribe-bg.png.webp"
import { useState } from 'react'


const service = [
    { image: logo8, heading: "WP DEVELOPING", text: "Creeping for female light years that lesser can't evening heaven isn't bearing tree" },
    { image: logo9, heading: "UI/UX DESIGN", text: "Creeping for female light years that lesser can't evening heaven isn't bearing tree" },
    { image: logo10, heading: "WEB DESIGN", text: "Creeping for female light years that lesser can't evening heaven isn't bearing tree" },
    { image: logo11, heading: "SEO OPTIMIZE", text: "Creeping for female light years that lesser can't evening heaven isn't bearing tree" }
]
const client = [
    { image: logo21, name: "ELITE MARTIN", text: " Him, made can't called over won't there on divide there male fish beast own his day three seed sixth seas unto. saw from" },
    { image: logo22, name: "DEVIL MARTIN", text: " Him, made can't called over won't there on divide there male fish beast own his day three seed sixth seas unto. saw from" }
]
const shadow = [
    { image: logo1 },
    { image: logo2 },
    { image: logo3 },
    { image: logo4 },
    { image: logo5 },
    { image: logo6 },
    { image: logo7 },
    { image: logo2 },
    { image: logo3 }
]
const project = [
    { id: 12, image: logo12, heading: "MINIMAL DESIGN", text: "Animated,portfolio", },
    { id: 13, image: logo13, heading: "PAINT WALL", text: "Animated,portfolio" },
    { id: 14, image: logo14, heading: "FEMALE LIGHT", text: "Animated,portfolio" },
    { id: 15, image: logo15, heading: "FOURTH AIR", text: "Animated,portfolio" },
    { id: 16, image: logo16, heading: "MULTIPLY FLOW", text: "Animated,portfolio" },
    { id: 17, image: logo17, heading: "TOGETHER SIGN", text: "Animated,portfolio" },
    { id: 18, image: logo18, heading: "GREEN HEAVEN", text: "Animated,portfolio" },
    { id: 19, image: logo19, heading: "FLY MALE", text: "Animated,portfolio" },
    { id: 20, image: logo20, heading: "SEASON FACE", text: "Animated,portfolio" }
]
const button = [
    { text: "ALL", },
    { text: "POPULAR", },
    { text: "LATEST", },
    { text: "FOLLOWING", },
    { text: "UPCOMING" }
]
const fliterproject = {
    all: project.map((item) => item.id),
    popular: [13, 15],
    latest: [12, 14],
    following: [17, 18, 19],
    upcoming: [16, 18, 20],
};

export default function Body() {
    const [activefilter, setActiveFilter] = useState("all");

    const filteredProjects = project.filter((item) =>
        fliterproject[activefilter].includes(item.id)
    );
    return (
        <>
            <div className="flex sm:justify-evenly items-center pl-5 sm:text-left">
                <div className="pt-30">
                    <h1 className="text-4xl font-semibold pb-4">HELLO_____________</h1>
                    <h1 className="text-5xl font-semibold pb-4">I AM SARAN.S</h1>
                    <h5 className="font-bold pb-4">FRONTEND DEVELOPER</h5>
                    <div className="hidden md:block">
                        <div className="flex gap-x-5 ">
                            <button className="bg-violet-600 hover:bg-white border-2 border-violet-300 w-30 h-10 rounded-sm text-white hover:text-black transition duration-300 cursor-pointer">HIRE ME</button>
                            <button className="bg-white hover:bg-violet-600 border-2 border-violet-300 w-30 h-10 rounded-sm text-black hover:text-white transition duration-300 cursor-pointer">GET CV</button>
                        </div>
                    </div>
                </div>
                <div className="hidden md:block">
                    <img src={logo} className="pt-40 " />
                </div>
            </div>

            {/* my self */}
            <div className="flex sm:pt-50 ">
                <div className="hidden md:block">
                    <img src={about} />
                </div>
                <div className="pl-3 md:pl-30 pt-50">
                    <p className="text-4xl font-bold">
                        LET'S <br />
                        INTRODUCE ABOUT <br />
                        MYSELF
                    </p>

                    <p className="pt-5 text-gray-400">
                        Whose given. Were gathered. There first subdue greater. Bearing<br />
                        you Whales heaven midst their. Beast creepeth. Fish days.
                    </p>

                    <p className="pt-10 text-gray-400">
                        Is give may shall likeness made yielding spirit a itself together<br />
                        created after sea is in beast beginning signs open god you're<br />
                        gathering whose gathered cattle let. Creature whales fruit unto<br />
                        meat the life beginning all in under give two.
                    </p>

                    <div className="pt-5">
                        <button className="bg-violet-600 hover:bg-white border-2 border-violet-300 w-50 h-10 rounded-lg text-white hover:text-black transition duration-300 cursor-pointer">
                            DOWNLOAD CV
                        </button>
                    </div>
                </div>

            </div>
            {/* introduce about */}
            <div className="hidden md:flex flex-row mt-50 justify-evenly">
                <div className="grid grid-flow-col grid-rows-3 gap-20">
                    {shadow.map((item, index) => (
                        <div key={index} >
                            <img src={item.image} className='max-w-xs transition duration-300 ease-in-out hover:scale-110' />
                        </div>
                    ))}
                </div>
                <div className="flex flex-col pt-10">
                    <div className="flex gap-8">
                        <div className="text-violet-500 text-7xl font-bold">10</div>
                        <div>
                            <p className="font-bold text-xl">Years<br />Experience<br />Working</p>
                        </div>
                    </div>

                    <div className="flex pt-10">
                        <div><FaPhone className="text-5xl" /></div>
                        <div className="pl-10">
                            <p className="text-violet-300 pt-3">CALL US NOW</p>
                            <p className="font-bold text-xl">(+1)-800-555-6789</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className=" mt-50 place-items-center block md:hidden">
                <div className="grid sm-grid-col-1 gap-20 ">
                    <img src={logo1} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative ' />
                    <img src={logo2} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo3} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo4} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo5} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo6} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo7} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo2} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                    <img src={logo3} className='max-w-xs transition duration-300 ease-in-out hover:scale-110 relative' />
                </div>
                <div className="flex flex-col pt-10">
                    <div className="flex gap-8">
                        <div className="text-violet-500 text-7xl font-bold">10</div>
                        <div >
                            <p className="font-bold text-xl">Years<br />Experience<br />Working</p>
                        </div>
                    </div>

                    <div className="flex pt-10">
                        <div><FaPhone className="text-5xl" /></div>
                        <div className="pl-10">
                            <p className="text-violet-300 pt-3">CALL US NOW</p>
                            <p className="font-bold text-xl">(+1)-800-555-6789</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* work experince */}
            <div className="text-center ">
                <p className="mt-50 text-4xl font-bold">SERVICE OFFERS</p>
                <p className="pt-5 text-gray-400">Is give may shall likeness made yielding spirit a itself togeth created after sea<br />
                    is in beast beginning signs open god you're gathering ithe</p>
            </div>
            {/* service offer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {service.map((item, index) => (
                    <div key={index} className="  px-6 pt-10 text-center ">
                        <div className="border border-gray-300 bg-gray-100 hover:bg-white p-6">
                            <img src={item.image} className="pt-4 block mx-auto" />
                            <p className="text-xl pt-5">{item.heading}</p>
                            <p className="pt-5 text-gray-500">{item.text} </p>
                        </div>
                    </div>
                ))}
            </div>
            {/* developing */}
            <div className="sm:pt-40 sm:pb-20 sm:pl-12 pl-4 pt-10 pb-6">
                <h2 className="text-3xl font-bold">
                    QUALITY WORK<br />
                    RECENTLY DONE PROJECT
                </h2>
            </div>
            <div className="flex flex-wrap gap-4 sm:pl-12 pl-4 py-2 text-sm" >
                {button.map((item, filter) => (
                    <div className="hover:text-violet-500 cursor-pointer font-semibold ">
                        <button key={filter} onClick={() => setActiveFilter(filter)}>
                            {item.text}
                        </button>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 px-10  pt-10">
                {filteredProjects.map((item, index) => (
                    <div key={index} className="flex flex-col items-start">
                        <img src={item.image} />
                        <h1 className="pt-5 text-xl font-semibold">
                            {item.heading}
                        </h1>
                        <p className="text-gray-500">{item.text}</p>
                    </div>
                ))}
            </div>
            {/* <div className="flex flex-wrap gap-4 sm:pl-12 pl-4 py-2 text-sm">
                {["all", "popular", "latest", "following", "upcoming"].map((filter) => (
                    <button key={filter} onClick={() => setActiveFilter(filter)}>
                        <h5 className={`cursor-pointer font-semibold ${activefilter === filter ? "text-violet-500" : "hover:text-violet-500"}`}>
                            {filter.toUpperCase()}
                        </h5>
                    </button>
                ))}
            </div> */}
            {/* project  */}
            <div>
                <div className="text-center pt-12 px-4">
                    <h1 className="text-3xl font-bold">CLIENT SAY ABOUT ME</h1>
                    <p className="pt-5 text-gray-500">
                        Is give may shall likeness made yielding spirit a itself togeth created after sea is in beast<br />
                        beginning signs open god you're gathering ithe
                    </p>
                </div>
                <div className="flex flex-col md:flex-row  flex-wrap justify-evenly items-center gap-10 pt-20 px-4">
                    {client.map((item, index) => (
                        <div key={index} className="flex flex-col sm:flex-row items-center text-center sm:text-left max-w-sm sm:max-w-md md:max-w-xs lg:max-w-sm">
                            <img src={item.image} className="w-24 h-24 object-cover" />
                            <div className="sm:pl-5 mt-5 sm:mt-0">
                                <p className="text-xl font-semibold">{item.name}</p>
                                <p className="pt-2 text-gray-500">{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-center h-screen w-full">
                <div className="relative px-6 py-12 sm:px-12 md:px-20 lg:px-32 bg-cover bg-center" style={{ backgroundImage: `url(${logo23})` }}>

                    <div className="relative z-10 text-center max-w-xl mx-auto">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                            GET UPDATE FROM ANYWHERE
                        </h1>
                        <p className="mt-4 text-sm sm:text-base text-white">
                            Bearing Void gathering light light his evening unto don't be afraid.
                        </p>

                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <input
                                type="email"
                                className="w-full sm:w-72 px-4 py-2 border border-white rounded text-white bg-transparent placeholder-white focus:outline-none"
                                placeholder="Email address"
                            />
                            <button className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 transition">
                                GET STARTED
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

