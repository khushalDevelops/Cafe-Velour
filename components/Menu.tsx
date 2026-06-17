"use client";
import { div } from "framer-motion/client";

export default function Menu() {
    return (
        <div>
            {/* <!-- Only visible below md breakpoint --> */}
            <section className="block md:hidden bg-white px-5 py-8">
                <p className="font-jost text-[11px] tracking-[3px] uppercase text-[#C8883A] font-normal mb-2">
                    Signature Drinks
                </p>
                <h2 className="font-playfair text-[28px] font-normal text-[#1C120A] leading-tight mb-5">
                    Crafted with intention
                </h2>

                {/* <!-- Scroll Track --> */}
                <div
                    id="menuTrack"
                    className="flex mx-2 gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory
           -mx-5 px-5 pb-3 cursor-grab active:cursor-grabbing
           scrollbar-thin scrollbar-thumb-[#C8883A] scrollbar-track-[#E8D5B7]"
                >
                    {/* <!-- Card 1 --> */}
                    <div
                        className="flex-none w-40 snap-start bg-[#F0E9DB] rounded-md overflow-hidden
                transition-all duration-200 hover:-translate-y-1 hover:shadow-lg select-none"
                    >
                        <img
                            src="item1.png"
                            className="h-27.5 w-full flex items-center object-cover justify-center"
                            alt=""
                        />
                        <div className="p-3 pb-3.5">
                            <p className="font-['Playfair_Display'] text-[15px] text-[#1C120A] leading-snug mb-0.5">
                                Velour Signature
                            </p>
                            <p className="text-[11px] leading-relaxed text-[#3A2E24] opacity-65 font-light mb-2.5">
                                Ethiopian Yirgacheffe, dark cherry and bergamot
                            </p>
                            <div className="flex items-center justify-between pt-2.5 border-t border-[#E8D5B7]">
                                <span className="font-['Playfair_Display'] text-base text-[#C8883A]">
                                    $6.50
                                </span>
                                <button
                                    className="text-[9px] tracking-[1.5px] uppercase bg-[#1C120A] text-[#F7F2EA]
                         px-2.5 py-1.5 rounded-sm font-medium font-['Jost']
                         hover:bg-[#8C5A2B] active:scale-95 transition-all duration-150"
                                >
                                    Add +
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Card 2 --> */}
                    <div
                        className="flex-none w-40 snap-start bg-[#F0E9DB] rounded-md overflow-hidden
                transition-all duration-200 hover:-translate-y-1 hover:shadow-lg select-none"
                    >
                        <img
                            src="item2.png"
                            className="h-27.5 w-full flex items-center object-cover justify-center"
                            alt=""
                        />
                        <div className="p-3 pb-3.5">
                            <p className="font-['Playfair_Display'] text-[15px] text-[#1C120A] leading-snug mb-0.5">
                                Night Bloom
                            </p>
                            <p className="text-[11px] leading-relaxed text-[#3A2E24] opacity-65 font-light mb-2.5">
                                20-hour steep, chocolate finish with vanilla
                                foam
                            </p>
                            <div className="flex items-center justify-between pt-2.5 border-t border-[#E8D5B7]">
                                <span className="font-['Playfair_Display'] text-base text-[#C8883A]">
                                    $8.00
                                </span>
                                <button
                                    className="text-[9px] tracking-[1.5px] uppercase bg-[#1C120A] text-[#F7F2EA]
                         px-2.5 py-1.5 rounded-sm font-medium font-['Jost']
                         hover:bg-[#8C5A2B] active:scale-95 transition-all duration-150"
                                >
                                    Add +
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Card 3 --> */}
                    <div
                        className="flex-none w-40 snap-start bg-[#F0E9DB] rounded-md overflow-hidden
                transition-all duration-200 hover:-translate-y-1 hover:shadow-lg select-none"
                    >
                        <img
                            src="item3.png"
                            className="h-27.5 w-full flex items-center object-cover justify-center"
                            alt=""
                        />

                        <div className="p-3 pb-3.5">
                            <p className="font-['Playfair_Display'] text-[15px] text-[#1C120A] leading-snug mb-0.5">
                                Golden Hour
                            </p>
                            <p className="text-[11px] leading-relaxed text-[#3A2E24] opacity-65 font-light mb-2.5">
                                Colombian Huila, citrus, floral and honey finish
                            </p>
                            <div className="flex items-center justify-between pt-2.5 border-t border-[#E8D5B7]">
                                <span className="font-['Playfair_Display'] text-base text-[#C8883A]">
                                    $9.50
                                </span>
                                <button
                                    className="text-[9px] tracking-[1.5px] uppercase bg-[#1C120A] text-[#F7F2EA]
                         px-2.5 py-1.5 rounded-sm font-medium font-['Jost']
                         hover:bg-[#8C5A2B] active:scale-95 transition-all duration-150"
                                >
                                    Add +
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- Scroll Dots --> */}
                <div className="flex justify-center gap-1.5 mt-3.5" id="dots">
                    <div
                        className="h-1.25 w-4 rounded-full bg-[#C8883A] transition-all duration-250"
                        data-dot="0"
                    ></div>
                    <div
                        className="h-1.25 w-1.25 rounded-full bg-[#E8D5B7] transition-all duration-250"
                        data-dot="1"
                    ></div>
                    <div
                        className="h-1.25 w-1.25 rounded-full bg-[#E8D5B7] transition-all duration-250"
                        data-dot="2"
                    ></div>
                </div>
            </section>
            <div className="hidden md:flex h-screen w-full justify-center items-center">
                <div className="h-[85%] w-[85%]">
                    <div className="h-[30%] w-full flex justify-between items-center">
                        <div className="h-[75%] w-full flex justify-between items-center">
                            <div className="h-full w-fit px-3 flex flex-col gap-4">
                                <div>
                                    <h2>
                                        <span className="uppercase text-[#C8883A] text-sm tracking-widest font-light">
                                            Signature Drinks
                                        </span>
                                    </h2>
                                </div>
                                <div>
                                    <h3 className="flex flex-col">
                                        <span className="playfair text-5xl text-[#1C120A]">
                                            Crafted with
                                        </span>
                                        <span className="playfair text-5xl text-[#1C120A]">
                                            intention
                                        </span>
                                    </h3>
                                </div>
                            </div>
                            <div className="h-full w-fit px-3 flex justify-center items-end">
                                <div className="h-fit w-fit menu-border">
                                    <a href="">
                                        <span className="uppercase text-sm font-light text-[#8C5A2B] tracking-widest">
                                            View Full Menu
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="h-[70%] w-full flex justify-between items-center gap-10">
                        <div className="h-full w-1/3 bg-[#F0E9DB] rounded-lg">
                            <div className="h-1/2 w-full">
                                <img
                                    src="itempc1.png"
                                    alt=""
                                    className="h-full w-full object-cover rounded-t-lg"
                                />
                            </div>
                            <div className="h-1/2 w-full flex justify-center items-center">
                                <div className="h-full w-[85%]">
                                    <div className="h-[75%] w-full menu-border flex justify-start flex-col gap-2">
                                        <div className="mt-2">
                                            <h4>
                                                <span className="uppercase text-[#C8883A] text-sm font-light tracking-widest">
                                                    Espresso
                                                </span>
                                            </h4>
                                        </div>
                                        <div className="">
                                            <h5 className="flex justify-start items-center">
                                                <span className="text-[#1C120A] text-3xl playfair">
                                                    Velour Signature
                                                </span>
                                            </h5>
                                        </div>
                                        <div className="w-[75%]">
                                            <p>
                                                <span className="text-sm text-[#52525c] font-light ">
                                                    Ethiopian Yirgacheffe, notes
                                                    of dark cherry and bergamot
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="h-[25%] w-full flex justify-between">
                                        <div className="w-[40%] h-full flex justify-start items-center">
                                            <p className="text-3xl playfair text-[#8C5A2B]">
                                                <span>$</span>
                                                <span>6.50</span>
                                            </p>
                                        </div>
                                        <div className="w-[40%] h-full flex justify-end items-center">
                                            <button className="px-10 py-2 bg-[#1C120A] rounded-lg">
                                                <span className="uppercase text-[#F7F2EA] text-lg tracking-widest">
                                                    add
                                                </span>
                                                <span className="uppercase text-[#F7F2EA] text-lg tracking-widest">
                                                    +
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="h-full w-1/3 bg-[#F0E9DB]">
                            <div className="h-1/2 w-full ">
                                <img
                                    src="itempc2.png"
                                    alt=""
                                    className="h-full w-full object-cover rounded-t-lg"
                                />
                            </div>
                            <div className="h-1/2 w-full flex justify-center items-center">
                                <div className="h-full w-[85%]">
                                    <div className="h-[75%] w-full menu-border flex justify-start flex-col gap-2">
                                        <div className="mt-2">
                                            <h4>
                                                <span className="uppercase text-[#C8883A] text-sm font-light tracking-widest">
                                                    Espresso
                                                </span>
                                            </h4>
                                        </div>
                                        <div className="">
                                            <h5 className="flex justify-start items-center">
                                                <span className="text-[#1C120A] text-3xl playfair">
                                                    Velour Signature
                                                </span>
                                            </h5>
                                        </div>
                                        <div className="w-[75%]">
                                            <p>
                                                <span className="text-sm text-[#52525c] font-light ">
                                                    Ethiopian Yirgacheffe, notes
                                                    of dark cherry and bergamot
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="h-[25%] w-full flex justify-between">
                                        <div className="w-[40%] h-full flex justify-start items-center">
                                            <p className="text-3xl playfair text-[#8C5A2B]">
                                                <span>$</span>
                                                <span>6.50</span>
                                            </p>
                                        </div>
                                        <div className="w-[40%] h-full flex justify-end items-center">
                                            <button className="px-10 py-2 bg-[#1C120A] rounded-lg">
                                                <span className="uppercase text-[#F7F2EA] text-lg tracking-widest">
                                                    add
                                                </span>
                                                <span className="uppercase text-[#F7F2EA] text-lg tracking-widest">
                                                    +
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="h-full w-1/3 bg-[#F0E9DB]">
                            <div className="h-1/2 w-full ">
                                <img
                                    src="itempc3.png"
                                    alt=""
                                    className="h-full w-full object-cover rounded-t-lg"
                                />
                            </div>
                            <div className="h-1/2 w-full flex justify-center items-center">
                                <div className="h-full w-[85%]">
                                    <div className="h-[75%] w-full menu-border flex justify-start flex-col gap-2">
                                        <div className="mt-2">
                                            <h4>
                                                <span className="uppercase text-[#C8883A] text-sm font-light tracking-widest">
                                                    Espresso
                                                </span>
                                            </h4>
                                        </div>
                                        <div className="">
                                            <h5 className="flex justify-start items-center">
                                                <span className="text-[#1C120A] text-3xl playfair">
                                                    Velour Signature
                                                </span>
                                            </h5>
                                        </div>
                                        <div className="w-[75%]">
                                            <p>
                                                <span className="text-sm text-[#52525c] font-light ">
                                                    Ethiopian Yirgacheffe, notes
                                                    of dark cherry and bergamot
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="h-[25%] w-full flex justify-between">
                                        <div className="w-[40%] h-full flex justify-start items-center">
                                            <p className="text-3xl playfair text-[#8C5A2B]">
                                                <span>$</span>
                                                <span>6.50</span>
                                            </p>
                                        </div>
                                        <div className="w-[40%] h-full flex justify-end items-center">
                                            <button className="px-10 py-2 bg-[#1C120A] rounded-lg">
                                                <span className="uppercase text-[#F7F2EA] text-lg tracking-widest">
                                                    add
                                                </span>
                                                <span className="uppercase text-[#F7F2EA] text-lg tracking-widest">
                                                    +
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
