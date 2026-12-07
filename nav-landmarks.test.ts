import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { languages } from "./src/i18n/languages";

// A screen reader's landmark list names each <nav> by its aria-label, so two navs on one page with the same
// label read as the same landmark twice (axe's landmark-unique). Each template's navs need their own label in
// every language.
const templates = ["index.html", "404.html"];

function lookup(locale: Record<string, unknown>, key: string): unknown {
  return key.split(".").reduce<unknown>((value, part) => (value as any)?.[part], locale);
}

describe.each(templates)("%s", (template) => {
  const html = readFileSync(new URL(template, import.meta.url), "utf8");
  const keys = [...html.matchAll(/<nav\b[^>]*\baria-label="\{\{([^}]+)\}\}"/g)].map(
    (match) => match[1],
  );

  it("labels every nav from a locale key", () => {
    expect(html.match(/<nav\b/g)?.length ?? 0).toBe(keys.length);
  });

  it.each(languages.map(({ code }) => code))("gives each nav its own label in %s", (code) => {
    const locale = JSON.parse(
      readFileSync(new URL(`src/i18n/${code}.json`, import.meta.url), "utf8"),
    );
    const labels = keys.map((key) => lookup(locale, key));
    for (const label of labels) expect(label, code).toEqual(expect.stringMatching(/\S/));
    expect(new Set(labels).size, labels.join(" / ")).toBe(labels.length);
  });
});
