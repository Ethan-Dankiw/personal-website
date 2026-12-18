import {ReactNode, useEffect, useState} from "react";
import {ErrorComponentProps, Link, useRouter, useRouterState} from "@tanstack/react-router";
import {Button, buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";

/**
 * Draw the message shown when a page fails
 *
 * @param props
 */
export default function ErrorComponent(props: Readonly<ErrorComponentProps>): ReactNode {
    //
    const router = useRouter();

    //
    const path = useRouterState({select: (state) => state.location.pathname});

    //
    const [time, setTime] = useState("");

    // Read the clock in the browser only, so the server and the browser render the same page
    useEffect(() => setTime(new Date().toLocaleString()), []);

    // Read the details only when the thrown value is an error
    const error = props.error instanceof Error ? props.error : undefined;

    // Describe the failure for the developer
    const details = [
        ["Page", path],
        ["Time", time],
        ["Type", error?.name ?? typeof props.error],
        ["Message", error?.message ?? String(props.error)],
    ];

    return (
        <div className={"mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-4 py-16 text-center"}>
            <h1 className={"text-4xl font-bold sm:text-6xl"}>Something went wrong</h1>

            {/* Accent Rule */}
            <span aria-hidden={true} className={"h-1 w-16 rounded-full bg-tertiary-highlight"}/>

            <p className={"text-muted-foreground"}>
                This page could not be loaded. Try again, or head back to the home page.
            </p>

            {/* Recovery Actions */}
            <div className={"flex flex-wrap justify-center gap-3"}>
                {/* Run the failed page again */}
                <Button
                    onClick={() => void router.invalidate()}
                    variant={"default"}
                    size={"lg"}
                >
                    Try again
                </Button>

                {/* Leave the failed page */}
                <Link to={"/"} className={cn(buttonVariants({variant: "secondary", size: "lg"}))}>
                    Go home
                </Link>
            </div>

            {/* Contact for a failure that keeps happening */}
            <p className={"text-sm text-muted-foreground"}>
                Still broken? Let me know on{" "}
                <a
                    href={"https://linkedin.com/in/ethan-dankiw"}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={"text-primary-link underline underline-offset-4"}
                >
                    LinkedIn
                </a>.
            </p>

            {/* Developer Details, hidden from visitors */}
            {import.meta.env.DEV && (
                <table className={"w-full border border-border text-left text-sm"}>
                    <caption className={"mb-2 text-muted-foreground"}>Developer details</caption>
                    <tbody>
                    {details.map(([label, value]) => (
                        <tr key={label} className={"border-b border-border"}>
                            <th scope={"row"} className={"bg-muted px-4 py-2 align-top font-bold"}>{label}</th>
                            <td className={"px-4 py-2 break-all"}>{value}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}
