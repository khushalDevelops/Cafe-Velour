import { div } from "framer-motion/client";

export default function Footer() {
    return (
        <div>
            <div className="md:hidden h-[80vh] w-full ">
                <div className="footer-border h-[35vh] w-full bg-[#1C120A]">
                    <div className="h-[40%] w-full">
                        <p className="h-full w-full flex items-center justify-center">
                            <span className="font-playfair text-8xl flex items-center justify-center text-[#8C5A2B]">
                                "
                            </span>
                        </p>
                    </div>
                    <div className="h-[60%] w-full flex items-center justify-center flex-col">
                        <div className="h-1/2 w-[75%] flex justify-center items-center">
                            <p className="flex justify-center items-center flex-col">
                                <span className="font-playfair text-[#F7F2EA] italic text-lg flex items-center justify-center">
                                    The kind of place that makes you
                                </span>
                                <span></span>
                                <span className="font-playfair text-[#F7F2EA] italic text-lg flex items-center justify-center">
                                    forget you were in a hurry.
                                </span>
                            </p>
                        </div>
                        <div className="h-1/2 w-[75%] flex justify-center items-center">
                            <p>
                                <span className="uppercase font-jost text-[#C8883A] text-[10px] font-light tracking-widest">
                                    — Amelia W., Regular since 2021
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="h-[45vh] w-full bg-zinc-950 flex justify-center items-center">
                    <div className=" h-[85%] w-[85%]">
                        <div className="footer-border h-[80%] w-full flex flex-col justify-center gap-6">
                            <div className="flex flex-col gap-2">
                                <div>
                                    <h3 className="flex justify-start items-center gap-1">
                                        <span className="font-playfair text-2xl text-[#F7F2EA]">
                                            CAFÉ
                                        </span>
                                        <div className=" h-1 w-1 bg-[#C8883A] rounded-full"></div>
                                        <span className="font-playfair text-2xl text-[#F7F2EA]">
                                            VELOUR
                                        </span>
                                    </h3>
                                </div>
                                <div>
                                    <p>
                                        <span className="text-[#52525c] font-jost text-sm">
                                            42 Laneway St, Fitzroy · Melbourne
                                            VIC 3065
                                        </span>
                                    </p>
                                    <p>
                                        <span className="text-[#52525c] font-jost text-sm">
                                            Mon–Fri 7am–6pm · Sat–Sun 8am–5pm
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div>
                                    <p className="flex gap-4">
                                        <a
                                            href=""
                                            className="text-[#52525c] font-jost font-semibold text-sm"
                                        >
                                            MENU
                                        </a>
                                        <a
                                            href=""
                                            className="text-[#52525c] font-jost font-semibold text-sm"
                                        >
                                            INSTAGRAM
                                        </a>
                                        <a
                                            href=""
                                            className="text-[#52525c] font-jost font-semibold text-sm"
                                        >
                                            RESERVE
                                        </a>
                                    </p>
                                </div>
                                <div>
                                    <p>
                                        <span className="text-[#52525c] font-jost font-semibold text-sm uppercase">
                                            Wholesale
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="h-[15%] w-[85%] flex justify-start items-center">
                            <p>
                                <span className="text-[#52525c] font-jost font-light text-sm">
                                    © 2025 Café Velour
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hidden md:flex flex-col h-screen w-screen">
                <div className="h-[55%] w-full bg-[#F0E9DB] flex justify-center items-center">
                    <div className="h-[80%] w-[80%]">
                        <div className="h-[30%] w-full flex justify-center items-center">
                            <p className="h-fit w-fit flex items-center justify-center">
                                <span className="text-8xl flex items-center justify-center text-[#8C5A2B] font-playfair">
                                    "
                                </span>
                            </p>
                        </div>
                        <div className="h-[70%] w-full flex items-center justify-center flex-col gap-5">
                            <div className="w-[60%] flex items-center justify-center">
                                <p className="flex justify-center items-center flex-col gap-1">
                                    <span className="font-playfair italic text-[#1C120A] text-3xl">
                                        Velour is the kind of place that makes
                                        you forget you
                                    </span>
                                    <span className="font-playfair italic text-[#1C120A] text-3xl">
                                        were in a hurry. The coffee is
                                        extraordinary, the
                                    </span>
                                    <span className="font-playfair italic text-[#1C120A] text-3xl">
                                        silence is generous.
                                    </span>
                                </p>
                            </div>
                            <div>
                                <p>
                                    <span className="text-[#8C5A2B] font-jost uppercase tracking-widest text-sm">
                                        — Amelia W., Regular since 2021
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="h-[45%] w-full bg-[#1C120A]">
                    <div className="h-[85%] w-full footer-border flex justify-center items-center">
                        <div className="h-[80%] w-[85%]  flex">
                            <div className="h-full w-[40%] flex gap-1 flex-col mt-4">
                                <div>
                                    <h3 className="flex justify-start items-center gap-1">
                                        <span className="font-playfair text-2xl text-[#F7F2EA]">
                                            CAFÉ
                                        </span>
                                        <div className=" h-1 w-1 bg-[#C8883A] rounded-full"></div>
                                        <span className="font-playfair text-2xl text-[#F7F2EA]">
                                            VELOUR
                                        </span>
                                    </h3>
                                </div>
                                <div className="w-[50%]">
                                    <p>
                                        <span className="font-jost text-[#52525c] text-sm">
                                            A specialty coffee house in the
                                            heart of Melbourne. Sourced with
                                            love, brewed with precision.
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="h-full w-[60%] flex justify-between items-center">
                                <div className="h-full w-[40%] mt-4 flex justify-start items-start flex-col gap-3">
                                    <div>
                                        <h5>
                                            <span className="text-[#C8883A] font-jost uppercase font-semibold tracking-wider text-sm">
                                                Visit Us
                                            </span>
                                        </h5>
                                    </div>
                                    <div>
                                        <p className="flex flex-col">
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">42 Laneway St, Fitzroy</span>
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Melbourne VIC 3065</span>
                                        </p>
                                    </div>
                                    <div>
                                        <p className="flex flex-col">
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Mon–Fri · 7am–6pm</span>
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Sat–Sun · 8am–5pm</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 h-full w-[40%] flex justify-start items-start flex-col gap-3">
                                    <div>
                                        <h5>
                                            <span className="text-[#C8883A] font-jost uppercase font-semibold tracking-wider text-sm">
                                                Connect
                                            </span>
                                        </h5>
                                    </div>
                                    <div>
                                        <p className="flex flex-col gap-2">
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Instagram</span>
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Newsletter</span>
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Reserve a Table</span>
                                            <span className="text-[#52525c] text-sm tracking-wider font-jost">Wholesale</span>

                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="h-[15%] w-full flex items-center justify-center">
                        <div className="w-[85%] h-[90%] flex items-center justify-between">
                            <div>
                                <p>
                                    <span className="text-sm text-[#52525c] font-jost  tracking-wide">
                                        © 2025 Café Velour. All rights reserved.
                                    </span>
                                </p>
                            </div>
                            <div>
                                <p>
                                    <span className="text-sm font-jost text-[#52525c] tracking-wide">
                                        Designed with intention.
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
