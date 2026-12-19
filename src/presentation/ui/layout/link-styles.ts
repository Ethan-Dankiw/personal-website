/** Represents an underline that rises into place when a link is hovered or focused */
export const ANIMATED_UNDERLINE = [
    "underline decoration-2 decoration-transparent underline-offset-12",
    "transition-all duration-100 motion-reduce:transition-none",
    "hover:underline-offset-4 hover:decoration-current",
    "focus-visible:underline-offset-4 focus-visible:decoration-current",
].join(" ")

/** Keeps the underline in place on the link to the page being shown */
export const ACTIVE_UNDERLINE = "data-[status=active]:underline-offset-4 data-[status=active]:decoration-current"
