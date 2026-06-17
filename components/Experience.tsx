export default function Experience() {
    return (
        <div className="hidden md:flex h-screen w-full bg-[#1C120A]">
            <div className="h-full w-1/2 flex justify-center items-center">
                <div className="h-[85%] w-[75%] flex flex-col justify-between items-center">
                    <div className="h-[75%] w-full flex justify-center items-center">
                        <img
                            src="cafeWithMorningLight.jpg"
                            alt=""
                            className="h-full w-[90%] object-cover rounded-lg"
                        />
                    </div>
                    <div className="h-[20%] w-[90%] flex justify-between items-center">
                        <div className="h-full w-[48%]">
                            <img
                                src="pouroverCoffee.jpg"
                                alt=""
                                className="h-full w-full object-cover rounded-lg"
                            />
                        </div>
                        <div className="h-full w-[48%]">
                            <img
                                src="roastDetaisl.jpg"
                                alt=""
                                className="h-full w-full object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-full w-1/2 flex justify-center items-center">
                <div className="h-[85%] w-[75%] flex flex-col justify-center items-center">
                    <div className="content1 h-[50%] w-full flex justify-center flex-col gap-7">
                        <div className="topic">
                            <h2>
                                <span className="font-jost text-[#C8883A] uppercase tracking-widest text-sm font-light">
                                    The Experience
                                </span>
                            </h2>
                        </div>
                        <div className="title text-5xl flex flex-col gap-0">
                            <h3>
                                <span className="font-playfair text-[#F7F2EA]">
                                    A refuge from
                                </span>
                            </h3>
                            <h3>
                                <span className="font-playfair text-[#F7F2EA]">
                                    the rush
                                </span>
                            </h3>
                        </div>
                        <div className="para w-[70%]">
                            <p>
                                <span className="font-jost text-[#52525c]">
                                    We believe a great café is more than coffee.
                                    It's the warmth of worn wood, the sound of
                                    quiet jazz, a table that's always yours for
                                    as long as you need it.
                                </span>
                            </p>
                        </div>
                    </div>
                    <div className="content2 h-[50%] w-full flex flex-col">
                        <div className="h-full w-[80%]">
                            <div className="h-1/3 w-full flex justify-center items-center">
                                <div className="h-[80%] w-[20%] flex justify-center items-center">
                                    <h4>
                                        <span className="font-playfair text-5xl tracking-tighter text-[#8C5A2B] font-bold">
                                            01
                                        </span>
                                    </h4>
                                </div>
                                <div className="h-full w-[80%]">
                                    <div className="h-[40%] flex justify-start items-end">
                                        <h4>
                                            <span className="font-jost tracking-wide text-[#F7F2EA]">
                                                Specialty Sourced
                                            </span>
                                        </h4>
                                    </div>
                                    <div className="h-[60%] w-[80%]">
                                        <p>
                                            <span className="text-sm font-jost text-[#52525c]">
                                                Direct trade with farms in 12
                                                countries, full traceability on
                                                every cup.
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="h-1/3 w-full flex justify-center items-center">
                                <div className="h-[80%] w-[20%] flex justify-center items-center">
                                    <h4>
                                        <span className="font-playfair text-5xl tracking-tighter text-[#8C5A2B] font-bold">
                                            02
                                        </span>
                                    </h4>
                                </div>
                                <div className="h-full w-[80%]">
                                    <div className="h-[40%] flex justify-start items-end">
                                        <h4>
                                            <span className="font-jost tracking-wide text-[#F7F2EA]">
                                                Slow Mornings
                                            </span>
                                        </h4>
                                    </div>
                                    <div className="h-[60%] w-[80%]">
                                        <p>
                                            <span className="text-sm font-jost text-[#52525c]">
                                                No rush culture. Tables are
                                                yours. The WiFi is fast, the
                                                pace is slow.
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="h-1/3 w-full flex justify-center items-center">
                                <div className="h-[80%] w-[20%] flex justify-center items-center">
                                    <h4>
                                        <span className="font-playfair text-5xl tracking-tighter text-[#8C5A2B] font-bold">
                                            03
                                        </span>
                                    </h4>
                                </div>
                                <div className="h-full w-[80%]">
                                    <div className="h-[40%] flex justify-start items-end">
                                        <h4>
                                            <span className="tracking-wide text-[#F7F2EA] font-jost">
                                                In-House Roasting
                                            </span>
                                        </h4>
                                    </div>
                                    <div className="h-[60%] w-[80%]">
                                        <p>
                                            <span className="text-sm  text-[#52525c] font-jost">
                                                Roasted weekly in small batches.
                                                Always at peak freshness.
                                            </span>
                                        </p>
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
