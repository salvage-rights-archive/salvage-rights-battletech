// Gear of fan sites that is no rule: each item is under Fan equipment, on a page of its own, and not on its site's page of rules (data/site-rules.ts). The wording is ours.
// An item with `ids` is in the unit builders, and this tells how it plays. The others are for the table: their pages leave out what a builder needs, or no builder has a place for them.
import { FROGGIE_ID, FROGGIE_SITE } from "./ajfroggie";
import { DARK_PHOENIX_ID, DARK_PHOENIX_URL } from "./dark-phoenix";
import { DRAGONS_HOBBIES_ID, DRAGONS_HOBBIES_URL } from "./dragons-hobbies";
import { MECHWORLD_ID, MECHWORLD_SITE } from "./mechworld";
import { DAMAGE_INC_ID, DAMAGE_INC_PAGE, GAUSS_BEAR_ID, GAUSS_BEAR_PAGE } from "./old-site-gear";
import type { GEAR_KIND_IDS } from "./gear-kinds";
import { ORION_ADDENDUM, ORION_SITE_ID } from "./orion-gear";

/** How an item of the builders' catalog plays, and what of it is ours. */
export interface GearNote {
  /** Its rows in the catalog. */
  readonly ids: readonly string[];
  /** Its designer, where the source names one. */
  readonly by?: string;
  readonly text: string;
  readonly ours?: string;
}
interface FromSite {
  /** The site's id among the recovered sites. */
  readonly site: string;
  readonly name: string;
  /** Its own page there. */
  readonly page: string;
}
/** An item that no builder offers: its figures are for the table. */
export interface TableGear extends FromSite, Omit<GearNote, "ids"> {
  readonly ids?: undefined;
  /** Its kind on the Fan equipment page (data/gear-kinds.ts). */
  readonly kind: keyof typeof GEAR_KIND_IDS;
  /** What it weighs or takes. */
  readonly figure: string;
}

const ITEMS: readonly (TableGear | (GearNote & FromSite))[] = [
  {
    site: ORION_SITE_ID, name: "Arrow V missile", kind: "Missile", figure: "5 to a ton", by: "Johannes Mohr", page: ORION_ADDENDUM,
    text: "Fired from an Arrow IV launcher: 15 heat, and 100 damage to the target's hex with none around it. One kind homes on a laser TAG, the other on the target's heat. An anti-missile system can shoot it down. A launcher costs 450,000 C-bills and a ton holds five: 15,000 C-bills for the laser kind, 20,000 for the heat kind. In the air it reaches 10 km, and against ships it does 10 points of capital damage.",
    ours: "At 100 damage a hit, agree on it before the game.",
  },
  {
    site: ORION_SITE_ID, name: "Hellfire missile", kind: "Missile", figure: "20 to a ton", by: "Johannes Mohr", page: ORION_ADDENDUM,
    text: "Two kinds, as the Arrow V: 5 heat and 45 damage. The rail it hangs from weighs 200 pounds and costs 2,500 C-bills. A ton holds twenty: 120,000 C-bills for the laser kind, 125,000 for the heat kind. An anti-missile system can shoot it down. In the air it reaches 10 km, and against ships it does 5 points of capital damage.",
  },
  {
    site: ORION_SITE_ID, name: "LRM-X and SRM-X", kind: "Special rounds", figure: "1 ton", by: "Johannes Mohr", page: ORION_ADDENDUM,
    text: "Warheads for standard launchers: 5 damage for each LRM and 10 for each SRM, at twice the price of a normal ton. All else stays the same.",
  },
  {
    site: ORION_SITE_ID, name: "TargeTrak II", kind: "Targeting", figure: "1 kg", by: "Johannes Mohr", page: ORION_ADDENDUM,
    text: "A sight that zooms two to five times, for 'Mechs and fighters. Aimed shots have no penalty to hit. 1 kg and 10,000 C-bills.",
  },
  {
    site: ORION_SITE_ID, name: "DuoTrak", kind: "Targeting", figure: "1 ton", by: "Johannes Mohr", page: ORION_ADDENDUM,
    text: "For DropShips and JumpShips: a gunner fires at two targets at once with no penalty. 1 ton and 200,000 C-bills.",
  },
  {
    site: ORION_SITE_ID, name: "TAG pods", kind: "Targeting", figure: "10 kg or 250 lb.", by: "Johannes Mohr", page: ORION_ADDENDUM,
    text: "A satchel for infantry reaches 12 hexes, weighs 10 kg and costs 15,000 C-bills. A pod under a fighter's wing reaches 10 km, weighs 250 pounds and costs 300,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "High-G cockpit", kind: "Cockpits", figure: "5 tons", page: `${FROGGIE_SITE}at2/at2-optional.htm`,
    text: "5 tons and 400,000 C-bills, for any fighter; in a conventional one it is the control weight too. Blackout rolls and others caused by high G are at -2.",
  },
  {
    site: FROGGIE_ID, name: "Dual cockpit", kind: "Cockpits", figure: "5 tons", page: `${FROGGIE_SITE}at2/at2-optional.htm`,
    text: "5 tons and 400,000 C-bills. With both crew alive, Control, Piloting and Gunnery Rolls are at -1. Without the pilot, Control and Piloting Rolls are at +1. Without the gunner the pilot has no bonus in a turn of firing, and Gunnery Rolls are at +1. A cockpit hit wounds both.",
  },
  {
    site: FROGGIE_ID, name: "Rear turret", kind: "Weapon add-ons", figure: "2 tons", page: `${FROGGIE_SITE}at2/at2-optional.htm`,
    text: "2 tons and 100,000 C-bills, for an aerospace fighter. Its own gunner fires the rear weapons at -1. A critical hit on a rear weapon or the engine also wounds that gunner, who dies at the fourth. After that the pilot fires them at +1. On an OmniFighter it is fixed, never a pod.",
  },
  {
    site: FROGGIE_ID, name: "V/STOL equipment", kind: "Jump, boosters and drives", figure: "A tenth of the craft", page: `${FROGGIE_SITE}at2/at2-optional.htm`,
    text: "A tenth of the craft's weight, at 40,000 C-bills a ton, for fighters and aerodyne small craft. It lands and takes off like a spheroid DropShip: 5 thrust to land, 10 to take off, and Safe Thrust of 3 or more. Flying slowly on it needs a Control Roll every turn, or it drops a level. It is lost once engine hits bring Safe Thrust under 3.",
  },
  {
    site: FROGGIE_ID, name: "Fuel pods", kind: "Thrown, placed and pods", figure: "Half a ton", page: `${FROGGIE_SITE}at2/at2-optional.htm`,
    text: "One takes the place of a bomb and holds half a ton: 40 Thrust Points, or 80 for a conventional fighter. It is burned first and may be dropped. An empty one costs 10,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "Dumb-fire missile", kind: "Missile", figure: "1 missile place", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "Damage 40, or 4 capital. +2 to hit. Range 6/12/18/24. It alone may be fired along with other weapons. 40,000 C-bills.",
    ours: "The page prints long range as 15 to 18, which leaves out 13 and 14. We read it as 13 to 18.",
  },
  {
    site: FROGGIE_ID, name: "Heat-seeking missile", kind: "Missile", figure: "1 missile place", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "Damage 25, or 2 capital, and only at the target's rear. -1 to hit, and 1 more for every two engine hits the target has. Range 5/9/13/17, but not under 3 hexes. 80,000 C-bills. A 'Mech on the ground with 15 or more heat is at -2 instead.",
  },
  {
    site: FROGGIE_ID, name: "Image-recognition missile", kind: "Missile", figure: "1 missile place", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "Damage 20, or 2 capital. -2 to hit, and range costs +1, +3 and +6 in place of +2, +4 and +8. Range 5/9/13/17, but not the next hex. 100,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "HARM missile", kind: "Missile", figure: "1 missile place", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "Damage 10, or 1 capital, and a hit destroys one weapon turret at random. -1 to hit a DropShip or larger with working weapons in that arc, +2 without, +4 against fighters and small craft. Range 5/10/15/20, but not the next hex. 100,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "Friend-or-foe missile", kind: "Missile", figure: "1 missile place", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "Damage 15, or 1 capital. It goes for the nearest enemy within 14 hexes, in any direction, on 5 or more and no Control Rolls. A friend with sensor damage counts as an enemy. 80,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "Torpedo", kind: "Missile", figure: "3 missile places", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "Damage 80, or 8 capital, and it takes three missile places. Only for targets of 500 tons or more. No Control Rolls. To hit: -1 to 2 hexes, 0 to 6, +2 to 10, +4 to 14, +6 to 18, +8 to 22, and +2 more against a DropShip. A hit rolls for a critical hit besides any other. 80,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "Chaff pod", kind: "Defensive systems", figure: "1 missile place", page: `${FROGGIE_SITE}at2/at2-missile.htm`,
    text: "It takes a missile place. Drop it against one missile from the side or rear: 7 or more on 2D6 makes it miss, or 9 for image recognition. It also works against Streak, ATM, Artemis and Narc missiles. 20,000 C-bills.",
  },
  {
    site: FROGGIE_ID, name: "Better ship systems", kind: "Ship systems", figure: "By the ship's weight", page: `${FROGGIE_SITE}at2/at2-comp.htm`,
    text: "Bridge: 1% of the ship in place of the usual one, +1 to all Control Rolls. Combat center: 0.5%, one more hit to destroy and -1 to hit until its first. Radar: 0.1%, or 2 tons for a fighter or a ship under 2,000 tons, twice the range and one more hit. Radio: 0.1%, +1 to Initiative while no crew are hit. Medical bay: 10 tons a bed, and each bed heals one box, one crew member or two troopers after a battle.",
  },
  {
    site: FROGGIE_ID, name: "Escape pods and lifeboats", kind: "Ship systems", figure: "5 to 10 tons", page: `${FROGGIE_SITE}at2/escape-lifeboat.htm`,
    text: "With its launcher: a pod for 4 weighs 5 tons and one for 10 weighs 8. A lifeboat for 6 weighs 7 tons and one for 16 weighs 10, and both can fly at 4/6. Pods keep people alive for 30 days, lifeboats for about three weeks.",
  },
  {
    site: FROGGIE_ID, name: "Sub-compact core", kind: "Ship systems", figure: "65% of the ship", page: `${FROGGIE_SITE}at2/kf-drives.htm`,
    text: "For WarShips: 65% of the ship, as tough as a compact core. All drive costs are times 3.",
  },
  {
    site: FROGGIE_ID, name: "Long-range K-F drive", kind: "Ship systems", figure: "92.5% of the ship", page: `${FROGGIE_SITE}at2/kf-drives.htm`,
    text: "For JumpShips: 92.5% of the ship, and it jumps 40 light-years, or twice that with a lithium-fusion battery. All drive costs are times 2.5. The crew is 10 and 1 for each 15,000 tons.",
  },
  {
    site: FROGGIE_ID, name: "Cheap fusion engine", kind: "Jump, boosters and drives", figure: "1.5 times a fusion engine", by: "Mike Miller", page: `${FROGGIE_SITE}rgm/cheap-fusion.htm`,
    text: "Half as heavy again as a fusion engine, or twice as heavy in a vehicle. It takes four hits to destroy: 2 heat after the first, 5 after the second and 10 after the third. The price is the unit's tons, times the rating, times 50.",
  },
  {
    site: FROGGIE_ID, name: "Compact LRM", ids: ["compact-lrm-5-is", "compact-lrm-10-is", "compact-lrm-15-is", "compact-lrm-20-is"], page: `${FROGGIE_SITE}rgm/compact-lrm.htm`,
    text: "LRM 5, 10, 15 and 20 at 1.5, 3.5, 5.5 and 7.5 tons, with 1, 2, 2 and 4 slots and 4, 6, 8 and 10 heat. Minimum range 3, then 7/14/21. A to-hit roll of 2 jams it: clear it like a rotary autocannon and lose the salvo. A critical hit while jammed explodes for the launcher's size. It is from an idea of Derrick Reeves.",
  },
  {
    site: FROGGIE_ID, name: "Continuous Beam PPC", ids: ["continuous-beam-ppc-is"], by: "Mike Miller", page: `${FROGGIE_SITE}rgm/cb-ppc.htm`,
    text: "9 tons, 4 slots, 15 heat, damage 10, minimum range 3, then 6/12/18. It is at -1 to hit. Or scribble with it: -3 to hit, and 3-point groups by the SRM 4 column, with no aimed shots or targeting computer.",
  },
  {
    site: FROGGIE_ID, name: "Dead Eye Large Laser", ids: ["dead-eye-large-laser-is", "dead-eye-large-laser-clan"], by: "Ahab42", page: `${FROGGIE_SITE}rgm/dead-eye-laser.htm`,
    text: "6 tons, 3 slots, 8 heat, damage 8, range 5/10/15. The Clan one has 2 slots and range 6/12/18. In dead-eye mode it only fires if it hits, so a miss makes 1 heat. In that mode each woods hex is 1 worse, infantry 2 and battle armor 1.",
  },
  {
    site: FROGGIE_ID, name: "Athena Fire Control System", ids: ["athena-fcs-is", "athena-fcs-clan"], by: "Mike Miller", page: `${FROGGIE_SITE}rgm/athena-fcs.htm`,
    text: "1 ton and 1 slot for each launcher, by the rules of Artemis IV. It gives -1 to hit in place of the better cluster roll. Changing a ton of missiles from Artemis takes 4 hours.",
  },
  {
    site: FROGGIE_ID, name: "Spear", ids: ["spear-is"], page: `${FROGGIE_SITE}rgm/spear.htm`,
    text: "One to a 'Mech, by the rules of the hatchet. To hit is 5 and it does 1 point for each 10 tons. Every hit also rolls for a critical hit: at -4 from a light 'Mech, -3 medium, -2 heavy, -1 assault.",
  },
  {
    site: DAMAGE_INC_ID, name: "Vibro-hatchet", kind: "Melee", figure: "Half its weapon's weight", page: DAMAGE_INC_PAGE,
    text: "It makes the whole 'Mech shake behind its hatchet or sword, and weighs half a ton for each ton of that weapon. A hit does 25 points plus twice the 'Mech's punch, and makes 25 heat. It needs both hands, so no arm weapon fires that turn. +2 to hit. Make a Piloting roll after each swing, at +2 if it missed. Each use, roll 2D6: on a 12 the engine shuts down for 1D6 turns. It does not work with MASC or triple-strength myomer.",
  },
  {
    site: DAMAGE_INC_ID, name: "Gold Shield", kind: "Armor and shields", figure: "1 ton for 5 heat sinks", page: DAMAGE_INC_PAGE,
    text: "A field that turns energy damage into heat. It weighs 1 ton for every 5 heat sinks the 'Mech has (count doubles twice), rounded up, and takes a slot in every location but the head. Each turn it takes in as much laser and PPC damage as the 'Mech can sink heat, and adds that much heat to the 'Mech's own. The rest gets through. Shells and missiles are not stopped. Losing any of its slots ends it, and it does not adjust when heat sinks are lost.",
  },
  {
    site: DAMAGE_INC_ID, name: "Arthurian Shield", kind: "Armor and shields", figure: "1 slot a ton", page: DAMAGE_INC_PAGE,
    text: "One a 'Mech, in an arm with all its actuators. Each ton is 1 slot, 3 points of structure and 9 of armor. Carried idle, it covers its arm from that side and every weapon may fire. Held up, it covers the arm and that side torso, and no torso weapon fires. Used to parry, it stops a shot from the front on a Piloting roll at +2, announced before the to-hit roll, and no weapon fires. Damage past its armor and structure goes on to the arm. A punch with it does a kick's damage in two halves.",
    ours: "The page prices it at 15,000 C-bills, plus 3,200 a ton of structure and 20,000 a ton of armor. The official shields are in the 'Mech builder.",
  },
  {
    site: GAUSS_BEAR_ID, name: "Self-Sealing Armor", kind: "Armor and shields", figure: "7 slots", page: GAUSS_BEAR_PAGE,
    text: "Clan Diamond Shark's. 12 points a ton and 7 slots, alone or with ferro-fibrous. Vacuum does nothing to a location until its armor is gone. Under water, roll for a breach as usual: a breach seals itself after one critical roll in that location. With a working Compressed Air Canister there is no breach roll. A front hit to the cockpit covers the glass, and the pilot sees by camera from then on. Not in a pod.",
  },
  {
    site: GAUSS_BEAR_ID, name: "Light Myomer Structure", kind: "Armor and shields", figure: "No slots", page: GAUSS_BEAR_PAGE,
    text: "Clan Steel Viper's. Internal structure at three quarters of the standard weight, rounded up to the half ton, with no slots. It makes 2 heat every turn. Without that heat the 'Mech moves at half speed and does half physical damage. It does not go with endo steel, MASC or triple-strength myomer, and cannot be fitted in a refit.",
  },
  {
    site: GAUSS_BEAR_ID, name: "Naval Cluster Ammunition", kind: "Special rounds", figure: "As the usual rounds", page: GAUSS_BEAR_PAGE,
    text: "For naval autocannons and naval Gauss rifles, at the weight of their usual rounds. Roll the damage on the cluster table for the weapon's size, and mark it as one hit. -1 to hit against ships. Against fighters and small craft, +2 to hit and -2 on the cluster roll. In a bombardment it lands as an ordinary round.",
  },
  {
    site: GAUSS_BEAR_ID, name: "Urban Infantry Railgun", kind: "Personal weapons", figure: "5 kg", page: GAUSS_BEAR_PAGE,
    text: "A silent Clan rifle with no flash, for MechWarrior (second edition). Rifle skill, equipment rating F/D/E, 5 AP, 4D6 damage, ranges 40/75/100/120 meters, 5 shots to a half-kilogram clip, 5 kg. It needs a power pack, and fires one shot at a time.",
  },
  {
    site: DRAGONS_HOBBIES_ID, name: "Hedgehog Remote Detonation System", ids: ["hedgehog-remote-detonation-system-is", "hedgehog-remote-detonation-system-clan"], by: "Dave Wright", page: `${DRAGONS_HOBBIES_URL}variant/hedgehog.html`,
    text: "A launcher that sends a pod racing over the ground to its target. 3.5 tons, no heat, range 2/4/6, 10 points of damage on the Kick table, 2 pods to a ton. It goes in a leg or the center torso. Roll to hit with the Piloting Skill in place of Gunnery, with the usual modifiers and +1 for each level of hill the pod crosses. The pod may be sent in any direction, so it can hit a target behind its 'Mech.",
    ours: "The page gives no slots, heat or year. The slots (2) and the heat (0) are those of the two designs that carry it. So is the Battle Value, worked back from what their pages print. The year, 3055, is ours.",
  },
  {
    site: DARK_PHOENIX_ID, name: "The C4 system", ids: ["c4-command-computer-is", "c4-slave-unit-is"], page: `${DARK_PHOENIX_URL}weapons.htm`,
    text: "A better copy of the C3. The command computer weighs 4 tons, takes 2 slots and serves up to five slaves; a slave weighs 1 ton, is built into the cockpit and takes no slot. A unit fires as if from the range of the nearest unit of its network that sees the target, but never past its own weapon's longest range. A Guardian ECM or a Watchdog does not disturb it; an Angel ECM does. A command computer may be the slave of another, so one network can hold 36 units.",
    ours: "Both parts are in the 'Mech and vehicle builders as Fan-made gear. The page gives no year or price: the year, 3055, is ours, and the prices are those of the C3 computers. They add no Battle Value.",
  },
  {
    site: MECHWORLD_ID, name: "Arrow IV duel missile", kind: "Special rounds", figure: "By the full ton", page: `${MECHWORLD_SITE}?display=public&subdisplay=rules&T_Id=6&index=no`,
    text: "Clan only, in full tons, and only in a duel. It is fired directly: 7, 14 and 21 hexes, minimum 3, 10 heat. It hits with two shells of 10 points each. ECM, TAG, Narc and targeting computers do nothing for it or against it. Its Battle Value is that of standard ammunition.",
  },
];
export const SITE_GEAR_NOTES: readonly (GearNote & FromSite)[] = ITEMS.filter((one) => one.ids !== undefined);
export const TABLE_GEAR: readonly TableGear[] = ITEMS.filter((one) => one.ids === undefined);
export const tableGearId = ({ site, name }: TableGear): string => `table-${site}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
