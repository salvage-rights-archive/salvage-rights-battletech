// Our own drawings of fan units, by unit id. A drawing belongs to its design: never give one unit the picture of another.
import { DIGESTS_URL } from "@salvage-rights/shared";
import { battletechImage } from "../../artwork/images";

const DRAWINGS: ReadonlyMap<string, string> = new Map([
  ["tro42-l2is-gremlin1", "gremlin-gr1"],
  ["tro42-l2is-gremlin1-a", "gremlin-gr1a"],
  ["tro42-l2is-gremlin1-b", "gremlin-grb"],
  ["tro42-l2is-hopper1", "hopper"],
  ["tro42-l2is-cricket1", "cricket"],
  ["tro42-l2is-65duster", "duster"],
  ["tro42-l2is-50slingshot", "slingshot"],
  ["tro42-l2is-basilisk1", "basilisk"],
  ["tro42-l2is-chiron1", "chiron"],
  ["tro42-l2is-outlander1", "outlander"],
  ["tro42-vehicles-lns-1swlunis1", "lunis"],
  ["tro42-l1-half-cat1", "half-cat"],
  ["tro42-l2c-roadrunner1", "roadrunner"],
  ["tro42-l3-cockroach1", "cockroach"],
  ["tro42-vehicles-switch-blade1", "switch-blade"],
  ["tro42-l3-omen1", "omen"],
  ["tro42-l2is-cetan1", "cetan"],
  ["tro42-l1-hotei1", "hotei"],
  ["tro42-l1-vanth1", "vanth"],
  ["tro42-l2is-35sidekick", "sidekick"],
  ["tro42-l2is-25scythe", "scythe"],
  ["tro42-vehicles-stn-1swsustinere1", "sustinere"],
  ["tro42-l2is-outlander1-a", "outlander"], // new software and mounts only: it looks the same
  ["tro42-l1-40jonkers", "jonkers"],
  ["tro42-l2c-keres1", "keres"],
  ["tro42-l2c-45stenner", "stenner"],
  ["tro42-l2c-lineman1", "lineman"],
  ["tro42-l2is-pagan1", "pagan"],
  ["tro42-l3-fly-swatter1", "fly-swatter"],
  ["tro42-vehicles-grainger1", "grainger"],
  ["tro42-l2is-serpent1-prime", "serpent"],
  ["tro42-l2is-serpent1-b", "serpent-b"],
  ["tro42-l2is-serpent1-c", "serpent-c"],
  ["tro42-l2is-serpent1-d", "serpent-d"],
  ["tro42-l2is-serpent1-e", "serpent-e"],
]);

/** The drawing of a fan unit, from the image list; undefined when we have drawn none. */
export function unitDrawing(id: string): ReturnType<typeof battletechImage> | undefined {
  const image = DRAWINGS.get(id);
  return image === undefined ? undefined : battletechImage(image);
}

/** One printable model: the file's name, how tall the two sizes stand in millimetres, base included, and what it is when it is a version that is no unit of its own. */
interface PrintModel {
  file: string;
  mini: number;
  display: number;
  variant?: string;
}

/** The fan units we have printable models of, by unit id, the unit as listed first. The files are in the digests repository (`model/`): too large to go offline with the app. */
const MODELS: ReadonlyMap<string, readonly PrintModel[]> = new Map([
  ["tro42-l2is-gremlin1", [{ file: "gremlin-gr1", mini: 40, display: 150 }]],
  ["tro42-l2is-gremlin1-a", [{ file: "gremlin-gr1a", mini: 40, display: 150 }]],
  ["tro42-l2is-gremlin1-b", [{ file: "gremlin-grb", mini: 40, display: 150 }]],
  ["tro42-l2is-hopper1", [{ file: "hopper", mini: 34, display: 123 }]],
  ["tro42-l2is-cricket1", [{ file: "cricket", mini: 34, display: 126 }]],
  ["tro42-l2is-65duster", [{ file: "duster", mini: 36, display: 132 }]],
  ["tro42-l2is-50slingshot", [{ file: "slingshot", mini: 40, display: 145 }]],
  ["tro42-l2is-basilisk1", [{ file: "basilisk", mini: 36, display: 131 }]],
  ["tro42-l2is-chiron1", [{ file: "chiron", mini: 37, display: 134 }]],
  ["tro42-l2is-outlander1", [{ file: "outlander", mini: 42, display: 154 }]],
  ["tro42-l1-half-cat1", [{ file: "halfcat", mini: 33, display: 119 }]],
  ["tro42-l2c-roadrunner1", [{ file: "roadrunner", mini: 30, display: 109 }]],
  ["tro42-l3-cockroach1", [{ file: "cockroach", mini: 17, display: 63 }]],
  ["tro42-vehicles-switch-blade1", [{ file: "switchblade", mini: 21, display: 77 }]],
  ["tro42-vehicles-lns-1swlunis1", [{ file: "lunis", mini: 21, display: 74 }]],
  ["tro42-l3-omen1", [{ file: "omen", mini: 46, display: 166 }]],
  ["tro42-l2is-cetan1", [{ file: "cetan", mini: 37, display: 134 }]],
  ["tro42-l1-hotei1", [{ file: "hotei", mini: 29, display: 106 }]],
  ["tro42-l1-vanth1", [{ file: "vanth", mini: 41, display: 148 }]],
  ["tro42-l2is-35sidekick", [{ file: "sidekick", mini: 39, display: 142 }]],
  ["tro42-l2is-25scythe", [{ file: "scythe", mini: 38, display: 137 }]],
  ["tro42-vehicles-stn-1swsustinere1", [{ file: "sustinere", mini: 19, display: 67 }]],
  ["tro42-l2is-basilisk1-ii", [{ file: "basilisk2", mini: 36, display: 131 }]],
  ["tro42-l2is-outlander1-a", [{ file: "outlander", mini: 42, display: 154 }]],
  ["tro42-l2is-outlander1-b", [{ file: "outlanderb", mini: 42, display: 154 }]],
  ["tro42-l2is-outlander1-b2", [{ file: "outlanderc", mini: 42, display: 154 }]],
  ["tro42-l1-half-cat1-croatan", [{ file: "croatan", mini: 33, display: 119 }]],
  ["tro42-l2c-roadrunner1-prototype", [{ file: "roadrunnerp", mini: 30, display: 109 }]],
  ["tro42-l2c-roadrunner1-star-league", [{ file: "roadrunnersl", mini: 30, display: 109 }]],
  ["tro42-l3-cockroach1-heavy-laser", [{ file: "cockroachr", mini: 17, display: 63 }]],
  ["tro42-l3-cockroach1-er-laser", [{ file: "cockroache", mini: 17, display: 63 }]],
  ["tro42-vehicles-switch-blade1-sw2", [{ file: "switchblade2", mini: 21, display: 77 }]],
  ["tro42-l3-omen1-b", [{ file: "omenb", mini: 46, display: 166 }]],
  ["tro42-l2is-cetan1-pulse", [{ file: "cetan2", mini: 37, display: 134 }]],
  ["tro42-l1-40jonkers", [{ file: "jonkers", mini: 38, display: 136 }]],
  ["tro42-l2c-keres1", [{ file: "keres", mini: 38, display: 138 }]],
  ["tro42-l2c-45stenner", [{ file: "stenner", mini: 37, display: 135 }]],
  ["tro42-l2c-lineman1", [{ file: "lineman", mini: 45, display: 164 }]],
  ["tro42-l2is-pagan1", [{ file: "pagan", mini: 36, display: 132 }]],
  ["tro42-l2is-pagan1-laser", [{ file: "paganb", mini: 36, display: 132 }]],
  ["tro42-l2is-pagan1-ammo", [{ file: "pagana", mini: 36, display: 132 }]],
  ["tro42-vehicles-grainger1", [{ file: "grainger", mini: 17, display: 63 }]],
  ["tro42-l3-fly-swatter1", [
    { file: "flyswatter", mini: 19, display: 70 },
    { file: "flyswatterc", mini: 19, display: 70, variant: "With the fuel cans its crews tie on" },
  ]],
  ["tro42-l3-fly-swatter1-fs2", [{ file: "flyswatter2", mini: 19, display: 70 }]],
  ["tro42-l2is-serpent1-prime", [
    { file: "serpent", mini: 40, display: 144 },
    { file: "serpent0", mini: 40, display: 146, variant: "The bare chassis, without pods" },
  ]],
  ["tro42-l2is-serpent1-a", [{ file: "serpenta", mini: 40, display: 144 }]],
  ["tro42-l2is-serpent1-b", [{ file: "serpentb", mini: 40, display: 144 }]],
  ["tro42-l2is-serpent1-c", [{ file: "serpentc", mini: 40, display: 143 }]],
  ["tro42-l2is-serpent1-d", [{ file: "serpentd", mini: 40, display: 145 }]],
  ["tro42-l2is-serpent1-e", [{ file: "serpente", mini: 39, display: 143 }]],
  ["tro42-vehicles-hbr-1swhubris1", [{ file: "hubris", mini: 19, display: 69 }]],
  ["tro42-vehicles-otb-1swoutback", [{ file: "outback", mini: 18, display: 64 }]],
  ["tro42-vehicles-otb-2swoutback", [{ file: "outback2", mini: 18, display: 64 }]],
  ["tro42-vehicles-hrc-1swherculescargohauler1", [{ file: "hercules", mini: 17, display: 61 }]],
  ["tro42-vehicles-vgl-1swvigil1", [{ file: "vigil", mini: 16, display: 57 }]],
  ["tro42-aerotech-apophis1", [{ file: "apophis", mini: 22, display: 79 }]],
  ["tro42-aerotech-preta1", [{ file: "preta", mini: 22, display: 81 }]],
  ["tro42-l2c-philistine1", [{ file: "philistine", mini: 46, display: 165 }]],
  ["tro42-l2c-shortbow1", [{ file: "shortbow", mini: 48, display: 175 }]],
  ["tro42-vehicles-olympian1", [{ file: "olympian", mini: 21, display: 77 }]],
  ["tro42-vehicles-onager1", [{ file: "onager", mini: 23, display: 83 }]],
  ["tro42-vehicles-onager1-a", [{ file: "onagera", mini: 23, display: 83 }]],
  ["tro42-vehicles-anaconda1", [{ file: "anaconda", mini: 23, display: 84 }]],
  ["tro42-l2c-frankenstein1", [{ file: "frankenstein", mini: 46, display: 167 }]],
  ["tro42-l3-clydesdale1", [{ file: "clydesdale", mini: 24, display: 89 }]],
  ["tro42-l3-clydesdale1-a", [{ file: "clydesdalea", mini: 24, display: 89 }]],
  ["tro42-l3-thunder-chief1", [{ file: "thunderchief", mini: 38, display: 137 }]],
  ["tro42-l3-thunder-chief1-a", [{ file: "thunderchiefa", mini: 38, display: 137 }]],
  ["tro42-l2is-kestrel1", [{ file: "kestrel", mini: 30, display: 109 }]],
  ["tro42-l2is-stormtrooper1", [{ file: "stormtrooper", mini: 45, display: 165 }]],
  ["tro42-l2is-chariot1", [{ file: "chariot", mini: 41, display: 148 }]],
  ["tro42-l1-mangonel1", [{ file: "mangonel", mini: 39, display: 142 }]],
  ["tro42-l1-mangonel1-srm", [{ file: "mangonels", mini: 39, display: 142 }]],
  ["tro42-l2is-aura1", [{ file: "aura", mini: 34, display: 124 }]],
  ["tro42-l2is-crimsoneagle1", [{ file: "crimsoneagle", mini: 40, display: 146 }]],
  ["tro42-l2c-wolfling1", [{ file: "wolfling", mini: 33, display: 121 }]],
  ["tro42-l2is-phalanx1", [{ file: "phalanx", mini: 49, display: 178 }]],
  ["tro42-l2is-rioteer1", [{ file: "rioteer", mini: 33, display: 118 }]],
  ["tro42-l2is-mosquito1", [{ file: "mosquito", mini: 31, display: 114 }]],
  ["tro42-vehicles-tiger1", [{ file: "tiger1", mini: 16, display: 58 }]],
  ["tro42-vehicles-tiger2", [{ file: "tiger2", mini: 22, display: 80 }]],
  ["tro42-vehicles-kingtiger1", [{ file: "kingtiger", mini: 16, display: 59 }]],
  ["tro42-vehicles-huntingtiger1", [{ file: "huntingtiger", mini: 17, display: 62 }]],
  ["tro42-vehicles-rapier1", [{ file: "rapier", mini: 23, display: 82 }]],
  ["tro42-vehicles-shilka1", [{ file: "shilka", mini: 20, display: 73 }]],
  ["tro42-vehicles-sabre1", [{ file: "sabre", mini: 18, display: 65 }]],
  ["tro42-vehicles-sabre1-lrm", [{ file: "sabrelrm", mini: 18, display: 65 }]],
  ["tro42-vehicles-black-asp1", [{ file: "blackasp", mini: 20, display: 71 }]],
  ["tro42-vehicles-mastermind1", [{ file: "mastermind", mini: 18, display: 66 }]],
  ["tro42-vehicles-trackedprimemover1", [{ file: "primemover", mini: 19, display: 67 }]],
  ["tro42-vehicles-trackedprimemover1-crane", [{ file: "primecrane", mini: 23, display: 85 }]],
  ["tro42-vehicles-trackedprimemover1-carrier", [{ file: "primetroop", mini: 19, display: 67 }]],
  ["tro42-vehicles-trackedprimemover1-ambulance", [{ file: "primeambulance", mini: 19, display: 67 }]],
  ["tro42-vehicles-dagger1", [{ file: "dagger", mini: 14, display: 51 }]],
  ["tro42-vehicles-nimrod1", [{ file: "nimrod", mini: 23, display: 82 }]],
  ["tro42-vehicles-nimrod1-bushmaster", [{ file: "bushmaster", mini: 23, display: 82 }]],
  ["tro42-vehicles-templar1", [{ file: "templar", mini: 27, display: 99 }]],
  ["tro42-vehicles-sabre-a1", [{ file: "sabre41a", mini: 16, display: 59 }]],
  ["tro42-vehicles-sabre-b1", [{ file: "sabre41b", mini: 16, display: 58 }]],
  ["tro42-vehicles-sabre-c1", [{ file: "sabre41c", mini: 19, display: 69 }]],
  ["tro42-vehicles-sabre-d1", [{ file: "sabre41d", mini: 18, display: 64 }]],
  ["tro42-vehicles-sabre-r1", [{ file: "sabre41r", mini: 21, display: 75 }]],
  ["tro42-vehicles-kumo1", [{ file: "kumo", mini: 16, display: 58 }]],
  ["tro42-vehicles-kumo1-type-ii", [{ file: "kumo2", mini: 16, display: 58 }]],
  ["tro42-vehicles-kumo1-type-i-x", [{ file: "kumox", mini: 16, display: 58 }]],
  ["tro42-vehicles-flail1", [{ file: "flail", mini: 23, display: 85 }]],
  ["tro42-vehicles-blackmamba1", [{ file: "blackmamba", mini: 23, display: 84 }]],
  ["tro42-vehicles-tennyson1", [{ file: "tennyson", mini: 17, display: 61 }]],
  ["tro42-vehicles-termite1", [{ file: "termite", mini: 13, display: 47 }]],
  ["tro42-vehicles-sturmklinge1", [{ file: "sturmklinge", mini: 20, display: 73 }]],
  ["tro42-vehicles-sturmritter1", [{ file: "sturmritter", mini: 20, display: 73 }]],
  ["tro42-l3-geryon1", [{ file: "geryon", mini: 22, display: 79 }]],
  ["tro42-l3-hadesmk1", [{ file: "hades1", mini: 16, display: 59 }]],
  ["tro42-l3-hadesmk2", [{ file: "hades2", mini: 16, display: 60 }]],
  ["tro42-aerotech-bloodhawk1", [{ file: "bloodhawk", mini: 24, display: 89 }]],
  ["tro42-aerotech-bloodhawk1-2su", [{ file: "bloodhawksu", mini: 24, display: 86 }]],
  ["tro42-aerotech-bloodhawk1-2sl", [{ file: "bloodhawksl", mini: 24, display: 87 }]],
  ["tro42-aerotech-dragonfly1", [{ file: "dragonfly", mini: 19, display: 70 }]],
  ["tro42-l1-ard-6u-arondight", [{ file: "arondight", mini: 39, display: 142 }]],
  ["tro42-l2is-beagle-bgl-4h", [{ file: "beagle", mini: 36, display: 131 }]],
  ["tro42-l2is-black-widow-bw-7a", [{ file: "blackwidow", mini: 31, display: 112 }]],
  ["tro42-l2is-black-widow-bw-7a-a2", [{ file: "blackwidow2", mini: 31, display: 113 }]],
  ["tro42-l1-backlash1", [{ file: "backlash", mini: 32, display: 115 }]],
  ["tro42-l2is-blitz1", [{ file: "blitz", mini: 35, display: 127 }]],
  ["tro42-l2is-blitz1-3kh", [{ file: "blitz3", mini: 35, display: 127 }]],
  ["tro42-l2c-aurora1", [{ file: "aurora", mini: 31, display: 113 }]],
  ["tro42-l2is-gk-7-n-gecko", [{ file: "gecko", mini: 34, display: 122 }]],
  ["tro42-l2is-gk-7-n-gecko-l", [{ file: "geckol", mini: 34, display: 122 }]],
  ["tro42-l2is-gk-7-n-gecko-r", [{ file: "geckor", mini: 34, display: 122 }]],
  ["tro42-l1-magus1", [{ file: "magus", mini: 39, display: 140 }]],
  ["tro42-l1-domino1", [{ file: "domino", mini: 43, display: 154 }]],
  ["tro42-l1-domino2", [{ file: "domino3", mini: 43, display: 154 }]],
  ["tro42-l1-ntp-n2-antipode1", [{ file: "antipode", mini: 44, display: 158 }]],
  ["tro42-l1-antipode2", [{ file: "antipode3", mini: 44, display: 158 }]],
  ["tro42-l2is-flanker1-prime", [{ file: "flanker", mini: 29, display: 105 }]],
  ["tro42-l2is-intruder1-prime", [{ file: "intruder", mini: 39, display: 143 }]],
  ["tro42-l2is-intruder1-a", [{ file: "intrudera", mini: 39, display: 143 }]],
  ["tro42-l2is-flanker1-a", [{ file: "flankera", mini: 29, display: 105 }]],
  ["tro42-l2is-flanker1-b", [{ file: "flankerb", mini: 29, display: 105 }]],
  ["tro42-l2is-flanker1-c", [{ file: "flankerc", mini: 29, display: 105 }]],
  ["tro42-l2is-flanker1-d", [{ file: "flankerd", mini: 29, display: 105 }]],
  ["tro42-l2is-flanker1-e", [{ file: "flankere", mini: 29, display: 105 }]],
  ["tro42-l2is-flanker1-f", [{ file: "flankerf", mini: 29, display: 105 }]],
  ["tro42-l2is-prowler-pr8-d", [{ file: "prowler", mini: 33, display: 119 }]],
  ["tro42-l2is-seeker-skr-3d", [{ file: "seeker", mini: 30, display: 109 }]],
  ["tro42-l1-nx-1b-nyx", [{ file: "nyx", mini: 33, display: 120 }]],
  ["tro42-l1-mechjager1", [{ file: "mechjager", mini: 38, display: 138 }]],
  ["tro42-l2c-gatekeeper1", [{ file: "gatekeeper", mini: 29, display: 106 }]],
  ["tro42-l2c-greywolf1-prime", [{ file: "greywolf", mini: 33, display: 121 }]],
  ["tro42-l2c-greywolf1-a", [{ file: "greywolfa", mini: 33, display: 121 }]],
  ["tro42-l2c-greywolf1-b", [{ file: "greywolfb", mini: 33, display: 121 }]],
  ["tro42-l2c-greywolf1-c", [{ file: "greywolfc", mini: 33, display: 121 }]],
  ["tro42-l2c-greywolf1-d", [{ file: "greywolfd", mini: 33, display: 121 }]],
  ["tro42-l2c-misthunter1-prime", [{ file: "misthunter", mini: 29, display: 106 }]],
  ["tro42-l2c-misthunter1-a", [{ file: "misthuntera", mini: 26, display: 96 }]],
  ["tro42-l2c-misthunter1-b", [{ file: "misthunterb", mini: 29, display: 106 }]],
  ["tro42-l2c-misthunter1-c", [{ file: "misthunterc", mini: 29, display: 106 }]],
  ["tro42-l2c-misthunter1-d", [{ file: "misthunterd", mini: 29, display: 106 }]],
  ["tro42-l2c-misthunter1-e", [{ file: "misthuntere", mini: 26, display: 96 }]],
  ["tro42-l2c-veloceraptor1-prime", [{ file: "veloceraptor", mini: 33, display: 120 }]],
  ["tro42-l2c-veloceraptor1-a", [{ file: "veloceraptora", mini: 33, display: 118 }]],
  ["tro42-l2c-tigershark1-prime", [{ file: "tigershark", mini: 36, display: 129 }]],
  ["tro42-l2c-tigershark1-a", [{ file: "tigersharka", mini: 36, display: 129 }]],
  ["tro42-l2c-tigershark1-b", [{ file: "tigersharkb", mini: 36, display: 129 }]],
  ["tro42-l2c-tigershark1-c", [{ file: "tigersharkc", mini: 36, display: 129 }]],
  ["tro42-l2c-tigershark1-d", [{ file: "tigersharkd", mini: 36, display: 129 }]],
  ["tro42-l2is-garnet-gnt-1o-prime", [{ file: "garnet", mini: 35, display: 125 }]],
  ["tro42-l2is-garnet-gnt-1o-a", [{ file: "garneta", mini: 35, display: 125 }]],
  ["tro42-l2is-garnet-gnt-1o-b", [{ file: "garnetb", mini: 35, display: 125 }]],
  ["tro42-l2is-garnet-gnt-1o-c", [{ file: "garnetc", mini: 35, display: 125 }]],
  ["tro42-l2c-tomahawk1-prime", [{ file: "tomahawk", mini: 38, display: 139 }]],
  ["tro42-l2c-tomahawk1-a", [{ file: "tomahawka", mini: 38, display: 136 }]],
  ["tro42-l2c-tomahawk1-b", [{ file: "tomahawkb", mini: 38, display: 136 }]],
  ["tro42-l2c-tomahawk1-c", [{ file: "tomahawkc", mini: 38, display: 139 }]],
  ["tro42-l2c-tomahawk1-d", [{ file: "tomahawkd", mini: 39, display: 140 }]],
  ["tro42-l2c-tomahawk1-e", [{ file: "tomahawke", mini: 38, display: 139 }]],
  ["tro42-l2c-tomahawk1-f", [{ file: "tomahawkf", mini: 38, display: 136 }]],
  ["tro42-l2c-tomahawk1-h", [{ file: "tomahawkh", mini: 38, display: 136 }]],
  ["tro42-l2c-tomahawk1-s", [{ file: "tomahawks", mini: 38, display: 136 }]],
  ["tro42-l2c-nova-wolf1-prime", [{ file: "novawolf", mini: 39, display: 141 }]],
  ["tro42-l2c-nova-wolf1-alpha", [{ file: "novawolfalpha", mini: 39, display: 141 }]],
  ["tro42-l2c-nova-wolf1-beta", [{ file: "novawolfbeta", mini: 39, display: 141 }]],
  ["tro42-l2c-nova-wolf1-charlie", [{ file: "novawolfcharlie", mini: 39, display: 141 }]],
  ["tro42-l2c-nova-wolf1-delta", [{ file: "novawolfdelta", mini: 39, display: 142 }]],
  ["tro42-l2c-nova-wolf1-epsilon", [{ file: "novawolfepsilon", mini: 39, display: 142 }]],
  ["tro42-l2c-nova-wolf1-epsilon-a", [{ file: "novawolfepsilona", mini: 39, display: 142 }]],
  ["tro42-l2c-nova-wolf1-epsilon-b", [{ file: "novawolfepsilonb", mini: 39, display: 142 }]],
  ["tro42-l2c-heretic1", [{ file: "heretic", mini: 31, display: 112 }]],
  ["tro42-l2c-gausszillaii", [{ file: "gausszilla", mini: 38, display: 139 }]],
  ["tro42-l3-peacemaker1", [{ file: "peacemaker", mini: 46, display: 167 }]],
  ["tro42-l2is-pulsar1", [{ file: "pulsar", mini: 26, display: 93 }]],
  ["tro42-l2is-rabbitpunch1", [{ file: "rabbitpunch", mini: 28, display: 103 }]],
  ["tro42-l2is-ryksein1", [{ file: "ryksein", mini: 30, display: 110 }]],
  ["tro42-l2is-ryksein1-2sm", [{ file: "ryksein2sm", mini: 30, display: 109 }]],
  ["tro42-l2is-ryksein1-er", [{ file: "rykseiner", mini: 30, display: 109 }]],
  ["tro42-l1-spw-w2-sparrow", [{ file: "sparrow", mini: 23, display: 85 }]],
  ["tro42-l1-tommymech1", [{ file: "tommymech", mini: 30, display: 108 }]],
  ["tro42-l1-turquoise1", [{ file: "turquoise", mini: 37, display: 133 }]],
  ["tro42-l1-vng-g4-vanguard1", [{ file: "vanguard", mini: 28, display: 103 }]],
  ["tro42-humor-penguin1", [{ file: "penguin", mini: 29, display: 104 }]],
  ["tro42-humor-emperorpenguin1", [{ file: "emperorpenguin", mini: 29, display: 104 }]],
  ["tro42-l2c-furious-penguin1", [{ file: "furiouspenguin", mini: 27, display: 99 }]],
  ["tro42-humor-shaft1", [{ file: "shaft", mini: 40, display: 143 }]],
  ["tro42-humor-decoy1", [{ file: "decoy", mini: 38, display: 138 }]],
]);

/** The printable models of a fan unit with both STL files of each, small first; empty when we have none. */
export function unitModels(id: string): readonly { variant?: string; files: readonly { size: string; url: string }[] }[] {
  return (MODELS.get(id) ?? []).map(({ file, mini, display, variant }) => ({
    ...(variant !== undefined && { variant }),
    files: [
      { size: `Mini, ${String(mini)} mm tall`, url: `${DIGESTS_URL}model/${file}-mini.stl` },
      { size: `Display, ${String(display)} mm tall`, url: `${DIGESTS_URL}model/${file}-display.stl` },
    ],
  }));
}

/** Every unit id with a model, for the test. */
export const MODEL_IDS: readonly string[] = [...MODELS.keys()];

/** The picture as a data address, which a saved record can carry; undefined when it cannot be read. */
async function asDataUrl(src: string): Promise<string | undefined> {
  try {
    const answer = await fetch(src);
    if (!answer.ok) return undefined;
    const blob = await answer.blob();
    return await new Promise((done) => {
      const reader = new FileReader();
      reader.onload = () => { done(typeof reader.result === "string" && reader.result.startsWith("data:image/") ? reader.result : undefined); };
      reader.onerror = () => { done(undefined); };
      reader.readAsDataURL(blob);
    });
  } catch {
    return undefined;
  }
}

/** A fan unit with our drawing of it as its picture, for its sheet and its card; as it was when we have none, or it has a picture already. */
export async function withDrawing<T extends { picture?: { dataUrl: string } }>(id: string, unit: T): Promise<T> {
  const drawing = unit.picture === undefined ? unitDrawing(id) : undefined;
  const dataUrl = drawing === undefined ? undefined : await asDataUrl(drawing.src);
  return dataUrl === undefined ? unit : { ...unit, picture: { dataUrl } };
}
