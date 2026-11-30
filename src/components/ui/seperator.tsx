import { Unredacted } from "./unredacted";

interface SeperatorProps {
    className?: string;
}

// The rule is a long run of box-drawing characters with no break points, so it
// is clipped to its container instead of widening the page on narrow screens.
export function Seperator({ className }: SeperatorProps) {
    return (
        <div
            role="separator"
            className="block w-full overflow-hidden whitespace-nowrap"
        >
            <span aria-hidden="true">
                <Unredacted className={className}>
                    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                </Unredacted>
            </span>
        </div>
    );
}
