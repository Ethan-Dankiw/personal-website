import {ReactNode} from "react";
import ResumeIntroduction from "@/presentation/ui/resume/resume-introduction";
import ResumeContent from "@/presentation/ui/resume/resume-content";

/** Draw the résumé page */
export default function ResumePage(): ReactNode {
    return (
        <section className={"grid items-start gap-10 lg:grid-cols-[18rem_1fr]"}>
            <ResumeIntroduction/>
            <ResumeContent/>
        </section>
    )
}
