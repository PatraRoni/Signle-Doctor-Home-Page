import React from "react";
import logo from "../assets/logo.png";
import facebook from "../assets/facebook.png"
import instagram from "../assets/instagram.png"
import x from "../assets/x.png"
import location from "../assets/location.png"
import phone from "../assets/phone.png"
import mail from "../assets/mail.png"
import browser from "../assets/browser.png"

export default function Footer() {


    return (
        <footer id="footer" className="bg-[#008173] text-gray-300 relative">

            <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* LEFT */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            {/* debug: border + overflow-hidden to show/clip the image */}
                            <img className=" h-20 w-35" src={logo} alt="" />
                            <div className="leading-tight">
                                <div className="text-[20px] tracking-[0.2em] text-[#E5E5E5] font-bruno-ace-sc">MED</div>
                                <div className="-mt-0.5 text-[20px] font-semibold tracking-[0.12em] text-[#E5E5E5] font-bruno-ace-sc">CONNECT</div>
                            </div>
                        </div>

                        <p className="font-dmsans font-semibold text-[14px] leading-[16px] tracking-[0.02em] capitalize text-[#CFCFCF]  max-w-sm p-2">
                            A Creative Media Marketing Agency Specializing In Influencer Marketing, Content Creation, Graphic Design, And Video Production.
                        </p>

                        <div className="flex items-center gap-3">
                            <img className="h-6 w-6 " src={facebook} alt="" />
                            <img className="h-6 w-6 " src={instagram} alt="" />
                            <img className="h-6 w-6 " src={x} alt="" />
                        </div>

                        <div className="border-t border-white pt-4 text-xs text-[#CFCFCF] font-dmsans">
                            <p>Design and development by cognivaa</p>
                        </div>
                    </div>

                    {/* MIDDLE */}
                    <div className="ml-40">
                        <h4 className="text-sm font-semibold text-[#FFFFFF]  mb-4 font-dmsans">QUICK LINKS</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:underline text-[#CFCFCF] font-dmsans">Home</a></li>
                            <li><a href="#about" className="hover:underline text-[#CFCFCF] font-dmsans">About</a></li>
                            <li><a href="#" className="hover:underline text-[#CFCFCF] font-dmsans">Services</a></li>

                        </ul>
                    </div>

                    {/* RIGHT */}
                    <div>
                        <h4 className="text-sm font-semibold text-[#FFFFFF] mb-4 font-dmsans">SERVICES</h4>
                        <address className="not-italic text-sm space-y-3 text-[#CFCFCF] font-dmsans">
                            <p className="flex gap-3"><img className="h-4 w-4 " src={location} alt="" /> Pioneer Tower Premises No. 20–085, Street No. 85, Opposite Tank No. 2, 1st Floor, Action Area - I, Plot - AB-109, Newtown, West Bengal 700156</p>
                            <div className="flex items-start gap-3"><img className="h-4 w-4" src={phone} alt="" /><div className="text-sm text-[#CFCFCF] font-dmsans">+7439537213</div></div>
                            <div className="flex items-start gap-3"><img className="h-4 w-4" src={mail} alt="" /><div className="text-sm text-[#CFCFCF] font-dmsans">example@gmail.com</div></div>
                            <div className="flex items-start gap-3"><img className="h-4 w-4" src={browser} alt="" /><div className="text-sm text-[#CFCFCF] font-dmsans">bestcatering.com</div></div>
                        </address>
                    </div>
                </div>
            </div>
        </footer>
    );
}
