import { div } from "framer-motion/client";

export default function Story() {
    return (
        <div className="">
            <div className="md:hidden h-screen w-full bg-[#F0E9DB]">
                <div className="story-img h-[35%] flex justify-center items-center">
                    <div className="h-[80%] w-[88%]">
                        <img
                            src="/heroimgpc2.png"
                            alt=""
                            className="object-cover h-full w-full rounded-lg"
                        />
                    </div>
                </div>
                <div className="story-content h-[30%] w-full flex justify-center items-center">
                    <div className="w-[88%] h-[95%] flex items-start justify-center flex-col gap-2">
                        <div className="topic">
                            <p>
                                <span className="font-jost uppercase text-[#C8883A] text-[12px] tracking-widest">
                                    Our Philosophy
                                </span>
                            </p>
                        </div>
                        <div className="title">
                            <p>
                                <span className="font-playfair text-3xl text-[#1C120A]">
                                    Coffee as an art form
                                </span>
                            </p>
                        </div>
                        <div className="content w-[95%]">
                            <p>
                                <span className="text-[#3A2E24] font-jost">
                                    We source our beans from small family farms
                                    across Ethiopia, Colombia, and Guatemala.
                                    Every cup is a conversation between origin,
                                    craft, and you.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="story-proofs h-[35%] flex justify-center items-center">
                    <div className="w-[88%] h-[90%] flex flex-wrap justify-center items-center gap-5">
                        <div className="proof1 w-[45%] h-[45%] bg-white rounded-md flex justify-center items-center">
                            <div className="w-[90%] h-[80%]">
                                <div>
                                    <p>
                                        <span className="text-3xl font-playfair font-semibold text-[#C8883A] ">
                                            12+
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <p>
                                        <span className="text-[#3A2E24] font-jost text-sm tracking-wider uppercase">
                                            origin countries
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="proof2 w-[45%] h-[45%] bg-white rounded-md flex justify-center items-center">
                            <div className="w-[90%] h-[80%]">
                                <div>
                                    <p>
                                        <span className="text-3xl font-playfair font-semibold text-[#C8883A]">
                                            6yr
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <p>
                                        <span className="text-[#3A2E24] font-jost text-sm tracking-wider uppercase">
                                            of craft
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="proof3 w-[45%] h-[45%] bg-white rounded-md flex justify-center items-center">
                            <div className="w-[90%] h-[80%]">
                                <div>
                                    <p>
                                        <span className="text-3xl font-playfair font-semibold text-[#C8883A]">
                                            84º
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <p>
                                        <span className="text-[#3A2E24] font-jost text-sm tracking-wider uppercase">
                                            Brew Precision
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="proof4 w-[45%] h-[45%] bg-white rounded-md flex justify-center items-center">
                            <div className="w-[90%] h-[80%]">
                                <div className="">
                                    <p className="">
                                        <span className="text-3xl font-playfair text-[#C8883A]">
                                            ∞
                                        </span>
                                    </p>
                                </div>
                                <div>
                                    <p>
                                        <span className="text-[#3A2E24] font-jost text-sm tracking-wider uppercase">
                                            Good Mornings
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden md:flex">
                <div className="h-screen w-full bg-[#F0E9DB] flex">
                    <div className="h-full w-1/2 border-r border-r-[#8C5A2B] flex justify-center items-center">
                        <div className="content h-[85%] w-[75%]">
                            <div className="content1 h-[60%] flex justify-center flex-col gap-7">
                                <div className="topic">
                                    <h2>
                                        <span className="text-[#C8883A] uppercase tracking-widest font-jost">
                                            Our Philosophy
                                        </span>
                                    </h2>
                                </div>
                                <div className="title text-5xl flex flex-col gap-0">
                                    <h3>
                                        <span className="playfair text-[#1C120A]  font-playfair">
                                            Coffee as an
                                        </span>
                                    </h3>
                                    <h3>
                                        <span className="playfair italic text-[#8C5A2B] font-playfair">
                                            art form
                                        </span>
                                        <span className="playfair italic text-[#1C120A] font-playfair">
                                            ,
                                        </span>
                                    </h3>
                                    <h3>
                                        <span className="playfair text-[#1C120A] font-playfair">
                                            not a routine
                                        </span>
                                    </h3>
                                </div>
                                <div className="para w-[70%]">
                                    <p>
                                        <span className="text-[#3A2E24] font-jost">
                                            We source our beans from small
                                            family farms across Ethiopia,
                                            Colombia, and Guatemala — building
                                            relationships, not supply chains.
                                            Every cup is a conversation between
                                            origin, craft, and you.
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="content2 h-[40%] w-full flex flex-col">
                                <div className="h-1/2 w-full flex ">
                                    <div className="box1 h-full w-1/2 flex flex-col justify-center item-start gap-1">
                                        <h4 className="playfair text-[#C8883A] text-4xl font-bold">
                                            <span>12</span>
                                            <span>+</span>
                                        </h4>
                                        <p>
                                            <span className="text-[#3A2E24] text-lg tracking-wider font-jost">
                                                Origin Countries
                                            </span>
                                        </p>
                                    </div>
                                    <div className="box2 h-full w-1/2 flex flex-col justify-center item-start gap-1">
                                        <h4 className="playfair text-[#C8883A] text-4xl font-bold">
                                            <span>6yr</span>
                                        </h4>
                                        <p>
                                            <span className="text-[#3A2E24] text-lg tracking-wider font-jost">
                                                Of Craft
                                            </span>
                                        </p>
                                    </div>
                                </div>
                                <div className="h-1/2 w-full flex">
                                    <div className="box3 h-full w-1/2 flex flex-col justify-center item-start gap-1">
                                        <h4 className="relative playfair text-[#C8883A] text-4xl font-bold h-12.5 w-fit flex items-startr">
                                            <span>8</span>
                                            <span className="absolute left-4 bottom-1">
                                                4°
                                            </span>
                                        </h4>
                                        <p>
                                            <span className="text-[#3A2E24] text-lg tracking-wider font-jost">
                                                Brew Precision
                                            </span>
                                        </p>
                                    </div>
                                    <div className="box4 h-full w-1/2 flex flex-col justify-center item-start gap-1">
                                        <h4 className="playfair text-[#C8883A] text-4xl font-bold">
                                            <span>∞</span>
                                        </h4>
                                        <p>
                                            <span className="text-[#3A2E24] text-lg tracking-wider font-jost">
                                                Good Mornings
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="h-full w-1/2 flex justify-center items-center">
                        <div className="h-[85%] w-[75%] flex justify-between flex-col items-center">
                            <div className="h-[75%] w-full flex justify-center items-center">
                                <img
                                    src="baristaAtWork.jpg"
                                    alt=""
                                    className="h-full w-[90%] object-cover rounded-lg"
                                />
                            </div>
                            <div className="h-[20%] w-full flex justify-center items-center">
                                <img
                                    src="roastery.jpg"
                                    alt=""
                                    className="h-full w-[90%] object-cover rounded-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
