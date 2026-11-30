"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "../navbar";
import { Unredacted } from "../ui/unredacted";
import { Seperator } from "../ui/seperator";

function BinderLines() {
    return (
        <div className="flex flex-row gap-1.5 shrink-0" aria-hidden="true">
            <div className="w-1 bg-redaction opacity-75" />
            <div className="w-1 bg-redaction opacity-95" />
        </div>
    );
}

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
        <div className="min-h-screen w-full flex justify-center courier-new overflow-x-clip">
            <a
                href="#file"
                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-redaction focus:text-background focus:px-4 focus:py-3 uppercase tracking-widest"
            >
                Skip to file
            </a>

            {/*
              Navbar comes first in the DOM so keyboard / remote focus reaches it
              first. Compact: tabs across the top. md+: binder tabs on the right.
            */}
            <div className="w-full max-w-5xl flex flex-col md:flex-row-reverse">
                <Navbar />

                <div className="flex-1 min-w-0 flex flex-row">
                    <BinderLines />

                    <main
                        id="file"
                        tabIndex={-1}
                        className="@container flex-1 min-w-0 flex flex-col gap-2 py-4 px-3 sm:px-4 lg:px-6 focus:outline-none"
                    >
                        {children}

                        <Seperator />

                        <div className="uppercase flex flex-col gap-1 @md:flex-row justify-between">
                            <Unredacted>File: 17D01O05B-24R51L66N</Unredacted>

                            <Unredacted>{`Page: ${pageName}`}</Unredacted>
                        </div>
                    </main>

                    <BinderLines />
                </div>
            </div>
        </div>
    );
}
