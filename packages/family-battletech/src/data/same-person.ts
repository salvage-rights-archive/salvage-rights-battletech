// Who is one person on several sites. The same name alone proves nothing, so a name on two sites is two creators, unless something here says that they are one:
// the same designs under both names, a site's own word, or one publication or club kept in two places.

/** The site of a name that is not a recovered site's: the old and the new Solaris7. */
export const ON_SOLARIS7 = "solaris7";

export interface SamePerson {
  readonly name: string;
  /** What they are called on each site, by its id (data/archaeology-leads.ts, data/fiction-sites.ts, data/shared-site-people.ts, or Solaris7). */
  readonly on: Readonly<Record<string, string>>;
  readonly proof: string;
  /** Other names of theirs on those sites. */
  readonly aka?: readonly string[];
}
export const SAME_PEOPLE: readonly SamePerson[] = [
  { name: "Ashley Pollard (Paint it Pink)", on: { mektek: "Ashley Pollard (Paint it Pink)", paint_it_pink: "Ashley Pollard (Paint it Pink)" }, proof: "On the Paint-it-Pink blog, its writer says that they produced MekTek." },
  { name: "Sören Spieckermann", on: { mechstrategen: "Sören Spieckermann", battletech_forum: "mechstrategen" }, aka: ["mechstrategen"], proof: "On the forum, mechstrategen signs as the founder of MechStrategen, and the site's imprint names its owner." },
  { name: "Thunder", on: { [ON_SOLARIS7]: "Thunder", mordel: "Thunder" }, proof: "Eight designs of their Solaris7 lists are under the same name on Mordel." },
  { name: "Snowjeepney", on: { [ON_SOLARIS7]: "Snowjeepney", mordel: "Snowjeepney" }, proof: "The Francisca FRC-5A and the Marshall MSH-2L are the same layouts on Solaris7 and Mordel." },
  { name: "Fang", on: { [ON_SOLARIS7]: "Fang", mordel: "Fang" }, proof: "Seven designs with the maker's own GZT codes are on their Solaris7 list and on Mordel." },
  { name: "master arminas", on: { [ON_SOLARIS7]: "master arminas", mordel: "master arminas" }, proof: "Seven designs, name, code and weight, are on their Solaris7 list and on Mordel." },
  { name: "Original_Lucho", on: { [ON_SOLARIS7]: "Original_Lucho", mordel: "lucho" }, proof: "The Hyena and the Blockbuster are the same designs on Solaris7 and Mordel." },
  { name: "CJ_Keys", on: { mordel: "CJ_Keys", henderson: "CJ_Keys", chaosmarch: "CJ_Keys" }, proof: "Six designs of Henderson Armaments are under the same name on Mordel, and three of those on Chaos March." },
  { name: "ketsuen ryu", on: { [ON_SOLARIS7]: "ketsuen ryu", "dragons-teeth": "ketsuen ryu" }, proof: "Nine designs of the site are on their Solaris7 list." },
  { name: "LoneWolf", on: { [ON_SOLARIS7]: "LoneWolf", "geo-lonewolf": "LoneWolf" }, proof: "All seven designs of the site are on their Solaris7 list." },
  { name: "The Nice Guy", on: { [ON_SOLARIS7]: "The_Nice_Guy", kdbx2: "The Nice Guy" }, proof: "The novel Across The Sea Of Stars is on the site and, chapter by chapter, on Solaris7." },
  { name: "Centurion13", on: { mordel: "Centurion13", battletechreader: "Centurion13" }, proof: "Their one design on Mordel, the Vulcan VLC-N3, is in the site's book." },
  { name: "Motown Scrapper", on: { mordel: "Motown Scrapper", dropship_irregulars: "Motown Scrapper" }, proof: "The Cheetah CHT-1RS-MS of the site belongs to the line of Cheetahs on Mordel." },
  { name: "Grey's Shadow", on: { sarna_downloads_designs: "Grey's Shadow", dropship_irregulars: "Grey's Shadow" }, proof: "The Johnny and its story are the same on both." },
  { name: "Jeremy L Thompson", on: { outworlds_wastes: "Jeremy L Thompson", jeremylt: "Jeremy L Thompson", fanonwiki: "Jeremy L Thompson" }, proof: "The maker of both sites, and of Outworlds Wastes on the Fanon Wiki." },
  { name: "Armageddon Unlimited", on: { spawningpool: "Armageddon Unlimited", wolvesau: "Armageddon Unlimited" }, proof: "One club and its magazine." },
  { name: "MechForce Germany", on: { oldbattletech: "MechForce Germany", mechforce_germany: "MechForce Germany" }, proof: "One club." },
  { name: "Blackstargate", on: { mordel: "Blackstargate", fanonwiki: "Blackstargate" }, proof: "The Fanon Wiki's page of their Worker Crab links the same unit under their name on Mordel." },
  { name: "Anonymous ONI agent", on: { mordel: "Anonymous ONI agent", fanonwiki: "Anonymous ONI agent" }, proof: "The Riverjack is under the same name on Mordel and on the Fanon Wiki." },
  { name: "Nightmare", on: { mordel: "Nightmare", sarna_designs: "Nightmare" }, proof: "The Brawler BR-1W is under the same name on Mordel and on the Sarna forums." },
  { name: "tgsofgc", on: { "geo-tgsofgc": "tgsofgc", sarna_designs: "tgsofgc" }, proof: "The site's address is their name on the Sarna forums, and its title spells it out." },
  { name: "Jason Weiser", on: { fanonwiki: "Jason Weiser", battletech_forum: "panzerfaust150" }, aka: ["panzerfaust150"], proof: "The Fanon Wiki and the credits of the FanPro Commandos' books give both names, Jason Weiser and panzerfaust150." },
  { name: "JA Baker", on: { fanonwiki: "JA Baker" }, aka: ["Starbug"], proof: "The Fanon Wiki gives JA Baker and Starbug as one person." },
  { name: "Daniel Morgan", on: { fanonwiki: "Daniel Morgan", battletech_forum: "The MadScot" }, aka: ["The MadScot"], proof: "The Fanon Wiki gives Daniel Morgan and The MadScot as one person." },
  { name: "Steve Cross", on: { fanonwiki: "Steve Cross", battletechfanon_fandom: "Steve Cross" }, aka: ["marauder648"], proof: "The Delranes books are theirs on both wikis. The Fanon Wiki also gives their other name, marauder648." },
  { name: "John Luther", on: { fanonwiki: "John Luther", battletechfanon_fandom: "John Luther" }, aka: ["Takiro"], proof: "The Shattered Dawn books are theirs on both wikis. The Fanon Wiki also gives their other name, Takiro." },
  { name: "John Sisk", on: { fanonwiki: "John Sisk", battletechfanon_fandom: "John Sisk" }, aka: ["Kasaga"], proof: "The Terran Hegemony readout is theirs on both wikis. The Fanon Wiki also gives their other name, Kasaga." },
  { name: "Riley Centrella", on: { magistracy: "Riley Centrella", fanonwiki: "Riley Centrella", battletechfanon_fandom: "Riley Centrella" }, proof: "The Magistracy readout of 3160 is theirs on both wikis, and Magistracy Monthly, which they publish, is under their name on the Fanon Wiki." },
  { name: "Valles", on: { fanonwiki: "Valles", battletechfanon_fandom: "Valles" }, proof: "The readout of 3024 is theirs on both wikis." },
  ...["drakensis", "Liam's Ghost", "Maingunnery", "Victor Shaw", "Worktroll", "Herbert A. Beas II"].map((name) => ({ name, on: { fanonwiki: name, battletechfanon_fandom: name }, proof: "The Fanon Wiki names them as the maker of what is on Fandom." })),
  ...["Josh DeBoe", "Chris Hart", "Doug Buchanan"].map((name) => ({ name, on: { builtforwar: name, battletechfanon_fandom: name }, proof: "Built for War, on the site and on Fandom, is the same book." })),
  { name: "Mal-3", on: { hexening: "Mal-3", fanonwiki: "Mal-3", battletechfanon_fandom: "Mal-3" }, proof: "The Hexening atlas is the same book on all three." },
  { name: "Devin Ramsey", on: { operation_lancaster: "Devin Ramsey", fanonwiki: "Devin Ramsey" }, proof: "Operation Lancaster is the same book on both." },
  { name: "Blacknova", on: { ourbattletech: "Blacknova", fanonwiki: "Blacknova" }, proof: "The Army Reports of 3025 are on both." },
  { name: "Matthew Alexander", on: { ourbattletech: "Matthew Alexander", fanonwiki: "Matt Alexander" }, proof: "The Kapteyn Universe books are on both." },
  { name: "MechForce UK", on: { oldbattletech: "MechForce UK", mechforceuk: "MechForce UK" }, proof: "One club." },
];

/** What a site is called behind a name that someone else has too: "Rook (Mordel)". The others go by their title. */
const SHORT: Readonly<Record<string, string>> = {
  [ON_SOLARIS7]: "Solaris7",
  mordel: "Mordel",
  olenegorsk: "Olenegorsk",
  evilnet_fanfic: "EvilNET",
  tro42: "DropShipCommand",
  dropship_irregulars: "Dropship Irregulars",
  klinktastic: "Hexare Grenadiers",
  chaosmarch: "Chaos March",
  lostech_cache: "LosTech Cache",
  ziprpg: "ZipRPG",
  sarna_designs: "Sarna forums",
  sarna_downloads_designs: "Sarna Downloads",
  fanonwiki: "Fanon Wiki",
  battletechfanon_fandom: "Fandom",
  battletech_forum: "battletech.com",
};
const plain = (text: string): string => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") || text;
const key = (site: string, name: string): string => `${site} ${plain(name)}`;
const PROVEN = new Map(SAME_PEOPLE.flatMap((one) => Object.entries(one.on).map(([site, name]) => [key(site, name), one] as const)));
/** Who a name on a site is proven to be. */
export const samePerson = (site: string, name: string): SamePerson | undefined => PROVEN.get(key(site, name));

/** Gives every name on every site its creator: the first with a name keeps it, and the next is told apart by the site, unless they are proven to be one. */
export function nameKeeper(titleOf: (site: string) => string): (site: string, name: string) => string {
  const first = new Map<string, string>(SAME_PEOPLE.map((one) => [plain(one.name), one.name]));
  const home = new Map<string, string>();
  return (site, name) => {
    const proven = samePerson(site, name);
    if (proven !== undefined) return proven.name;
    const id = plain(name);
    if (!first.has(id)) {
      first.set(id, name);
      home.set(id, site);
      return name;
    }
    return home.get(id) === site ? (first.get(id) ?? name) : `${name} (${SHORT[site] ?? titleOf(site)})`;
  };
}
