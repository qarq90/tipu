import { Redacted } from "../ui/redacted";
import { Seperator } from "../ui/seperator";
import { Unredacted } from "../ui/unredacted";

export function ArchivesHeader() {
    return (
        <>
            <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-x-4 gap-y-1 my-4 break-words">
                <Unredacted>CLASSIFIED ARCHIVES DIVISION</Unredacted>
                <div className="@2xl:text-right">
                    <Unredacted>CLASSIFICATION: TOP SECRET</Unredacted>
                </div>

                <div>
                    <Redacted characters={16} />
                </div>
                <div className="@2xl:text-right">
                    <Redacted characters={30} />
                </div>

                <Unredacted>SECURITY CLEARANCE REQUIRED</Unredacted>
                <div className="@2xl:text-right">
                    <Unredacted>ACCESS LEVEL: RESTRICTED</Unredacted>
                </div>

                <div>
                    <Redacted characters={24} />
                </div>
                <div className="@2xl:text-right">
                    <Unredacted>{`Date: ${new Date().toLocaleDateString("en-GB")}`}</Unredacted>
                </div>
            </div>

            <Seperator />

            <div className="flex justify-center items-center flex-col gap-2">
                <Unredacted>
                    CREATIVE ARCHIVES DIVISION - CREATIVE INTERFACE AGENCY
                </Unredacted>

                <Unredacted>
                    THIS DOCUMENT CONTAINS SENSITIVE INFORMATION UNAUTHORIZED
                </Unredacted>
                <Unredacted>DISCLOSURE IS PROHIBITED</Unredacted>
            </div>

            <Seperator />

            <div className="flex flex-col gap-4 mb-4">
                <Unredacted className="text-2xl tracking-widest">
                    MISSION BRIEFING:
                </Unredacted>
                <Unredacted>
                    The following documents contain classified information
                    regarding development operations conducted by Agent
                    "qarq90". Each operation represents a success mission in the
                    field of web development.
                </Unredacted>
                <Unredacted>
                    Clearance levels vary by operation sensitivity.
                </Unredacted>
            </div>
        </>
    );
}
