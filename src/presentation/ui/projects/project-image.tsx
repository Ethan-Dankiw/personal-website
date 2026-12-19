import {ReactNode, useState} from "react";
import Autoplay from "embla-carousel-autoplay";
import {
    Carousel,
    CarouselContent,
    CarouselItem
} from "@/presentation/shadcn/components/ui/carousel";
import {Project} from "@/domain/projects/project";
import {
    Dialog,
    DialogContent, DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/presentation/shadcn/components/ui/dialog";

type Props = {
    image: Project["image"]
    /** The project name, used to describe its images */
    name: string
}

export default function ProjectImage(props: Readonly<Props>): ReactNode {
    // No image, or an empty list of images
    if (!props.image?.length) {
        // return <Skeleton className={"size-full rounded-lg border"}/>
        return <div className={"size-full bg-muted/50 border border-muted rounded-lg"}></div>
    }

    // Single image
    if (typeof props.image === "string") {
        return <ZoomableImage source={props.image} label={`${props.name} image`}/>
    }

    // Multiple images
    return <ImageCarousel sources={props.image} name={props.name}/>
}

function ImageCarousel(props: Readonly<{ sources: readonly string[], name: string }>): ReactNode {
    // Each carousel needs its own plugin instance, kept across renders
    const [autoplay] = useState(() => Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true
    }))

    return (
        <Carousel opts={{loop: true}} plugins={[autoplay]} className={"group"}>
            <CarouselContent>
                {props.sources.map((source, index) => (
                    <CarouselItem key={source}>
                        <div className={"aspect-video w-full"}>
                            <ZoomableImage source={source} label={`${props.name} image ${index + 1}`}/>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    )
}

/** Draw the whole image within its frame, and show it larger when clicked */
function ZoomableImage(props: Readonly<{ source: string, label: string }>): ReactNode {
    return (
        <Dialog>
            <DialogTrigger
                aria-label={`Enlarge ${props.label}`}
                className={"block size-full cursor-zoom-in overflow-hidden rounded-lg border border-muted bg-muted/50 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"}
            >
                <img src={props.source} alt={""} className={"size-full object-contain"}/>
            </DialogTrigger>
            {/* As wide as the image, up to the limits of the screen. The top padding clears the close button */}
            <DialogContent className={"w-max sm:max-w-[min(64rem,calc(100%-2rem))]"}>
                <DialogHeader>
                    <DialogTitle className={""}>{props.label}</DialogTitle>
                </DialogHeader>
                <div className={"border border-muted bg-card shadow-md"}>
                    <img src={props.source} alt={props.label} className={"mx-auto max-h-[80vh] max-w-full object-contain"}/>
                </div>
            </DialogContent>
        </Dialog>
    )
}
