import logo from "./assets/logo.png.webp"
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";

export default function Footer() {

    return (<>
        <div className="text-center flex flex-col items-center  pb-20">
            <div className="pt-5">
                <img src={logo} alt="logo" />
                <h1 className="pt-5 text-xl">FOLLOW ME</h1>
            </div>
            <div className="flex justify-center pt-5">
                <div className="text-xl text-gray-500 hover:text-violet-500 transition duration-300 px-5 cursor-pointer"><FaFacebookF /></div>
                <div className="text-xl text-gray-500 hover:text-violet-500 transition duration-300 px-5 cursor-pointer"><FaTwitter /></div>
                <div className="text-xl text-gray-500 hover:text-violet-500 transition duration-300 px-5 cursor-pointer"><FaDribbble /></div>
                <div className="text-xl text-gray-500 hover:text-violet-500 transition duration-300 px-5 cursor-pointer"><FaBehance /></div>
            </div>
            <p className="pt-5 text-gray-500">Copyright ©2025 All rights reserved | This template is made with by Colorlib</p>
        </div>
    </>
    )
}
