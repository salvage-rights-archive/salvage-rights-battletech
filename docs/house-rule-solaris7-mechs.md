# House rule: the players' 'Mechs of the old Solaris7 armories

Players kept their own 'Mech designs in armories on the old Solaris7 site. The app builds them as they were
designed. Most need no house rule, only the right rulebook. This page says which book each kind of design uses,
why some of their parts are not allowed where the designer put them, and which rules we wrote to let them be
played. Their own weapons and gear are equipment, not rules: `docs/solaris7-mech-equipment.md` has them.

The app reads the rules below from `packages/family-battletech/src/data/solaris7-mech-gear.ts`.

## Which rulebook a design was built for

The Battle Value a page prints is the best evidence, because the old and the new systems give different figures.
After that come the checks, the program that made the design, and the day it was posted. A note on each unit gives
the day and the book.

- **Master Rules, Revised** for most of them, with Maximum Tech's fractional accounting where the weights need it.
- **The current rules** for a design whose Battle Value is that of the current system, or that uses newer
  equipment.

## Why a part is not allowed in a place

| Part | Master Rules, Revised, with Maximum Tech | The current rules (TechManual) |
| --- | --- | --- |
| CASE | Inner Sphere: torsos only. Clan: anywhere | Inner Sphere: torsos only |
| A weapon split over two locations | Some heavy weapons, over two locations next to each other | A weapon of ten or more slots, over an arm and its side torso or a side torso and the center torso. Never a leg (p. 57) |
| Stealth armor | Two slots in each arm, leg and side torso (p. 147) | The same |
| Null-Signature System | One slot in each of seven places (Maximum Tech, p. 83) | The same places, as Experimental equipment |
| Coolant pod | Torsos only (Maximum Tech, p. 77) | Torsos only |
| Jump jets | Torsos and legs | Torsos and legs |
| Land-Air 'Mechs | Not in the book. The app takes their rules from the BattleTech Compendium | Allowed, but not with an XL, light or XXL engine, armor or structure that takes up slots, or Clan parts (Interstellar Operations: Alternate Eras, p. 108) |

Where the part only had no room in its place, we moved it to the nearest place that has it, and the unit's note
says from where to where.

## As designed (ours)

A player's old design may be played as its designer made it where it breaks one of these rules:

- it weighs more or less than its tonnage;
- an item sits in a place its book bars;
- there are too few slots for its structure, armor or heat sinks;
- its body, or an item it carries, is not in the book it was built by;
- it has an engine or part the book keeps for IndustrialMechs;
- a pod holds an item that only the base of an OmniMech may carry.

The check says what is wrong, as a note and not an error. Nothing else about the design changes: its armor, speed
and Battle Value are those of its sheet. What is kept is written down for each design, so anything you change
beyond that is checked as usual. Agree on it with your opponent before the game.

The rule covers only what a design cannot lose without being redesigned. Other errors stay errors, such as
equipment newer than the design's year, and the unit's note says that it has one.

## The Land-Air 'Mechs

Six Land-Air 'Mechs are built under Master Rules, Revised, with the Land-Air rules of the Compendium: the Stinger
LAM STG-LAM2 and the GeoWing G3O-R6E by Lonely Coyote, the GN Flag Mk II and the Flag 1 by Tigershark, the
Hippogriff HGF-3-IPD by Thunder and the Mindflayer MND-8A by Nightstalker666. We tried each under the current rules
first. Those bar parts that make these designs what they are. Their Alpha Strike cards use the current conversion.

The seventh, the Perigrine Falcon PGFL-1 by User B., needs 50 slots and has 39, so no edition can build it.
We made our own version by the current rules, the Perigrine Falcon PGFL-1SR. It is in the Fan TROs
under Units, and its page says whose idea it was, why we built it, what we kept and what is ours.

## Claws and combustion engines at the Custom levels

At Fan-made and Unlimited, a BattleMech of any edition may mount Claws, and under the current rules it may run on an
internal combustion engine. The two may be used together, as the Besshi by Ice Hellion does.

- With that engine a BattleMech has no free heat sinks. It carries power amplifiers for a tenth of the weight of its
  energy weapons, as an IndustrialMech does (TechManual, pp. 71 and 74).
- Under Master Rules, Revised the engine is the low-tech one of Maximum Tech (p. 64), with that book's amplifiers.
- The claw has the weight, damage and Battle Value factor of Tactical Operations: Advanced Units and Equipment.

**Ours:** all of it. No edition has both.

## Narrow Hulls, by Coalition

Two bodies for a two-legged 'Mech, from an article of 7 August 2005. They are in the 'Mech editor under Configuration, at
the Fan-made level.

| | Slots in each side torso | Slots in the center torso | To hit, from the front or rear | To hit, from a side | Price |
| --- | --- | --- | --- | --- | --- |
| Narrow Hull | 9 | 18 | +1 | | +20% |
| Narrow Hull, second generation | 6 | 24 | +2 | -1 | +40% |

Front and rear go by the way the torso faces. The map board applies the modifiers to shots.

For a critical hit in the center torso, the first die picks the group of six slots and the second the slot. With three
groups that is 1-2, 3-4 or 5-6.

**Ours:**

- With four groups the first die picks 1 to 4, and a 5 or 6 is rolled again. The article leaves this to the players.
- In a side torso of 9 slots, use the usual two dice and roll again past the ninth slot.
- The years are 2612 and 3053, when the Marauder and the Bushwacker came out. The article names them as examples.
- Each hull counts as 1 more in the Target Movement Modifier of the Battle Value.
- The Alpha Strike card does not count the hull, and MegaMek has no such body, so there is no MegaMekLab download.

## Heavier Internal Structure

A house rule by Coalition. A 'Mech gives more of its tonnage to its internal structure, and can then carry more armor.
Choose it in the 'Mech editor at Fan-made or Unlimited.

| Extra structure | Armor maximum of every location but the head |
| --- | --- |
| 1% of the tonnage | +20% |
| 2% | +35% |
| 3% | +45% |
| 4% | +50% |

The armor is bought as usual. The 'Mech gains no structure points and adds 1 to all its Piloting Skill Rolls. A
structure or armor type that takes critical slots takes 2 more. Repairs to the structure take 25% longer.

**Ours:** the weight is rounded with the rest of the structure, up to half a ton, and a part point of armor is lost.
Stealth armor and other types with a fixed place for each slot take no more slots, and patchwork armor does not either.
Each percent adds a tenth to the structure's price. The Battle Value counts the armor and not the piloting penalty. It is
not for OmniMechs, FrankenMechs or 'Mechs over 100 tons. The map board adds the 1 to the piloting rolls.

## The Protean Space Land-Air 'Mech

A Land-Air 'Mech for space as well as the ground, by ketsuen ryu (24 November 2005). The rules text in the app covers its
movement, damage and construction. The 'Mech editor builds one at Fan-made in every edition, and its sheet has a page for
both forms (`packages/family-battletech/src/data/space-lam.ts`). Its flight is for the table: the map board plays it as a
'Mech only. As a fighter it is hit on these tables; a 2 is also a critical hit.

| 2D6 | Nose | Aft | Side | Above or below |
| --- | --- | --- | --- | --- |
| 2 | Center torso | Center torso (rear) | Near torso | Center torso |
| 3 | Right arm | Right arm | Far torso | Right torso |
| 4 | Right torso | Right arm | Near arm | Right arm or leg |
| 5 | Right torso | Right torso (rear) | Center torso | Right torso |
| 6 | Center torso | Right leg | Near torso | Right arm or leg |
| 7 | Center torso | Center torso (rear) | Near torso | Center torso |
| 8 | Center torso | Left leg | Near leg | Left arm or leg |
| 9 | Left torso | Left torso (rear) | Center torso | Left torso |
| 10 | Left torso | Left arm | Near arm | Left arm or leg |
| 11 | Left arm | Left arm | Far torso | Left torso |
| 12 | Head | Head | Head | Head |

**Ours:** the article breaks off at a critical hit to the fuel tank, which we treat as a fighter's fuel hit. For "arm or
leg" we take the arm from above and the leg from below. The conversion gear takes no critical slots, since the article
names none, and there is no penalty for its weapons on the ground, since the article gives no figure for one. For its
cost, Battle Value and Alpha Strike card (BIM) we count it as a bimodal Land-Air 'Mech, which has the same two forms.
