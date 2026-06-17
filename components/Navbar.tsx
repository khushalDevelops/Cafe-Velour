"use client";

import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-screen z-50 relative">

            {/* ── Main bar ── */}
            <div className="bg-[#F7F2EA] h-[10vh] md:h-[13vh] w-full flex justify-between items-center">

                {/* Logo */}
                <div className="pl-5 md:pl-0 md:w-[20vw] md:h-full flex justify-center items-center gap-1">
                    <p className="font-playfair text-[#1C120A] text-xl font-normal">CAFÉ</p>
                    <div className="h-1 w-1 bg-[#C8883A] rounded-full"></div>
                    <p className="font-playfair text-[#1C120A] text-xl font-normal">VELOUR</p>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex md:w-[80vw] md:h-full">
                    <div className="h-full w-[80%] flex items-center justify-center">
                        <ul className="flex items-center justify-center gap-8">
                            <li><a className="font-jost text-sm tracking-widest text-[#3A2E24] hover:text-[#C8883A] transition-colors" href="#">MENU</a></li>
                            <li><a className="font-jost text-sm tracking-widest text-[#3A2E24] hover:text-[#C8883A] transition-colors" href="#story">STORY</a></li>
                            <li><a className="font-jost text-sm tracking-widest text-[#3A2E24] hover:text-[#C8883A] transition-colors" href="#reserve">RESERVE</a></li>
                            <li><a className="font-jost text-sm tracking-widest text-[#3A2E24] hover:text-[#C8883A] transition-colors" href="#social">FIND US</a></li>
                        </ul>
                    </div>
                    <div className="h-full w-[20%] flex justify-center items-center">
                        <button className="font-jost px-4 py-2 text-[#F7F2EA] bg-[#1C120A] text-xs tracking-widest hover:bg-[#3A2E24] transition-colors whitespace-nowrap rounded-sm">
                            ORDER NOW
                        </button>
                    </div>
                </div>

                {/* Hamburger — mobile only */}
                <button
                    className="p-5 md:hidden z-50"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    <div className="flex flex-col gap-[5px]">
                        <span className={`block w-5 h-[1.5px] bg-[#1C120A] transition-all duration-300 origin-center ${isOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}></span>
                        <span className={`block w-5 h-[1.5px] bg-[#1C120A] transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
                        <span className={`block w-5 h-[1.5px] bg-[#1C120A] transition-all duration-300 origin-center ${isOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`}></span>
                    </div>
                </button>
            </div>

            {/* ── Mobile dropdown — NO fixed, just flows below the bar ── */}
            <div
                className={`
                    md:hidden w-full bg-[#F7F2EA] shadow-lg
                    overflow-hidden transition-all duration-300 ease-in-out
                    ${isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}
                `}
            >
                <ul className="flex flex-col items-center gap-5 pt-6 pb-4 font-jost text-sm tracking-widest text-[#3A2E24]">
                    <li>
                        <a className="hover:text-[#C8883A] transition-colors"
                           href="#" onClick={() => setIsOpen(false)}>MENU</a>
                    </li>
                    <li>
                        <a className="hover:text-[#C8883A] transition-colors"
                           href="#story" onClick={() => setIsOpen(false)}>STORY</a>
                    </li>
                    <li>
                        <a className="hover:text-[#C8883A] transition-colors"
                           href="#reserve" onClick={() => setIsOpen(false)}>RESERVE</a>
                    </li>
                    <li>
                        <a className="hover:text-[#C8883A] transition-colors"
                           href="#social" onClick={() => setIsOpen(false)}>FIND US</a>
                    </li>
                </ul>
                <div className="flex justify-center pb-6">
                    <button
                        onClick={() => setIsOpen(false)}
                        className="font-jost px-6 py-2.5 text-[#F7F2EA] bg-[#1C120A] rounded-sm text-xs tracking-widest hover:bg-[#3A2E24] transition-colors"
                    >
                        ORDER NOW
                    </button>
                </div>
            </div>

        </div>
    );
}