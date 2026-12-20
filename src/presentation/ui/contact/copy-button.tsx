import {ReactNode, useEffect, useState} from "react";
import {Check, Copy, X} from "lucide-react";
import {Button} from "@/presentation/shadcn/components/ui/button";

type Props = {
    /** The text placed on the clipboard */
    text: string
    /** What the button says before it is clicked */
    label: string
    /** Added for screen readers, where several buttons would otherwise sound alike */
    context?: string
}

export default function CopyButton(props: Readonly<Props>): ReactNode {
    const [outcome, setOutcome] = useState<"idle" | "copied" | "failed">("idle")

    // Return to the resting label after a moment
    useEffect(() => {
        if (outcome === "idle") return

        const timer = setTimeout(() => setOutcome("idle"), 2000)
        return () => clearTimeout(timer)
    }, [outcome])

    async function copy() {
        try {
            // The browser may refuse, or offer no clipboard on an insecure page
            await navigator.clipboard.writeText(props.text)
            setOutcome("copied")
        } catch {
            setOutcome("failed")
        }
    }

    const {icon, label} = {
        idle: {icon: <Copy/>, label: `Copy ${props.label}`},
        copied: {icon: <Check/>, label: "Copied"},
        failed: {icon: <X/>, label: "Could not copy"},
    }[outcome]

    return (
        <>
            <Button variant={"ghost"} onClick={() => void copy()}>
                {icon}
                <span>{label}</span>
                {outcome === "idle" && props.context && <span className={"sr-only"}> for {props.context}</span>}
            </Button>
            {/* Announces the outcome, which a change of button text does not do reliably */}
            <span role={"status"} className={"sr-only"}>{outcome === "idle" ? "" : label}</span>
        </>
    )
}
