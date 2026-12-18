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
                entry: "presentation/react/router.tsx",
                routesDirectory: "presentation/react/routes",
                generatedRouteTree: "presentation/react/route-tree.gen.ts"
            }
        }),
        viteReact(),
        tailwindcss()
    ],
})