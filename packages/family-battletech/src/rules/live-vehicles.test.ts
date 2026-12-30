// The ComStar blog's vehicles are built here as the app builds them, and held to their tonnage, the rules, a complete card and the Battle Value on their own sheets, but for three.
import { beforeAll, describe, expect, it } from "vitest";
import { LIVE_VEHICLES, LIVE_VEHICLES_DIGEST, LIVE_VEHICLES_PAGE, LIVE_VEHICLES_WITHOUT_CARD } from "../data/live-vehicles";
import { convertClassicVehicle } from "./as-convert-all";
import { MAGISTRACY_VEHICLE_VALUES } from "../data/magistracy-vehicles";
import { loadCatalog } from "./catalog";
import type { Catalog } from "./catalog";
import { fanVehicleOf, isFanVehicle } from "./fan-vehicles";
import type { LiveVehiclesDigest } from "./live-vehicles";
import { readDigest } from "./testdata/read-digest";
import { vehicleBattleValue } from "./vehicle/battle-value";
import { checkVehicle } from "./vehicle/checks";
import { vehicleTally } from "./vehicle/vehicle";

const BLOCKS = ["no-table-row", "no-ammunition-row", "unknown-mount", "jump-equipment", "pv-needs-card", "damage-blocked"];
// The two VTOLs' sheets say 54 and 82, a few points over TechManual's sum. The trailer's says 137, for a Cruising MP that a trailer does not have; that is also why it has no card.
const BV: Readonly<Record<string, number>> = {
  // The four pages of Sorenson Dynamics print these same values.
  // Of the machines of topics 79344, 79430 and 79436, the sheets say 689 for the engineers' Goblin, 641 for its minesweeper and 680 for the first urban tank; the sensor Ferret has none.
  "forum-goblin-wieczorek": 617,
  "forum-goblin-wieczorek-pulse": 621,
  "forum-goblin-wieczorek-is": 566,
  "forum-goblin-wieczorek-clan": 643,
  "forum-goblin-engineer": 443,
  "forum-goblin-isv-wieczorek": 948,
  "forum-goblin-isv-wieczorek-snppc": 836,
  "forum-goblin-isv-cerv": 690,
  "forum-goblin-isv-cerv-mines": 642,
  "forum-goblin-isv-arrow": 826,
  "forum-goblin-isv-aa": 766,
  "forum-goblin-isv-aa-upgrade": 964,
  "forum-goblin-isv-urban-1": 678,
  "forum-goblin-isv-urban-2": 899,
  "forum-goblin-isv-urban-2-srm": 811,
  "forum-goblin-isv-urban-3": 686,
  "forum-goblin-isv-command": 790,
  "forum-goblin-isv-plasma": 888,
  "forum-goblin-isv-ltac": 785,
  "forum-goblin-isv-clan": 1105,
  "forum-goblin-isv-clan-er": 1086,
  "forum-goblin-iic": 1188,
  "forum-goblin-fusion-ppc": 806,
  "forum-goblin-fusion-laser": 777,
  "forum-goblin-fusion-blazer": 726,
  "forum-goblin-fusion-lrm": 815,
  "forum-midgard": 2690,
  "forum-typhon-prime": 1645,
  "forum-typhon-a": 1689,
  "forum-typhon-b": 1646,
  "forum-yuxa-prime": 804,
  "forum-yuxa-a": 680,
  "forum-yuxa-b": 642,
  "forum-yuxa-c": 680,
  "forum-boobysub": 30,
  "forum-chaperone": 96,
  "forum-caisson": 354,
  "forum-willow": 434,
  "forum-goblin-fusion-rockets": 821,
  "forum-goblin-casemate-ac20": 667,
  "forum-goblin-casemate-thumper": 404,
  "forum-goblin-casemate-field-base": 338,
  "forum-goblin-recovery": 295,
  "forum-goblin-recovery-ff": 322,
  "forum-heavy-recovery-tracked": 193,
  "forum-ferret-artillery-scout": 17,
  "forum-ferret-artillery-scout-sensors": 17,
  "forum-sorenson-falcon": 752,
  "forum-sorenson-peregrine": 948,
  "forum-sorenson-kestrel": 918,
  "forum-sorenson-pelican": 696,
  ...MAGISTRACY_VEHICLE_VALUES,
  "sarna-churchill-prime": 1214,
  "sarna-churchill-a": 758,
  "sarna-churchill-b": 1031,
  "sarna-churchill-c": 1106,
  "sarna-outrider": 441,
  "comstar-mic-hover-mg": 49,
  "comstar-mic-hover-spl": 86,
  "comstar-mic-naval-mg": 56,
  "comstar-mic-tracked-flamer": 66,
  "comstar-mic-tracked-mg-ff": 64,
  "comstar-mic-tracked-mg": 61,
  "comstar-mic-tracked-srm": 58,
  "comstar-mic-tracked-tank": 86,
  "comstar-mic-tracked-spl": 71,
  "comstar-mic-tracked-spl-xl": 89,
  "comstar-mic-vtol-mg": 48,
  "comstar-mic-vtol-spl": 77,
  "comstar-mic-wheeled-flamer": 76,
  "comstar-mic-wheeled-mg": 68,
  "comstar-mic-wheeled-srm": 77,
  "comstar-mic-wheeled-spl": 82,
  "comstar-mic-wheeled-sl": 97,
  "comstar-mic-wheeled-spl-xl": 91,
  "comstar-field-gun-trailer-ac10": 106,
  "comstar-sd-kfz-12a": 635,
  "comstar-sd-kfz-12c": 635,
  "comstar-sd-kfz-12amp": 688,
  // The page of the Swarm Master says 522. The Oni Girl's says 2,329, with the jump in its speed factor.
  "btbooks-owt-01": 508,
  "btbooks-swm-01": 517,
  "btbooks-chlc": 840,
  "btbooks-oni-girl": 2068,
  // Of the Lionhearts, the page says 1,984 for the first, with a weapon we leave out, 1,115 for the A, with its jump, and 1,629 for the D.
  "btbooks-lionheart": 1861,
  "btbooks-lionheart-a": 1055,
  "btbooks-lionheart-b": 1820,
  "btbooks-lionheart-c": 2103,
  "btbooks-lionheart-d": 1613,
  "btbooks-lionheart-e": 1561,
  "btbooks-lionheart-f": 1794,
  "btbooks-lionheart-g": 1534,
  "btbooks-new-tank": 134,
  // Of these, three pages print a value: 287 for the Kumo, 336 for the Switch Blade, and 470 for the Tennyson, with a point of armor more.
  "tro42-dsca-is-armadillo1": 955,
  "tro42-dsca-is-armadillo2": 909,
  "tro42-dsca-is-armadillo3": 1106,
  "tro42-dsca-is-barracuda1": 334,
  "tro42-dsca-is-patrol-boat1": 944,
  "tro42-dsca-is-osprey1": 713,
  "tro42-l3-geryon1": 1563,
  "tro42-l3-hadesmk1": 2630,
  "tro42-l3-hadesmk2": 2696,
  "tro42-vehicles-anaconda1": 534,
  "tro42-vehicles-black-asp1": 609,
  "tro42-vehicles-hbr-1swhubris1": 920,
  "tro42-vehicles-hrc-1swherculescargohauler1": 141,
  "tro42-vehicles-kumo1": 287, "tro42-vehicles-kumo1-type-ii": 391, "tro42-vehicles-kumo1-type-i-x": 192,
  "tro42-vehicles-lns-1swlunis1": 903,
  "tro42-vehicles-otb-1swoutback": 401, "tro42-vehicles-otb-2swoutback": 407,
  "tro42-vehicles-olympian1": 511,
  "tro42-vehicles-onager1": 414, "tro42-vehicles-onager1-a": 423,
  "tro42-vehicles-stn-1swsustinere1": 296,
  "tro42-vehicles-sabre1": 239, "tro42-vehicles-sabre1-lrm": 356,
  "tro42-vehicles-sturmklinge1": 428,
  "tro42-vehicles-sturmritter1": 461,
  "tro42-vehicles-switch-blade1": 336, "tro42-vehicles-switch-blade1-sw2": 265,
  "tro42-vehicles-tennyson1": 469,
  "tro42-vehicles-trackedprimemover1": 117, "tro42-vehicles-trackedprimemover1-crane": 117, "tro42-vehicles-trackedprimemover1-carrier": 117, "tro42-vehicles-trackedprimemover1-ambulance": 117,
  "tro42-vehicles-vgl-1swvigil1": 655,
  "tro42-vehicles-blackmamba1": 882,
  "tro42-vehicles-dagger1": 467,
  "tro42-vehicles-flail1": 899,
  "tro42-vehicles-grainger1": 517,
  "tro42-vehicles-huntingtiger1": 880,
  "tro42-vehicles-kingtiger1": 1368,
  "tro42-vehicles-mastermind1": 608,
  "tro42-vehicles-nimrod1": 653,
  "tro42-vehicles-nimrod1-bushmaster": 658,
  "tro42-vehicles-rapier1": 942,
  "tro42-vehicles-sabre-a1": 661,
  "tro42-vehicles-sabre-b1": 497,
  "tro42-vehicles-sabre-c1": 561,
  "tro42-vehicles-sabre-d1": 530,
  "tro42-vehicles-sabre-r1": 231,
  "tro42-vehicles-shilka1": 505,
  "mordel-forum-kanga-mk-ii": 944,
  "mordel-forum-kickapoo": 1189,
  "mordel-forum-priest-m17": 153,
  "tro42-vehicles-templar1": 194,
  "tro42-vehicles-termite1": 88,
  "tro42-vehicles-tiger1": 732,
  "tro42-vehicles-tiger2": 973,
  "heavybattle-asg-2a": 384,
  "heavybattle-asg-2b": 393,
  "fw-montgomery": 1668,
  "fw-vengeance": 921,
  "fw-jericho": 816,
  "fw-hlf-1a": 905,
  "fw-hlf-1b": 986,
  "fw-tpw-1r": 510,
  "fw-gauss-platform": 1124,
  "fw-firebird": 1204,
  "fw-firebird-annihilator": 805,
  "fw-packrat": 353,
  "fw-savanah": 163,
  "fw-ultra-heavy-transport": 90,
  "fw-rapid-transport": 74,
  "fw-vt-4": 675,
  "fw-wr-1a": 995,
  "fw-rhinosore": 315,
  "fw-landraker": 548,
  "fw-cheetah-vl-1": 11,
  "fw-gazelle-gz-5": 7,
  "fw-gazelle-gz-6": 7,
  "fw-gazelle-gz-8": 7,
  "fw-field-flyer": 300,
  "fw-wild-willey": 157,
  "fw-the-fly": 300,
  "fw-the-killer": 377,
  "fw-katzchen-a": 305,
  "fw-katzchen-b": 278,
  "fw-pin-pricker": 351,
  "fw-mini-mac": 474,
  "fw-gauss-howitzer": 1189,
  "fw-lrm-howitzer": 1054,
  "fw-thumper-ii": 420,
  "fw-hammer-anvil": 681,
  "fw-big-mac": 886,
  "fw-buzz-saw": 437,
  "fw-long-tom-lt7a4": 568,
  "fw-sniper-stx4": 383,
  "fw-venus-fly-trap": 359,
  "fw-velcro-fly": 521,
  "fw-death-speedster": 1177,
  "fw-missile-launcher-t-m15": 299,
  "fw-missile-launcher-t-m40": 365,
  "fw-missile-launcher-w-m15": 286,
  "fw-missile-launcher-w-m40": 352,
};

/** Tons free: the first Lionheart's left-out weapon, half a ton its C does not use, and what the parts on the pages of tro42.com leave. */
const FREE: Readonly<Record<string, number>> = {
  "magistracy-22-aesir-anti-aircraft-vehicle-rac": 0.5,
  "btbooks-lionheart": 1.5,
  "fw-missile-launcher-w-m15": 4, "fw-missile-launcher-w-m40": 4,
  "mordel-forum-kickapoo": 0.01,
  "tro42-dsca-is-armadillo1": 0.5,
  "tro42-dsca-is-armadillo2": 0.5,
  "tro42-dsca-is-armadillo3": 0.5,
  "tro42-dsca-is-barracuda1": 0.05,
  "tro42-l3-geryon1": 5.5,
  "tro42-vehicles-anaconda1": 0.5,
  "tro42-vehicles-black-asp1": 0.5,
  "tro42-vehicles-hbr-1swhubris1": 0.5,
  "tro42-vehicles-lns-1swlunis1": 0.5,
  "tro42-vehicles-olympian1": 0.5,
  "tro42-vehicles-onager1": 0.4,
  "tro42-vehicles-onager1-a": 0.4,
  "tro42-vehicles-stn-1swsustinere1": 0.5,
  "tro42-vehicles-tennyson1": 0.04,
  "tro42-vehicles-trackedprimemover1": 0.5, "tro42-vehicles-trackedprimemover1-crane": 0.5, "tro42-vehicles-trackedprimemover1-carrier": 0.5, "tro42-vehicles-trackedprimemover1-ambulance": 0.5,
  "tro42-vehicles-vgl-1swvigil1": 1,
  "tro42-vehicles-flail1": 0.5,
  "tro42-vehicles-grainger1": 0.5,
  "tro42-vehicles-huntingtiger1": 0.5,
  "tro42-vehicles-kingtiger1": 0.5,
  "tro42-vehicles-mastermind1": 0.5,
  "tro42-vehicles-nimrod1": 0.5,
  "tro42-vehicles-rapier1": 1,
  "tro42-vehicles-shilka1": 0.5,
  "tro42-vehicles-templar1": 1,
};

let catalog: Catalog;
beforeAll(async () => {
  catalog = await loadCatalog();
}, 60_000);

describe("the vehicles of sites still online", () => {
  it("have a build each and a name each", async () => {
    const { vehicles } = await readDigest<LiveVehiclesDigest>(LIVE_VEHICLES_DIGEST);
    expect(Object.keys(vehicles)).toEqual(LIVE_VEHICLES.map((row) => row[0]));
    expect(LIVE_VEHICLES.length).toBe(260);
    expect(new Set(LIVE_VEHICLES.map(([, chassis, model]) => `${chassis} ${model}`)).size).toBe(260);
  });

  it("weigh what they should, break no rule, have a card, name their page and come to their Battle Value", async () => {
    const wrong: unknown[] = [];
    for (const [id, , , tons, , page = LIVE_VEHICLES_PAGE] of LIVE_VEHICLES) {
      const record = isFanVehicle(id) ? await fanVehicleOf(id, catalog, readDigest) : undefined;
      if (record === undefined) throw new Error(id);
      const { total } = vehicleTally(record, catalog);
      const errors = checkVehicle(record, catalog).filter((finding) => finding.level === "error" && !(id in FREE && finding.message.includes("not used: the book has the weights add up"))).map((finding) => finding.message);
      const { findings, unit } = convertClassicVehicle(record, catalog);
      const faults = findings.filter((finding) => BLOCKS.includes(finding.code)).map((finding) => finding.message);
      const bv = vehicleBattleValue(record, catalog).total;
      if (Math.abs(total - tons + (FREE[id] ?? 0)) > 0.001 || errors.length > 0 || (faults.length === 0 && (unit.card.pv ?? 0) > 0) === LIVE_VEHICLES_WITHOUT_CARD.has(id) || bv !== BV[id] || !(record.notes["notes"] ?? "").includes(page)) wrong.push([id, total, errors, faults, unit.card.pv, bv, BV[id]]);
    }
    expect(wrong).toEqual([]);
  });
});
