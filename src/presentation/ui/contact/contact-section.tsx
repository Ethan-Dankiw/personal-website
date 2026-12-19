import {ReactNode} from "react";
import {Mail} from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/presentation/shadcn/components/ui/card";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import CopyButton from "@/presentation/ui/contact/copy-button";
import GithubIcon from "@/presentation/ui/icons/github-icon";
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";

/** Represents the address email is sent to */
const EMAIL = "ethan.dankiw@protonmail.com"

/** Represents the ways to get in touch, in the order they are shown */
const CHANNELS = [
    {
        name: "Email",
        handle: EMAIL,
        purpose: "Best for opportunities and longer conversations.",
        action: "Send an email",
        href: `mailto:${EMAIL}`,
        icon: <Mail/>,
        variant: "default",
        copyLabel: "Copy email address",
    },
    {
        name: "LinkedIn",
        handle: "ethan-dankiw",
        purpose: "Best for connecting and seeing my background.",
        action: "View profile",
        href: "https://linkedin.com/in/ethan-dankiw",
        icon: <LinkedinIcon/>,
        variant: "secondary",
        copyLabel: "Copy username",
    },
    {
        name: "GitHub",
        handle: "ethan-dankiw",
        purpose: "Best for seeing my code and asking about a project.",
        action: "Browse repositories",
        href: "https://github.com/ethan-dankiw",
        icon: <GithubIcon/>,
        variant: "tertiary",
        copyLabel: "Copy username",
    },
] as const

/**
 * Draw the ways to get in touch
 */
export default function ContactSection(): ReactNode {
    return (
        <section className={"flex flex-col items-center gap-8 text-center"}>
            <h1 className={"text-4xl font-bold sm:text-6xl"}>Get in touch</h1>

            {/* Accent Rule */}
            <span aria-hidden={true} className={"h-1 w-16 rounded-full bg-tertiary-highlight"}/>

            <p className={"max-w-2xl text-muted-foreground"}>
                Have a question about one of my projects, or an opportunity you want to talk about? Pick whichever
                suits you.
            </p>

            <ul className={"grid w-full grid-cols-1 gap-8 md:grid-cols-3"}>
                {CHANNELS.map(channel => (
                    <li key={channel.name} className={"flex"}>
                        <Card className={"w-full shadow-md"}>
                            <CardHeader className={"justify-items-center gap-2"}>
                                <span aria-hidden={true} className={"rounded-full bg-muted p-3 [&_svg]:size-6"}>
                                    {channel.icon}
                                </span>
                                <CardTitle>
                                    <h2>{channel.name}</h2>
                                </CardTitle>
                                <CardDescription>{channel.purpose}</CardDescription>
                            </CardHeader>

                            {/* Pushed to the bottom, so the actions line up across the cards */}
                            <CardContent className={"mt-auto flex flex-col items-center gap-3"}>
                                <p className={"break-all font-medium"}>{channel.handle}</p>
                                <a
                                    href={channel.href}
                                    // An email link opens the mail program, so it needs no new tab
                                    {...(!channel.href.startsWith("mailto:") && {target: "_blank", rel: "noopener noreferrer"})}
                                    className={cn(buttonVariants({variant: channel.variant, size: "lg"}), "w-full")}
                                >
                                    {channel.action}
                                </a>
                                <CopyButton text={channel.handle} label={channel.copyLabel}/>
                            </CardContent>
                        </Card>
                    </li>
                ))}
            </ul>
        </section>
    )
}
