import {defineConfig} from "vitest/config"

/** Kept apart from the build configuration, whose plugins the tests do not need */
export default defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        include: ["tests/**/*.test.ts"],
        coverage: {
            include: [
                "src/domain/**/*.ts",
                "src/application/**/*.ts",
                "src/infrastructure/**/*.ts",
                "src/presentation/**/*.ts",
            ],
            exclude: ["**/*.gen.ts"],
        },
    },
})
