export function Stamp({
    children,
    tilt = "left",
}: Readonly<{
    children: React.ReactNode;
    tilt?: "left" | "right";
}>) {
    const tiltClass = tilt === "left" ? "-rotate-4" : "rotate-4";

    return (
        <>
            {/* Font size tracks the content column width (cqi), capped at the original text-7xl. */}
            <section
                className={`bebas-neue inline-block uppercase text-[clamp(2.25rem,13cqi,4.5rem)] leading-none opacity-75 tracking-widest rounded-sm text-center my-6 @lg:my-8 border-3 text-red-500 border-red-500 p-3 @lg:p-4 shadow-md break-words ${tiltClass}`}
            >
                {children}
            </section>
        </>
    );
}
