const items = [
    "Single Origin Espresso",
    "Cold Brew",
    "Seasonal Pastries",
    "Pour Over",
    "Reserve Table",
    "Fresh Roasts",
];

export default function HeroSection() {
    return (
        <div className="herosection h-[83.25vh] md:h-[78.3vh] w-full md:flex">
            <div className="h-[45vh] w-full md:h-full md:w-1/3 hero1 flex justify-center items-center">
                <div className="hero-content h-full w-[90%] md:w-[85%]">
                    <div className="mt-5 md:mt-12">
                        <p className="flex justify-start items-center gap-4 text-sm font-semibold">
                            <span className="font-jost font-light text-[#C8883A] tracking-widest uppercase">
                                Est.
                            </span>
                            <span className="font-jost font-light text-[#C8883A] tracking-widest uppercase">
                                2019
                            </span>
                            <span className=" h-1 w-1 block rounded-full bg-[#C8883A]"></span>
                            <span className="font-jost font-light text-[#C8883A] tracking-widest uppercase">
                                Melbourne
                            </span>
                        </p>
                    </div>
                    <div className="mt-4 md:mt-6">
                        <h1 className="flex flex-col text-5xl md:text-7xl font-semibold text-[#F7F2EA]">
                            <span className="font-playfair">Where Every</span>
                            <span className="font-playfair">Sip Tells a</span>
                            <span className="font-playfair italic text-[#C8883A]">
                                Story
                            </span>
                        </h1>
                    </div>
                    <div className="mt-4 md:hidden">
                        <p>
                            <span className="text-[13px] font-jost  text-[#E8D5B7]">
                                Specialty single-origin coffee, handcrafted with
                                intention.
                            </span>
                        </p>
                    </div>
                    <div className="hidden md:flex mt-6">
                        <p className="w-96">
                            <span className="text-md font-light font-jost text-[#E8D5B7] tracking-wider">
                                Specialty single-origin coffee, handcrafted with intention. A slow morning ritual in the heart of the city.
                            </span>
                        </p>
                    </div>
                    <div className="mt-4 md:mt-6 md:gap-4 flex items-center justify-start gap-2">
                        <button className="menuBtn md:px-10 md:py-4 px-5 py-3 bg-[#C8883A] flex items-center justify-center rounded-md">
                            <span className="text-[12px] font-jost md:text-md tracking-widest">
                                EXPLORE MENU
                            </span>
                        </button>
                        <button className="story px-5  md:px-10 md:py-4  py-3 border-b border-b-[#E8D5B7] flex items-center justify-center">
                            <span className="text-[12px] font-jost md:text-md tracking-widest text-[#F7F2EA]">
                                OUR STORY
                            </span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="hero2 h-[38.25vh] md:h-full w-full md:w-2/3 flex justify-center items-center flex-col">
                <div className="hero-image h-full w-[90%] flex items-center justify-center md:hidden">
                    <img
                        src="/heroimg.png"
                        alt=""
                        className="h-[80%] w-full rounded-md"
                    />
                </div>
                <div className="hero-image h-full w-[90%] md:flex items-center justify-center hidden">
                    <img
                        src="/heroimgpc2.png"
                        alt=""
                        className="h-[85%] w-full rounded-md object-cover brightness-60 mask-radial from-black via-black/80 to-transparent"
                    />
                </div>
            </div>
        </div>
    );
}
