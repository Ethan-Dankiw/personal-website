import React from "react"
import {THEME_COLOURS} from "@/presentation/ui/theme/theme-colour";
import {ThemeContext} from "@/presentation/ui/theme/theme-context";
import {Theme} from "@/domain/theme/theme";
import {ThemePreference} from "@/domain/theme/theme-preference";
import type {ThemePreferenceStore} from "@/application/theme/theme-preference-store";
import {ThemePreferenceStoreError} from "@/application/theme/theme-preference-store-error";

/** Represents the query that matches when the device asks for dark colours */
const DARK_DEVICE_QUERY = "(prefers-color-scheme: dark)";

/** Represents the properties of the theme provider */
type ThemeProviderProps = {
    /** The components that can read the theme */
    readonly children: React.ReactNode;
    /** The place the preference is kept, which must be the same object on every render */
    readonly store: ThemePreferenceStore;
}

/**
 * Share the theme with the components below and keep the page in that theme
 *
 * @param props
 */
export function ThemeProvider(props: Readonly<ThemeProviderProps>): React.ReactNode {
    const {store} = props;

    // The server knows neither value, so both start unread
    const [preference, setPreferenceState] = React.useState<ThemePreference>("system");
    const [systemTheme, setSystemTheme] = React.useState<Theme | undefined>(undefined);

    // Show light until the device has been asked
    const theme = ThemePreference.resolve(preference, systemTheme ?? "light");

    // Read the preference saved by an earlier visit
    React.useEffect(() => {
        const saved = store.read();

        // When the storage could not give a preference, keep following the device
        if (!saved.ok) {
            console.warn(ThemePreferenceStoreError.format(saved.error));
            return;
        }

        // When a preference has been saved
        if (saved.value !== undefined) {
            setPreferenceState(saved.value);
        }
    }, [store]);

    // Follow the theme of the device
    React.useEffect(() => {
        const query = window.matchMedia(DARK_DEVICE_QUERY);
        const update = () => setSystemTheme(query.matches ? "dark" : "light");

        // Read the current theme, then listen for changes
        update();
        query.addEventListener("change", update);

        // Stop listening when the provider is removed
        return () => query.removeEventListener("change", update);
    }, []);

    // Colour the page with the theme
    React.useEffect(() => {
        // Leave the page alone until the device has been asked
        if (systemTheme === undefined) {
            return;
        }

        const root = document.documentElement;
        const dark = theme === "dark";
        const colour = () => {
            root.classList.toggle("dark", dark);

            // Recolour the browser's own bars to match
            document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOURS[theme]);
        };

        root.setAttribute("data-theme-preference", preference);

        // Crossfade only a visible change, in a browser that can, for a visitor who accepts motion
        const fade = root.classList.contains("dark") !== dark
            && "startViewTransition" in document
            && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (fade) {
            document.startViewTransition(colour);
        } else {
            colour();
        }
    }, [theme, systemTheme, preference]);

    // Change the preference and keep it for the next visit
    const setPreference = React.useCallback((next: ThemePreference) => {
        setPreferenceState(next);

        const saved = store.save(next);

        // When the choice will not survive a reload
        if (!saved.ok) {
            console.warn(ThemePreferenceStoreError.format(saved.error));
        }
    }, [store]);

    // Rebuild the context value only when something in it changes
    const value = React.useMemo<ThemeContext>(
        () => ({theme, preference, setPreference}),
        [theme, preference, setPreference],
    );

    // Return the provider component
    return (
        <ThemeContext.Provider value={value}>
            {props.children}
        </ThemeContext.Provider>
    )
}
