/** Plain class join for client components on every page: no tailwind-merge in the browser
 *  (about 160 KB of script before compression). Callers keep their classes free of conflicts. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ")
