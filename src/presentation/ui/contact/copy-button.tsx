import {ReactNode, useEffect, useState} from "react";
import {Check, Copy, X} from "lucide-react";
import {Button} from "@/presentation/shadcn/components/ui/button";

type Props = {
    /** The text placed on the clipboard */
    text: string
    /** What the button says before it is clicked */
    label: string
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
        <Button variant={"ghost"} onClick={() => void copy()} aria-live={"polite"}>
            {icon}
            <span>{label}</span>
        </Button>
    )
}
