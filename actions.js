export function registerActions(actions) {
  actions.register({
    name: "save_checklist",
    description: "Save the submission checklist for a contest in this browser (local storage). Writes only on this device.",
    inputSchema: { type: "object", properties: {
      contest: { type: "string", title: "Contest name" },
      items: { type: "string", title: "Checklist items, one per line" },
    }, required: ["contest", "items"] },
    effect: "write", availability: "bridge",
    async execute(values) {
      const key = "contest_checklist:" + values.contest;
      localStorage.setItem(key, values.items);
      return { saved: true, key, lines: values.items.split("\n").length };
    },
  });
}
