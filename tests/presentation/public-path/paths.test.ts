import {afterEach, describe, expect, it, vi} from "vitest"
import {publicPath, routerBasepath} from "@/presentation/public-path"

// Leave the environment as it was found
afterEach(() => void vi.unstubAllEnvs())

describe("public path paths", () => {
    /** Test that a file is served from the root when the site is at the root */
    it("test_public_path_paths_with_root_base_and_expect_path_unchanged", () => {
        vi.stubEnv("BASE_URL", "/")

        expect(publicPath("/resume.pdf")).toBe("/resume.pdf")
    })

    /** Test that a file is served below the base path when the site is not at the root */
    it("test_public_path_paths_with_base_path_and_expect_path_below_it", () => {
        vi.stubEnv("BASE_URL", "/personal-website/")

        expect(publicPath("/projects/mocha-1.png")).toBe("/personal-website/projects/mocha-1.png")
    })

    /** Test that the slash on the path is not doubled */
    it("test_public_path_paths_with_no_leading_slash_and_expect_single_slash", () => {
        vi.stubEnv("BASE_URL", "/personal-website/")

        expect(publicPath("favicon.ico")).toBe("/personal-website/favicon.ico")
    })

    /** Test that the router is given no base path at the root */
    it("test_router_basepath_paths_with_root_base_and_expect_empty", () => {
        vi.stubEnv("BASE_URL", "/")

        expect(routerBasepath()).toBe("")
    })

    /** Test that the router is given the base path without its trailing slash */
    it("test_router_basepath_paths_with_base_path_and_expect_no_trailing_slash", () => {
        vi.stubEnv("BASE_URL", "/personal-website/")

        expect(routerBasepath()).toBe("/personal-website")
    })
})
