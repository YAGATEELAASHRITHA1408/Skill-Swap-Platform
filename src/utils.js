import { CATALOG } from "./data.js";

// Names of the skills a member can teach.
export const teachNames = (m) => m.teaches.map((x) => x.skill);

// Intersection of two string arrays.
export const inter = (a, b) => a.filter((x) => b.includes(x));

// Compare a member against "me" and describe the swap potential.
//   theyWant -> skills I teach that this member wants
//   iWant    -> skills this member teaches that I want
//   kind     -> "perfect" (both), "partial" (one), or "none"
export function matchOf(member, me) {
  const theyWant = inter(member.wants, teachNames(me));
  const iWant = inter(me.wants, teachNames(member));
  let kind = "none";
  if (theyWant.length && iWant.length) kind = "perfect";
  else if (theyWant.length || iWant.length) kind = "partial";
  return { theyWant, iWant, kind };
}

// Sort weight so perfect matches float to the top.
export const RANK = { perfect: 0, partial: 1, none: 2 };

// Categories a member touches (across both teach + want skills).
export function memberCategories(m) {
  const skills = [...teachNames(m), ...m.wants];
  return new Set(skills.map((s) => CATALOG[s]).filter(Boolean));
}

// "Marisol Vega" -> "MV"
export function initials(name) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}
