import type {Contact} from "@/domain/contact/contact";
import type {Project} from "@/domain/projects/project";
import {ProjectTag} from "@/domain/projects/project-tag";
import {SITE_URL} from "@/presentation/tanstack/router/page-head";

/** Represents the vocabulary the descriptions are written in */
const CONTEXT = "https://schema.org"

/** Build a full address, when the address of the site is known */
function address(path: string): string | undefined {
    return SITE_URL && `${SITE_URL}${path}`
}

/** Describe me, so search engines can tie the site to my profiles */
function person(contacts: readonly Contact[]) {
    return {
        "@type": "Person",
        name: "Ethan Dankiw",
        jobTitle: "Software Developer",
        url: address("/"),
        image: address("/preview.png"),
        knowsAbout: ["Rust", "TypeScript", "Java", "Linux"],
        sameAs: contacts.filter(contact => contact.kind !== "email").map(contact => contact.link),
    }
}

/** Describe the home page as a profile of me */
export function profileData(contacts: readonly Contact[]) {
    return {"@context": CONTEXT, "@type": "ProfilePage", url: address("/"), mainEntity: person(contacts)}
}

/** Describe the contact page */
export function contactData(contacts: readonly Contact[]) {
    return {"@context": CONTEXT, "@type": "ContactPage", url: address("/contact"), mainEntity: person(contacts)}
}

/** Describe one project as source code */
function sourceCode(project: Project) {
    return {
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.description,
        codeRepository: project.link,
        keywords: project.tags.map(ProjectTag.format).join(", "),
        author: {"@type": "Person", name: "Ethan Dankiw"},
    }
}

/** Describe the page of one project */
export function projectData(project: Project) {
    return {"@context": CONTEXT, url: address(`/projects/${project.identifier}`), ...sourceCode(project)}
}

/** Describe the projects as a list of source code */
export function projectListData(projects: readonly Project[]) {
    return {
        "@context": CONTEXT,
        "@type": "CollectionPage",
        url: address("/projects"),
        mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: sourceCode(project),
            })),
        },
    }
}
