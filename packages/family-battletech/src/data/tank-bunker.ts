// The tank bunker: an old tank buried to its turret ring. PuppyLikesLaserPointers asked for such designs on the BattleTech forums (18 October 2026);
// truetanker answered with burying the vehicle as a low hill and the Construction Factors of hasty and deliberate works (20 October 2026), and
// DevianID with trying the new building rules (21 October 2026). The owner read the topic there by hand and gave it to us on 30 December 2026: the
// posts are linked, not copied. The rules as written out and the fluff are the team's own. maps/bunker.ts plays them on the Classic map board,
// rules/as-bunker.ts at the Alpha Strike table and in Aces. docs/house-rule-tank-bunker.md is this file for players.
import type { HexapodRule } from "./hexapod";

export const TANK_BUNKER_TOPIC = "https://www.battletech.com/forums/index.php/topic,91861.0.html";

export const TANK_BUNKER_CREDIT =
  "The tank bunker is PuppyLikesLaserPointers' idea, from the topic \"Design request; tank bunker made from the old tanks?\" on the BattleTech forums (18 October 2026). Burying the hull as a low hill, and the figures of 15 for hasty and 45 for deliberate works, are truetanker's (20 October 2026). We write the rules out in full, in our own words, and build them into the app. What fills the gaps (marked \"Our part\"), the Alpha Strike and Aces rules and the fluff are ours.";

export const TANK_BUNKER_FLUFF: readonly { heading: string; text: string }[] = [
  {
    heading: "Overview",
    text: "A tank outlives its engine. When the drive train is worn past repair and no factory makes the parts, the turret still turns and the guns still fire. A militia with more old hulls than mechanics digs a pit, tows the tank in, and packs earth around it up to the turret ring.",
  },
  {
    heading: "Deployment",
    text: "Such bunkers watch the roads, passes and depots of worlds that cannot pay for real gun emplacements. They are cheap and quick to set up, and from a distance one looks like any other low mound. Their crews have one complaint: once the enemy knows where the mound is, it cannot go anywhere else.",
  },
];

/** The rules for Classic BattleTech. */
export const TANK_BUNKER_CLASSIC_RULES: readonly HexapodRule[] = [
  {
    letter: "A",
    title: "What can be dug in",
    text: "Any tracked, wheeled or hover vehicle of 100 tons or less with a turret. An old design, one of your own, or a new one built only for its turret will do, a trailer towed there before the game among them.",
    ours: "The idea names old tanks, players' own designs and trailers. The motive types and the weight limit are ours.",
  },
  {
    letter: "B",
    title: "Digging in",
    text: "Before the vehicle acts in the first turn, its player says that it is dug in, and how: hasty works have a Construction Factor of 15, deliberate works one of 45. It cannot be done in water, on ice, on a bridge or in a building. No one digs during the game.",
    ours: "The two figures are truetanker's. When and where it may be done is ours. Agree before the game which works a side may use: deliberate ones are worth much more.",
  },
  {
    letter: "C",
    title: "Movement",
    text: "A tank bunker never moves or turns its hull. It is an immobile target, with the usual modifier of -4. For line of sight it stays as tall as any vehicle.",
  },
  {
    letter: "D",
    title: "Firing",
    text: "Only the weapons in the turret fire. The turret turns to face any hexside, as on any vehicle. The weapons in the hull are under the earth and stay silent.",
    ours: "Ours, after the hull-down vehicles of Tactical Operations: Advanced Rules, p. 19, whose front weapons are blocked in the same way.",
  },
  {
    letter: "E",
    title: "Being hit",
    text: "Roll the hit location as for any vehicle. A hit on the turret strikes the turret. A hit on any other location strikes the earthworks and lowers their Construction Factor by its damage, with no critical hit. Damage past the last point goes through to the location rolled, and once the works are gone every hit does.",
    ours: "Ours. The works take the hits that the hull-down rule would move to the turret, so an attack gets no extra modifier for them.",
  },
  {
    letter: "F",
    title: "Damage to the vehicle",
    text: "Critical hits on the turret, and on a hull with no works left, follow the usual tables. Ignore motive system damage. The bunker is destroyed when the vehicle is.",
    ours: "Ours. It keeps the vehicle's Battle Value: the works make up for the lost movement only in part, so agree on a fair price for deliberate ones.",
  },
];

/** Alpha Strike and Aces. */
export const TANK_BUNKER_AS_RULES: readonly HexapodRule[] = [
  {
    letter: "",
    title: "The card",
    text: "A tracked, wheeled or hover vehicle of Size 4 or less with the TUR special may be dug in before the first turn. Its card becomes a building's (type BD) with no Move and the special IMMOBILE. Its damage values are those of its TUR special, with the abilities listed there. It keeps its Structure and its armor and electronics specials. Its Armor goes up by 2 behind hasty works and by 4 behind deliberate ones. Its Point Value is worked out again from the new card.",
    ours: "All ours. The 2 and 4 are the Construction Factors of a small Light and a small Medium gun emplacement (Alpha Strike: Commander's Edition, p. 73), which an armed building may carry as armor (p. 138, errata v7.01).",
  },
  {
    letter: "",
    title: "Play",
    text: "It attacks and is attacked as an emplacement: -4 to hit it, -1 on its own attacks, and every critical hit is a Weapon Hit. Its turret fires in any direction.",
    ours: "The figures are those of emplacements in the Aces rulebook, p. 6. There an emplacement has a fixed arc; the turret is what sets this one apart.",
  },
  {
    letter: "",
    title: "Aces",
    text: "The same card. An automated tank bunker needs no Aces deck: it attacks after the other automated units and picks its target by the Emplacements line of the Command card (Aces, pp. 20 and 31).",
  },
];
