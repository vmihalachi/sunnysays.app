import { describe, expect, it } from "vite-plus/test";
import { pokeLines } from "./poke-lines";

// The app's lines for one part of the day carry it in their id (`morning-coffee`, `night-stars`; the app tags
// them in PhraseBank.swift), and it says them only in that part of the day.
const daypart = /^(morning|afternoon|evening|night)-/;

describe("the hero's poke lines", () => {
  // The page's clock reads Tue 10:24 by day and 02:04 at night (main.js), and a poke draws from the same bag
  // either way, so a line tied to a part of the day would be said at the wrong hour.
  it("hold no line tied to a part of the day", () => {
    expect(pokeLines.filter((id) => daypart.test(id))).toEqual([]);
  });
});
