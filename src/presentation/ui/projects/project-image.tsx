import {ReactNode, useEffect, useState} from "react";
import Autoplay from "embla-carousel-autoplay";
import {Pause, Play} from "lucide-react";
import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem
} from "@/presentation/shadcn/components/ui/carousel";
import {Project} from "@/domain/projects/project";
import type {ProjectScreenshot} from "@/domain/projects/project-screenshot";
import {cn} from "@/presentation/shadcn/lib/utils";
import {publicPath} from "@/presentation/public-path";
import {
    Dialog,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/presentation/shadcn/components/ui/dialog";

type Props = {
    image: Project["image"]
    /** The project name, which tells one carousel from another */
    name: string
}

export default function ProjectImage(props: Readonly<Props>): ReactNode {
    // A project may have one screenshot, a list of them or none
    const screenshots = [props.image ?? []].flat()
    const [first] = screenshots

    // No image, or an empty list of images
    if (!first) {
        // return <Skeleton className={"size-full rounded-lg border"}/>
        return <div className={"size-full bg-muted/50 border-2 border-muted rounded-lg"}></div>
    }

    // One or more images
    return <ImageCarousel screenshots={screenshots} name={props.name}/>
}

function ImageCarousel(props: Readonly<{ screenshots: readonly ProjectScreenshot[], name: string }>): ReactNode {
    // Each carousel needs its own plugin instance, kept across renders
    const [autoplay] = useState(() => Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        // Watch the whole carousel, so hovering the circles also pauses it
        rootNode: viewport => viewport.parentElement
    }))

    const [api, setApi] = useState<CarouselApi>()
    const [selected, setSelected] = useState(0)
    const [paused, setPaused] = useState(false)

    // A single image has nothing to play or move between
    const slideshow = props.screenshots.length > 1

    // Start paused for visitors who ask for less movement
    useEffect(() => setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches), [])

    // Keep the pill in step with the visible slide
    useEffect(() => {
        if (!api) return

        const onSelect = () => setSelected(api.selectedScrollSnap())
        onSelect()
        api.on("select", onSelect).on("reInit", onSelect)

        return () => {
            api.off("select", onSelect).off("reInit", onSelect)
        }
    }, [api])

    return (
        <Carousel
            opts={{loop: true}}
            plugins={paused || !slideshow ? [] : [autoplay]}
            setApi={setApi}
            aria-label={`${props.name} screenshots`}
            className={"group rounded-lg"}
        >
            <CarouselContent>
                {props.screenshots.map((screenshot, index) => (
                    // Slides out of view cannot be reached by keyboard or screen reader
                    <CarouselItem key={screenshot.source} inert={index !== selected}>
                        <div className={"aspect-video w-full rounded-lg"}>
                            <ZoomableImage screenshot={screenshot}/>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>

            {/* Sits over the bottom of the image, so every card is spaced the same. Only a mouse needs hover to reveal it */}
            <div
                className={"pointer-events-none absolute inset-x-0 bottom-2 flex justify-center transition-opacity mouse:opacity-0 mouse:group-focus-within:opacity-100 mouse:group-hover:opacity-100"}
            >
                {/* Backed by its own colour, so it shows against any picture */}
                <div className={"pointer-events-auto flex rounded-full bg-card/90 px-1 shadow-md"}>
                    {slideshow && <button
                        type={"button"}
                        aria-label={`${paused ? "Play" : "Pause"} ${props.name} slideshow`}
                        onClick={() => setPaused(!paused)}
                        className={"flex size-6 pointer-coarse:size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground"}
                    >
                        {paused ? <Play aria-hidden={true} strokeWidth={1} className={"size-3.5 fill-current"}/> : <Pause aria-hidden={true} strokeWidth={1} className={"size-3.5 fill-current"}/>}
                    </button>}
                    {/* One image has no other to show, so its pill is only a marker */}
                    {!slideshow && <span aria-hidden={true} className={"flex h-6 w-7 pointer-coarse:h-9 pointer-coarse:w-9 items-center justify-center"}><span className={"block h-2 w-6 rounded-full bg-primary"}/></span>}
                    {slideshow && props.screenshots.map((screenshot, index) => (
                        <button
                            key={screenshot.source}
                            type={"button"}
                            aria-label={`Show ${screenshot.title}`}
                            aria-current={index === selected}
                            onClick={() => api?.scrollTo(index)}
                            // Both widths change at the same rate, so together they never do
                        className={cn(
                            "group/circle flex h-6 pointer-coarse:h-9 cursor-pointer items-center justify-center rounded-full transition-[width] duration-300",
                            index === selected ? "w-7 pointer-coarse:w-9" : "w-6 pointer-coarse:w-8"
                        )}
                        >
                            <span
                                className={cn(
                                    "block h-2 rounded-full transition-all duration-300",
                                    index === selected ? "w-6 bg-primary" : "w-2 bg-foreground/20 group-hover/circle:bg-foreground/40"
                                )}
                            />
                        </button>
                    ))}
                </div>
            </div>
        </Carousel>
    )
}

/** Draw the whole image within its frame, and show it larger when clicked */
export function ZoomableImage(props: Readonly<{ screenshot: ProjectScreenshot }>): ReactNode {
    return (
        <Dialog>
            <DialogTrigger
                aria-label={`Enlarge ${props.screenshot.title}`}
                className={"relative block size-full cursor-zoom-in overflow-hidden rounded-lg bg-muted/50 outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:border-2 after:border-muted focus-visible:after:border-ring focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"}
            >
                <img
                    src={publicPath(props.screenshot.source)}
                    alt={props.screenshot.title}
                    loading={"lazy"}
                    decoding={"async"}
                    className={"size-full object-contain"}
                />
            </DialogTrigger>
            {/* As wide as the image, up to the limits of the screen. The top padding clears the close button */}
            <DialogContent className={"flex max-h-[calc(100dvh-2rem)] w-max flex-col overflow-hidden [@media(max-height:24rem)]:w-full sm:max-w-[min(64rem,calc(100%-2rem))]"}>
                {/* Takes the width the image gives it, so a long description does not widen the popout */}
                <DialogHeader className={"w-0 min-w-full pr-8 pointer-coarse:pr-12"}>
                    <DialogTitle>{props.screenshot.title}</DialogTitle>
                </DialogHeader>
                {/* Gives up height on a short screen, so the popout fits without scrolling */}
                <div className={"flex min-h-16 flex-col items-center rounded-lg bg-card shadow-md"}>
                    <img src={publicPath(props.screenshot.source)} alt={props.screenshot.title} className={"max-h-[80dvh] min-h-0 max-w-full object-contain"}/>
                </div>
                {/* The footer reaches past the padding on both sides, hence the extra 2rem */}
                <DialogFooter className={"w-0 min-w-[calc(100%+2rem)] flex-col!"}>
                    <DialogDescription>{props.screenshot.description}</DialogDescription>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
