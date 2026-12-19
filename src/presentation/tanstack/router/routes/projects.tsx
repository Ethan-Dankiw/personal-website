import {createFileRoute} from '@tanstack/react-router'
import ProjectCard from "@/presentation/ui/projects/project-card";
import {Project} from "@/domain/projects/project";

export const Route = createFileRoute('/projects')({
    component: RouteComponent,
})

function RouteComponent() {
    //
    const project: Project = {
        name: "Rust Minecraft",
        description: "Minecraft developed in Rust",
        link: "https://github.com/Ethan-Dankiw/RustMinecraft",
    }

    return (
        <ProjectCard project={project} />
    )
}
