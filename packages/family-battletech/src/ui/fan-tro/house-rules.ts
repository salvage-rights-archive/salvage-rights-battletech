// What players of Solaris7 thought up, written out by the team: house rules, each with a page under Fan rules, and two whole campaign games,
// each with a page under Fan scenarios and campaigns.
export const HOUSE_RULES: readonly { readonly id: "hexapod" | "extendable-turret" | "solaris7-mechs" | "solaris7-vehicles"; readonly name: string; readonly line: string }[] = [
  { id: "hexapod", name: "The hexapod", line: "Six-legged 'Mechs, from an idea by Thunder of Solaris7." },
  { id: "extendable-turret", name: "The extendable turret", line: "A turret that rises above its 'Mech, from an idea by Thunder of Solaris7." },
  { id: "solaris7-mechs", name: "Rules for the players' 'Mechs", line: "Old designs played as they were made, narrow hulls, heavier structure and a Land-Air 'Mech for space." },
  { id: "solaris7-vehicles", name: "Rules for the players' vehicles", line: "Old designs over their tonnage, played as they were made." },
];
export const HOUSE_CAMPAIGNS: readonly { readonly id: "armoury-rpg" | "stables-rpg"; readonly name: string; readonly line: string }[] = [
  { id: "armoury-rpg", name: "The Armoury RPG", line: "A campaign of 'Mech factories: design for contracts and the market, hire engineers. By Ghast of Solaris7." },
  { id: "stables-rpg", name: "The Solaris VII Stables RPG", line: "A campaign of arena stables and their pilots, by Dark Vampire of Solaris7." },
];
