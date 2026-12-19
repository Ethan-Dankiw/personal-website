/**
 * Write the script that colours the page before the application has loaded
 *
 * It repeats the rule of ThemePreference.resolve, because it runs before any module can be imported
 *
 * @param storageKey The key the preference is stored under
 */
export function getThemeScript(storageKey: string): string {
    return `(function(){var p=null;try{p=localStorage.getItem(${JSON.stringify(storageKey)})}catch(e){}var d=p==="dark"||(p!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var e=document.documentElement;e.classList.toggle("dark",d);e.setAttribute("data-theme-preference",p==="light"||p==="dark"?p:"system")})();`;
}
