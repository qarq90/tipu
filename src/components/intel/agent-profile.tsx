import React from "react";
import { Redacted } from "../ui/redacted";
import { Unredacted } from "../ui/unredacted";
import Image from "next/image";
import { agentDetails } from "@/data/intel-data";
import mugshot from "../../../public/intel/mugshot.png";

export function AgentProfile() {
    return (
        <section className="relative flex flex-col items-center my-4">
            <div className="flex flex-col items-center @2xl:flex-row @2xl:items-start w-full gap-6 @2xl:gap-8 max-w-5xl">
                <div className="w-full max-w-xs @2xl:max-w-none @2xl:w-[40%] flex justify-center">
                    <Image
                        src={mugshot}
                        alt="Agent mugshot"
                        width={400}
                        height={400}
                        sizes="(min-width: 120rem) 28rem, (min-width: 48rem) 20rem, 80vw"
                        placeholder="blur"
                        className="grayscale opacity-80 w-full h-auto"
                    />
                </div>

                <div className="w-full @2xl:w-[60%]">
                    <div className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] @md:grid-cols-2 gap-x-4 gap-y-1 break-words">
                        {agentDetails.map((detail, index) => (
                            <React.Fragment key={index}>
                                <Unredacted>
                                    {String(detail.label + ":")}
                                </Unredacted>
                                <div className="uppercase tracking-wider">
                                    {!detail.isRedacted ? (
                                        <Unredacted>
                                            {String(detail.value)}
                                        </Unredacted>
                                    ) : (
                                        <Redacted
                                            characters={
                                                detail.redactionLength || 8
                                            }
                                        />
                                    )}
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
