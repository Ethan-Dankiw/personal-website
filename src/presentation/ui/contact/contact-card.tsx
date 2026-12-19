import {ComponentProps, ReactNode} from "react";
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
import type {Contact, ContactKind} from "@/domain/contact/contact";

/** Represents how each kind of contact is drawn */
type Appearance = {
    readonly icon: ReactNode;
    readonly variant: NonNullable<Parameters<typeof buttonVariants>[0]>["variant"];
    readonly action: string;
    readonly copyLabel: string;
    /** How the link opens, where an email link hands over to the mail program instead */
    readonly anchor: ComponentProps<"a">;
}

/** Represents the attributes of a link that opens in a new tab */
const NEW_TAB = {target: "_blank", rel: "noopener noreferrer"} as const

/** Every kind must be listed, so a new one fails the type check until it is drawn */
const APPEARANCES: Record<ContactKind, Appearance> = {
    email: {icon: <Mail/>, variant: "default", action: "Send an email", copyLabel: "Copy email address", anchor: {}},
    linkedin: {icon: <LinkedinIcon/>, variant: "secondary", action: "View profile", copyLabel: "Copy username", anchor: NEW_TAB},
    github: {icon: <GithubIcon/>, variant: "tertiary", action: "Browse repositories", copyLabel: "Copy username", anchor: NEW_TAB},
}

type Props = {
    contact: Contact
}

export default function ContactCard(props: Readonly<Props>): ReactNode {
    const appearance = APPEARANCES[props.contact.kind]

    return (
        <Card className={"w-full shadow-md"}>
            <CardHeader className={"justify-items-center gap-2"}>
                <span aria-hidden={true} className={"rounded-full bg-muted p-3 [&_svg]:size-6"}>
                    {appearance.icon}
                </span>
                <CardTitle>
                    <h2>{props.contact.name}</h2>
                </CardTitle>
                <CardDescription>{props.contact.purpose}</CardDescription>
            </CardHeader>

            {/* Pushed to the bottom, so the actions line up across the cards */}
            <CardContent className={"mt-auto flex flex-col items-center gap-3"}>
                <p className={"break-all font-medium"}>{props.contact.handle}</p>
                <a
                    href={props.contact.link}
                    {...appearance.anchor}
                    className={cn(buttonVariants({variant: appearance.variant, size: "lg"}), "w-full")}
                >
                    {appearance.action}
                </a>
                <CopyButton text={props.contact.handle} label={appearance.copyLabel}/>
            </CardContent>
        </Card>
    )
}
