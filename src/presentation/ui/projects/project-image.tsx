import {ReactNode, useEffect, useState} from "react";
import Autoplay from "embla-carousel-autoplay";
import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem
} from "@/presentation/shadcn/components/ui/carousel";
import {Skeleton} from "@/presentation/shadcn/components/ui/skeleton";
import {Project} from "@/domain/projects/project";
import {cn} from "@/presentation/shadcn/lib/utils";

type Props = {
    image: Project["image"]
}

export default function ProjectImage(props: Readonly<Props>): ReactNode {
    // No image, or an empty list of images
    if (!props.image?.length) {
        // return <Skeleton className={"size-full rounded-lg border"}/>
        return <div className={"size-full bg-muted/50 border border-muted rounded-lg"}></div>
    }

    // Single image
    if (typeof props.image === "string") {
        return <img src={props.image} alt={""} className={"size-full object-cover rounded-lg border"}/>
    }

    // Multiple images
    return <ImageCarousel sources={props.image}/>
}

function ImageCarousel(props: Readonly<{ sources: readonly string[] }>): ReactNode {
    // Each carousel needs its own plugin instance, kept across renders
    const [autoplay] = useState(() => Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true
    }))

    return (
        <Carousel opts={{loop: true}} plugins={[autoplay]} className={"group"}>
            <CarouselContent>
                {props.sources.map(source => (
                    <CarouselItem key={source}>
                        <img src={source} alt={""} className={"aspect-video w-full object-cover rounded-lg border"}/>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    )
}
