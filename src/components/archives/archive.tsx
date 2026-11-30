"use client";

import Image from "next/image";
import Link from "next/link";
import { Unredacted } from "@/components/ui/unredacted";
import { ArchivedProject } from "@/types/archives";
import { Redacted } from "../ui/redacted";

export function Archive({ project }: { project: ArchivedProject }) {
    return (
        <div className="flex flex-col gap-2">
            {project.isRedacted ? (
                <div className="bg-redaction opacity-95 text-background text-center flex justify-center items-center tracking-widest aspect-[2/1] w-full mb-1 cursor-not-allowed text-xl @sm:text-2xl" role="img" aria-label="Classified image">
                    [CLASSIFIED IMAGE]
                </div>
            ) : (
                <div className="relative w-full aspect-[2/1] mb-1">
                    <Image
                        src={project.img}
                        alt={`${project.name} screenshot`}
                        fill
                        sizes="(min-width: 120rem) 36rem, (min-width: 64rem) 28rem, (min-width: 48rem) 45vw, 100vw"
                        className="object-cover grayscale"
                    />
                </div>
            )}

            {project.isRedacted ? (
                <>
                    <div className="bg-redaction opacity-95 text-background text-center flex justify-center items-center tracking-widest min-h-6 w-full mt-1 cursor-not-allowed text-base @sm:text-xl">
                        [CLASSIFIED TITLE]
                    </div>
                    <Redacted characters={325} />
                </>
            ) : (
                <>
                    <Unredacted className="text-2xl">{project.name}</Unredacted>
                    <Unredacted>{project.desc}</Unredacted>
                </>
            )}

            {project.isRedacted ? (
                <div className="bg-redaction opacity-95 text-background text-center flex justify-center items-center tracking-widest min-h-6 w-full @sm:w-2/3 mt-1 cursor-not-allowed">
                    [ACCESS RESTRICTED]
                </div>
            ) : (
                <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center min-h-11"
                >
                    <Unredacted className="uppercase">
                        Open Archive &gt;
                    </Unredacted>
                </Link>
            )}
        </div>
    );
}
