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
    readonly label: string;
    /** How the link opens, where an email link hands over to the mail program instead */
    readonly anchor: ComponentProps<"a">;
}

/** Represents the attributes of a link that opens in a new tab */
const NEW_TAB = {target: "_blank", rel: "noopener noreferrer"} as const

/** Every kind must be listed, so a new one fails the type check until it is drawn */
const APPEARANCES: Record<ContactKind, Appearance> = {
    email: {icon: <Mail/>, variant: "default", action: "Send an email", label: "email address", anchor: {}},
    linkedin: {icon: <LinkedinIcon/>, variant: "secondary", action: "View profile", label: "username", anchor: NEW_TAB},
    github: {icon: <GithubIcon/>, variant: "tertiary", action: "Browse repositories", label: "username", anchor: NEW_TAB},
}

type Props = {
    contact: Contact
}

export default function ContactCard(props: Readonly<Props>): ReactNode {
    const appearance = APPEARANCES[props.contact.kind]

    return (
        // A row where there is room, with the actions beside the description
        <Card className={"w-full shadow-md sm:flex-row sm:items-center"}>
            <CardHeader className={"flex min-w-0 flex-1 flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left"}>
                <span aria-hidden={true} className={"shrink-0 rounded-full bg-muted p-3 [&_svg]:size-6"}>
                    {appearance.icon}
                </span>
                <div className={"max-w-full w-full min-w-0 space-y-1"}>
                    <CardTitle>
                        <h2>{props.contact.name}</h2>
                    </CardTitle>
                    <CardDescription>{props.contact.purpose}</CardDescription>
                    <p className={"break-all font-medium"}>{props.contact.handle}</p>
                </div>
            </CardHeader>

            <CardContent className={"flex flex-col items-center gap-2 sm:w-60 sm:shrink-0"}>
                <a
                    href={props.contact.link}
                    {...appearance.anchor}
                    className={cn(buttonVariants({variant: appearance.variant, size: "lg"}), "w-full")}
                >
                    {appearance.action}
                </a>
                <CopyButton text={props.contact.handle} label={appearance.label} context={props.contact.name}/>
            </CardContent>
        </Card>
    )
}
