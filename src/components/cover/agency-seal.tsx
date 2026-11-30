import Image from "next/image";

export function AgencySeal() {
    return (
        <section className="relative flex flex-col items-center my-8 @lg:my-12 opacity-95">
            {/* 17.5rem = original 280px; shrinks on narrow columns, grows with TV scale. */}
            <div className="relative w-[min(17.5rem,85cqi)] aspect-square">
                <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 280 280"
                    aria-hidden="true"
                >
                    <defs>
                        <path
                            id="circlePath"
                            d="M 140,140
                       m -115,0
                       a 115,115 0 1,1 230,0
                       a 115,115 0 1,1 -230,0"
                        />
                    </defs>

                    <text
                        className="font-mono font-bold fill-[#1a1c1e] uppercase tracking-wider"
                        fontFamily="monospace"
                        fontWeight="bold"
                        letterSpacing="3"
                    >
                        {/* px here are SVG user units, so text scales with the seal. */}
                        <textPath
                            href="#circlePath"
                            startOffset="0%"
                            className="text-[20px] tracking-wider cursor-not-allowed"
                        >
                            &nbsp;&nbsp;&nbsp;CREATIVE INTERFACE AGENCY
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ACCESS LEVEL: ██████
                        </textPath>
                    </text>
                </svg>

                <Image
                    src="/imgs/cover/logo_stroke.png"
                    alt=""
                    width={200}
                    height={200}
                    sizes="(min-width: 120rem) 20rem, 12.5rem"
                    preload
                    className="absolute inset-0 m-auto z-10 w-[71.43%] h-auto"
                />
                <Image
                    src="/imgs/cover/pfp_without_bg.png?v=2"
                    alt="Creative Interface Agency seal"
                    width={200}
                    height={200}
                    sizes="(min-width: 120rem) 20rem, 12.5rem"
                    preload
                    className="absolute inset-0 m-auto z-0 w-[71.43%] h-auto"
                />
            </div>
        </section>
    );
}
