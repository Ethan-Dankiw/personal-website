# Personal Website

My portfolio: who I am, the projects I have worked on, my résumé and how to get in touch.

It is a static site. Every page is pre-rendered at build time, so there is no server or database to run.

## Built with

- TypeScript and React
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS, with shadcn components on Base UI
- Vitest

## Running it

You need Node 22 and pnpm.

```sh
pnpm install
pnpm dev
```

The site is then served at <http://localhost:3000>.

| Command              | What it does                             |
|----------------------|------------------------------------------|
| `pnpm dev`           | Start the development server             |
| `pnpm build`         | Build the static site into `dist/client` |
| `pnpm typecheck`     | Check the types                          |
| `pnpm test`          | Run the tests once                       |
| `pnpm test:watch`    | Run the tests again as files change      |
| `pnpm test:coverage` | Run the tests and report coverage        |

To open the site on a phone on the same network, run `pnpm dev --host` and use the network address it prints.

## Layout

The code is split into layers, and dependencies point inwards.

```
src/
  domain/           Types and rules, with no knowledge of React or the browser
  application/      The interfaces the site needs from the outside world
  infrastructure/   Browser storage, and the content of the site
  presentation/     Routes, components and styles
tests/              Mirrors src/
public/             Files served as they are, such as images and the resumé
```

## Changing the content

| To change        | Edit                                                            |
|------------------|-----------------------------------------------------------------|
| Projects         | `src/infrastructure/static/projects.ts`                         |
| Contact details  | `src/infrastructure/static/contacts.ts`                         |
| Resumé           | Replace `public/resume.pdf`                                     |
| Project pictures | Add them to `public/projects/`, then list them in `projects.ts` |

Each project has its own page at `/projects/<identifier>`. Give a project a `writeUp` to add to it, where every part is optional and holds a list of paragraphs:

```ts
writeUp: {
    problem: ["What it is for."];
    design: ["How it is put together.", "A second paragraph."];
    lessons: ["What I learned."];
}
```

Tags are listed once in `src/infrastructure/static/project-tags.ts`, each with a category: language, technology, platform or context. Subjects such as algorithms belong in the write-up.

A project without a `link` is shown without one, which is how private repositories are listed.

## Deploying

Any static host will do.

| Setting          | Value         |
|------------------|---------------|
| Build command    | `pnpm build`  |
| Output directory | `dist/client` |

Set `VITE_SITE_URL` to the address of the site, without a trailing slash. It is used for canonical links, link previews, the sitemap and `robots.txt`. Leave it empty while developing; `.env.example` shows the format.

The build also writes a `404.html` for addresses that do not exist, and copies `public/_headers`, which Cloudflare Pages and Netlify read for caching and security headers.
