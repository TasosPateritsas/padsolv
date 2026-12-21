/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-standard"],
  rules: {
    // Tailwind v4 at-rules used in globals.css.
    "at-rule-no-unknown": [true, { ignoreAtRules: ["theme", "source", "utility", "variant", "custom-variant", "plugin", "apply"] }],
    // Tailwind only processes `@import "x"`; `@import url("x")` silently drops its reset.
    "import-notation": "string",
    // Keep `(min-width: 640px)` media queries: range syntax needs newer browsers.
    "media-feature-range-notation": null,
    // Keep -webkit-* prefixes that older Safari still needs (backdrop-filter, line-clamp).
    "property-no-vendor-prefix": null,
    // Reordering rules to satisfy this can change the cascade, so it only warns.
    "no-descending-specificity": [true, { severity: "warning" }],
    // Colours come from the --g-* tokens (src/config/site.ts -> colors, see DESIGN.md), never from hex values.
    "color-no-hex": true,
  },
  overrides: [
    {
      // waitlist.css keeps the error colours. (The terminal mockup in team.css is fenced off with stylelint-disable comments.)
      files: ["src/app/waitlist.css"],
      rules: { "color-no-hex": null },
    },
  ],
};
