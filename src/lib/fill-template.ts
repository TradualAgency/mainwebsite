/** Vult {naam}-plekken in een sjabloon, bijv. fillTemplate("Step {n}", { n: "01" }) → "Step 01". */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
