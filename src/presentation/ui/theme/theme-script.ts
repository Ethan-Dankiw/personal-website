import {THEME_COLOURS} from "@/presentation/ui/theme/theme-colour";

/**
 * Write the script that colours the page before the application has loaded
 *
 * It also creates the `theme-colour` element, which React must not own, as its value changes here
 *
 * It repeats the rule of ThemePreference.resolve, because it runs before any module can be imported
 *
 * @param storageKey The key the preference is stored under
 */
export function getThemeScript(storageKey: string): string {
    return `(function(){var p=null;try{p=localStorage.getItem(${JSON.stringify(storageKey)})}catch(e){}var d=p==="dark"||(p!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var e=document.documentElement;e.classList.toggle("dark",d);e.setAttribute("data-theme-preference",p==="light"||p==="dark"?p:"system");var m=document.createElement("meta");m.name="theme-color";m.content=d?${JSON.stringify(THEME_COLOURS.dark)}:${JSON.stringify(THEME_COLOURS.light)};document.head.appendChild(m)})();`;
}
