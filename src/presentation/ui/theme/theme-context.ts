import React from "react"
import {Theme} from "@/domain/theme/theme";
import {ThemePreference} from "@/domain/theme/theme-preference";

/** Represents the theme values shared with the components below the provider */
export type ThemeContext = {
    /** The colours currently shown on screen */
    readonly theme: Theme;
    /** The theme the visitor has chosen */
    readonly preference: ThemePreference;
    /** Change the chosen theme and keep it for the next visit */
    readonly setPreference: (preference: ThemePreference) => void;
}

/** Represents the context carrying the theme, which is null outside a provider */
export const ThemeContext = React.createContext<ThemeContext | null>(null);

/** Read the theme from the nearest provider */
export const useThemeContext = (): ThemeContext => {
    // Use the context to get the context value
    const value: ThemeContext | null = React.useContext(ThemeContext);

    // If the context value does not exist
    if (value === null) {
        throw new ReferenceError("useThemeContext must be used within a child component of the context provider");
    }

    // Return the context value for deconstruction
    return value;
}
