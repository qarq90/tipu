import { networkChannels } from "@/data/network-data";
import { Unredacted } from "../ui/unredacted";

export function Channels() {
    return (
        <section className="grid gap-4 grid-cols-1 @xl:grid-cols-2 my-4">
            {networkChannels.map((c, i) =>
                c.isRedacted ? (
                    <div
                        key={i}
                        role="img"
                        aria-label="Redacted channel"
                        className="flex items-center gap-4 p-4 border border-dashed cursor-not-allowed"
                    >
                        <c.icon
                            size={64}
                            aria-hidden="true"
                            className="text-redaction/95 shrink-0 size-12 @md:size-16"
                        />
                        <div className="flex-col flex min-w-0 flex-1">
                            <div className="bg-redaction/95 text-background text-center tracking-widest h-6 w-32 max-w-full flex items-center justify-center">
                                [REDACTED]
                            </div>
                            <div className="bg-redaction/95 text-background text-center tracking-widest h-4 w-48 max-w-full flex items-center justify-center mt-1">
                                [ACCESS DENIED]
                            </div>
                        </div>
                    </div>
                ) : (
                    <a
                        key={i}
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 min-h-11 border hover:border-foreground focus-visible:border-foreground transition-colors duration-300"
                    >
                        <c.icon
                            size={64}
                            aria-hidden="true"
                            className="shrink-0 size-12 @md:size-16"
                        />
                        <div className="flex-col flex min-w-0 break-words">
                            <Unredacted className="text-xl">
                                {c.name}
                            </Unredacted>
                            <Unredacted>{c.desc}</Unredacted>
                        </div>
                    </a>
                ),
            )}
        </section>
    );
}
