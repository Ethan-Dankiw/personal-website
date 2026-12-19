import {createFileRoute} from '@tanstack/react-router'
import ProjectCard from "@/presentation/ui/projects/project-card";
import {Project} from "@/domain/projects/project";
import ProjectGrid from "@/presentation/ui/projects/project-grid";

export const Route = createFileRoute('/projects')({
    component: RouteComponent,
})

const newProject = (image?: Project["image"]): Project => {
    //
    return {
        identifier: crypto.randomUUID(),
        name: "Rust Minecraft",
        description: "Minecraft developed in Rust",
        link: "https://github.com/Ethan-Dankiw/RustMinecraft",
        tags: ["rust", "vulkan"],
        ...(image !== undefined && {image})
    } satisfies Project
}

function RouteComponent() {
    //
    const elements = Array.apply(null, Array(5)).map((_, idx) => idx);

    //
    const placeholders = [1, 2, 3].map(number => `/placeholders/placeholder-${number}.svg`);

    // Cover each image case: a carousel, a single image and no image
    const projects = elements.map((_, idx) => newProject([placeholders, placeholders[0]][idx]));

    return (
        <ProjectGrid projects={projects} />
    )
}
