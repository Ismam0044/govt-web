import { createCn } from "cn/config"

// The design-system type roles (globals.css @theme) are font sizes. Without this the merger
// reads "text-lead" as a text COLOUR and drops the real colour class next to it
// (found in visual QA: the large primary button lost its white label).
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "stat", "h2", "h3", "lead", "body", "small", "label"] }],
    },
  },
})
