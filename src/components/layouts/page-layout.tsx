"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "../navbar";
import { Unredacted } from "../ui/unredacted";
import { Seperator } from "../ui/seperator";

export function PageLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();

    const pageName = (() => {
        switch (pathname) {
            case "/":
                return "cover";
            case "/intel":
                return "intel";
            case "/archives":
                return "archives";
            case "/network":
                return "network";
            default:
                return "classified";
        }
    })();

    return (
        <main className="min-h-screen w-full flex justify-center courier-new">
            <div className="w-full max-w-5xl flex flex-row">
                <div className="flex flex-row gap-1.5 shrink-0">
                    <div className="w-1 bg-redaction opacity-75" />
                    <div className="w-1 bg-redaction opacity-95" />
                </div>

                <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex-1 flex flex-col gap-2 py-4 px-4">
                        {children}

                        <Seperator />

                        <div className="uppercase flex flex-col sm:flex-row justify-between">
                            <Unredacted>File: 17D01O05B-24R51L66N</Unredacted>

                            <Unredacted>{`Page: ${pageName}`}</Unredacted>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row shrink-0">
                    <div className="flex flex-row gap-1.5">
                        <div className="w-1 bg-redaction opacity-75" />
                        <div className="w-1 bg-redaction opacity-95" />
                    </div>

                    <Navbar />
                </div>
            </div>
        </main>
    );
}
