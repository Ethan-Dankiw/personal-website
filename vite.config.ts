import {defineConfig} from 'vite'
import {tanstackStart} from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react-swc'
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    server: {
        port: 3000,
    },
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        tanstackStart({
            router: {
                entry: "presentation/tanstack/router/router.tsx",
                routesDirectory: "presentation/tanstack/router/routes",
                generatedRouteTree: "presentation/tanstack/router/route-tree.gen.ts"
            }
        }),
        viteReact(),
        tailwindcss()
    ],
})