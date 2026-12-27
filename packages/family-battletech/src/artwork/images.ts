import type { ImageCredit } from "@salvage-rights/shared";
import tile from "./flatbed-salvage-tile.jpg";
import classic from "./classic-field-repair.jpg";
import classicIcon from "./classic-icon.jpg";
import alphaStrike from "./alpha-strike-combined-arms.jpg";
import alphaStrikeIcon from "./alpha-strike-icon.jpg";
import aces from "./aces-dust-battle.jpg";
import acesIcon from "./aces-icon.jpg";
import acesQuartermaster from "./aces-empty-quartermaster.jpg";
import aerotech from "./aerotech-fighter-dropship.jpg";
import aerotechIcon from "./aerotech-icon.jpg";
import battlespace from "./battlespace-broken-warship.jpg";
import battlespaceIcon from "./battlespace-icon.jpg";
import emptyBay from "./empty-bay.jpg";
import gothic from "./gothic-skull-mech.jpg";
import gothicIcon from "./gothic-icon.jpg";
import fanTros from "./fan-tros-pages.jpg";
import fanTrosIcon from "./fan-tros-icon.jpg";
import nova from "./nova-combat-desert-salvo.jpg";
import novaIcon from "./nova-combat-icon.jpg";
import rpg from "./mechwarrior-rpg-bench-repair.jpg";
import rpgIcon from "./mechwarrior-rpg-icon.jpg";
import campaign from "./campaign-play-salvage-crew.jpg";
import campaignIcon from "./campaign-play-icon.jpg";
import succession from "./succession-wars-war-room.jpg";
import successionIcon from "./succession-wars-icon.jpg";
import fanUnits from "./fan-units.jpg";
import fanGear from "./fan-gear.jpg";
import fanRules from "./fan-rules.jpg";
import fanScenarios from "./fan-scenarios.jpg";
import fanFiction from "./fan-fiction.jpg";
import fanLore from "./fan-lore.jpg";
import fanArtComics from "./fan-art-comics.jpg";
import fanMaps from "./fan-maps.jpg";
import fanSites from "./fan-sites.jpg";
import solaris7Bays from "./solaris7-bays.jpg";
import fanFanzines from "./fan-fanzines.jpg";
import fanPlanets from "./fan-planets.jpg";
import doAids from "./do-aids.jpg";
import workshop from "./battletech-workshop.jpg";
import doSharedTable from "./do-shared-table.jpg";
import typeMech from "./type-mech.jpg";
import typeVehicle from "./type-vehicle.jpg";
import typeSupport from "./type-support.jpg";
import typeInfantry from "./type-infantry.jpg";
import typeEmplacement from "./type-emplacement.jpg";
import typeFighter from "./type-fighter.jpg";
import typeShip from "./type-ship.jpg";
import typeAirship from "./type-airship.jpg";
import typeVtol from "./type-vtol.jpg";
import typeWige from "./type-wige.jpg";
import typeSurfaceShip from "./type-surface-ship.jpg";
import typeSubmarine from "./type-submarine.jpg";
import typeSmallCraft from "./type-small-craft.jpg";
import typeJumpship from "./type-jumpship.jpg";
import typeStation from "./type-station.jpg";
import typeProtomech from "./type-protomech.jpg";
import typeIndustrialmech from "./type-industrialmech.jpg";
import typeBattleArmor from "./type-battle-armor.jpg";
import typeConventionalFighter from "./type-conventional-fighter.jpg";
import typeWarship from "./type-warship.jpg";
import rpgMw1 from "./rpg-mw1.jpg";
import rpgMw2 from "./rpg-mw2.jpg";
import rpgClassic from "./rpg-classic.jpg";
import rpgAtow from "./rpg-atow.jpg";
import rpgDestiny from "./rpg-destiny.jpg";
import gremlinGr1 from "./gremlin-gr1.png";
import gremlinGr1a from "./gremlin-gr1a.png";
import gremlinGrb from "./gremlin-grb.png";
import jonkersDrawing from "./jonkers.png";
import keresDrawing from "./keres.png";
import stennerDrawing from "./stenner.png";
import linemanDrawing from "./lineman.png";
import paganDrawing from "./pagan.png";
import flySwatterDrawing from "./fly-swatter.png";
import graingerDrawing from "./grainger.png";
import serpentDrawing from "./serpent.png";
import serpentBDrawing from "./serpent-b.png";
import serpentCDrawing from "./serpent-c.png";
import serpentDDrawing from "./serpent-d.png";
import serpentEDrawing from "./serpent-e.png";
import omenDrawing from "./omen.png";
import cetanDrawing from "./cetan.png";
import hoteiDrawing from "./hotei.png";
import vanthDrawing from "./vanth.png";
import sidekickDrawing from "./sidekick.png";
import scytheDrawing from "./scythe.png";
import sustinereDrawing from "./sustinere.png";
import basiliskDrawing from "./basilisk.png";
import chironDrawing from "./chiron.png";
import outlanderDrawing from "./outlander.png";
import lunisDrawing from "./lunis.png";
import halfCatDrawing from "./half-cat.png";
import roadrunnerDrawing from "./roadrunner.png";
import cockroachDrawing from "./cockroach.png";
import switchBladeDrawing from "./switch-blade.png";
import hopperDrawing from "./hopper.png";
import cricketDrawing from "./cricket.png";
import dusterDrawing from "./duster.png";
import slingshotDrawing from "./slingshot.png";

// Every picture in this folder has one entry here, and the test beside this file checks that none is missing. The
// Images page (About) lists the entries; the alt text and the manifest's artwork are made from them. The notice that
// goes with the files, and the terms of each tool, are in ./NOTICE.md.

type Entry = Omit<ImageCredit, "madeBy" | "tool" | "made">;

const TEAM = "Salvage Rights team";

/** A builder for the pictures one tool made on one date. */
function madeWith(tool: string, made: string): (entry: Entry) => ImageCredit {
  return (entry) => ({ madeBy: TEAM, tool, made, ...entry });
}

const dreamUp = madeWith("DeviantArt DreamUp", "on or before 2026-11-25");
const creen = madeWith("creen.ai", "2026-11-26");
const freegen = madeWith("freegen.app", "2026-11-26");
const nanoBanana = madeWith("Nano Banana 2", "2026-11-24");
const nanoBanana3 = madeWith("Nano Banana 3", "2026-12-23");
const nanoBanana3b = madeWith("Nano Banana 3", "2026-12-26");
const flux2Klein = (entry: Entry): ImageCredit => ({ ...entry, madeBy: "Salvage Rights Archive Team", tool: "FLUX.2 klein 4B", made: "2026-12-26" });
const flux2Klein27 = (entry: Entry): ImageCredit => ({ ...flux2Klein(entry), made: "2026-12-27" });
const flux3Klein = (entry: Entry): ImageCredit => ({ ...entry, madeBy: "Salvage Rights Archive Team", tool: "FLUX 3 Image Klein", made: "2026-12-26" });
const freebuff = madeWith("Freebuff image generator", "2026-12-15");

const TILE_ICON = "Beside the game's name in the BattleTech tile on the landing page.";
const NOT_SHOWN = "Not shown on a page yet.";

/** A DreamUp prompt, as DeviantArt saved it in the file name, which cuts it off after about 100 characters. */
const START_ONLY = { promptPartial: true } as const;

export const BATTLETECH_IMAGES: ImageCredit[] = [
  dreamUp({
    id: "family-tile",
    title: "BattleTech tile picture",
    file: "flatbed-salvage-tile.jpg",
    src: tile,
    alt: "A huge battered walking war machine riding a flatbed trailer through red desert dust, a crew member beside it and a truck behind.",
    appears: "The BattleTech tile on the main app's page.",
    prompt: "1980s retro sci fi oil painting set in the battletech universe of a heavily combat damaged light ba",
    ...START_ONLY,
  }),
  nanoBanana3b({
    id: "classic",
    title: "Classic BattleTech picture",
    file: "classic-field-repair.jpg",
    src: classic,
    alt: "A battle-scarred walking war machine, one arm shot away and smoking, under repair on a battlefield by welders on a scaffold, with soldiers on guard and a tracked recovery vehicle behind.",
    appears: "The Classic BattleTech tile on the front page.",
    prompt: "A heavily combat-damaged BattleMech still standing on the battlefield post-battle, with torn-open armor, a severed lower left arm, and smoking internals being repaired by a crew on scaffolding and on the ground. In the lower right corner, a technician welds a detached armor plate lying on the dirt. In the background on the left, a heavy-duty tracked Mech Recovery vehicle with a crane arm and a flatbed carries another damaged BattleMech lying on its back. Scattered around the perimeter, infantry guards wearing classic BattleTech Federated Suns (House Davion) style combat armor and full-coverage flared-brim helmets with tinted visors keep watch—including a crouched soldier in the lower left foreground aiming a bulky, shoulder-fired dual-tube infantry SRM launcher and others carrying futuristic 3025-era laser rifles. Cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark.",
  }),
  nanoBanana3b({
    id: "classic-icon",
    title: "Classic BattleTech icon",
    file: "classic-icon.jpg",
    src: classicIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "A heavily combat-damaged BattleMech still standing on the battlefield post-battle, with torn-open armor, a severed lower left arm, and smoking internals being repaired by a crew on scaffolding and on the ground. In the lower right corner, a technician welds a detached armor plate lying on the dirt. In the background on the left, a heavy-duty tracked Mech Recovery vehicle with a crane arm and a flatbed carries another damaged BattleMech lying on its back. Scattered around the perimeter, infantry guards wearing classic BattleTech Federated Suns (House Davion) style combat armor and full-coverage flared-brim helmets with tinted visors keep watch—including a crouched soldier in the lower left foreground aiming a bulky, shoulder-fired dual-tube infantry SRM launcher and others carrying futuristic 3025-era laser rifles. Cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark.",
    note: "Cut from the same original as the Classic BattleTech picture.",
  }),
  dreamUp({
    id: "alpha-strike",
    title: "Alpha Strike picture",
    file: "alpha-strike-combined-arms.jpg",
    src: alphaStrike,
    alt: "Two tall walking war machines, a tank, a truck and foot soldiers advancing through smoke across a ruined plain.",
    appears: "The Alpha Strike tile on the front page, and its card on the Campaign play page.",
    prompt: "military sci fi concept art wide battlefield aftermath set in battletech but at large scale sleek",
    ...START_ONLY,
    note: "The same prompt as the Aces picture; a different result.",
  }),
  dreamUp({
    id: "alpha-strike-icon",
    title: "Alpha Strike icon",
    file: "alpha-strike-icon.jpg",
    src: alphaStrikeIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "military sci fi concept art wide battlefield aftermath set in battletech but at large scale sleek",
    ...START_ONLY,
    note: "Cut from the same original as the Alpha Strike picture.",
  }),
  dreamUp({
    id: "aces",
    title: "Aces picture",
    file: "aces-dust-battle.jpg",
    src: aces,
    alt: "A walking war machine and tanks in a dust storm, with soldiers on foot, under a heavy plume of smoke.",
    appears: "The Aces tile on the front page, and its card on the Campaign play page.",
    prompt: "military sci fi concept art wide battlefield aftermath set in battletech but at large scale sleek",
    ...START_ONLY,
    note: "The same prompt as the Alpha Strike picture; a different result. A third-party watermark in the original's corner was cropped off.",
  }),
  dreamUp({
    id: "aces-icon",
    title: "Aces icon",
    file: "aces-icon.jpg",
    src: acesIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "military sci fi concept art wide battlefield aftermath set in battletech but at large scale sleek",
    ...START_ONLY,
    note: "Cut from the same original as the Aces picture.",
  }),
  dreamUp({
    id: "aerotech",
    title: "AeroTech picture",
    file: "aerotech-fighter-dropship.jpg",
    src: aerotech,
    alt: "A winged fighter craft flying beside a round, armoured spacecraft high above a cloudy planet.",
    appears: "The AeroTech tile on the front page.",
    prompt: "hard sci fi space art upper atmosphere above a planet curve bulky industrial tug spacecraft using",
    ...START_ONLY,
  }),
  dreamUp({
    id: "aerotech-icon",
    title: "AeroTech icon",
    file: "aerotech-icon.jpg",
    src: aerotechIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "hard sci fi space art upper atmosphere above a planet curve bulky industrial tug spacecraft using",
    ...START_ONLY,
    note: "Cut from the same original as the AeroTech picture.",
  }),
  dreamUp({
    id: "battlespace",
    title: "BattleSpace picture",
    file: "battlespace-broken-warship.jpg",
    src: battlespace,
    alt: "A long, broken spaceship adrift in orbit above a planet, trailing wreckage, with small craft among the debris.",
    appears: "The BattleSpace card on the AeroTech home page.",
    prompt: "hard sci fi space art upper atmosphere above a planet curve heavily damaged warship in orbit with",
    ...START_ONLY,
  }),
  dreamUp({
    id: "battlespace-icon",
    title: "BattleSpace icon",
    file: "battlespace-icon.jpg",
    src: battlespaceIcon,
    alt: "",
    appears: "Not shown on a page yet.",
    prompt: "hard sci fi space art upper atmosphere above a planet curve heavily damaged warship in orbit with",
    ...START_ONLY,
    note: "Cut from the same original as the BattleSpace picture.",
  }),
  dreamUp({
    id: "gothic",
    title: "Gothic picture",
    file: "gothic-skull-mech.jpg",
    src: gothic,
    alt: "A spiked, skull-faced walking war machine standing over a fanged beast under a blood-red sky.",
    appears: "The Gothic tile on the front page.",
    prompt: "dark grimdark gothic sci fi art set in battletech gothic with a menacing war mech with ornate cathe",
    ...START_ONLY,
  }),
  dreamUp({
    id: "gothic-icon",
    title: "Gothic icon",
    file: "gothic-icon.jpg",
    src: gothicIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "dark grimdark gothic sci fi art set in battletech gothic with a menacing war mech with ornate cathe",
    ...START_ONLY,
    note: "Cut from the same original as the Gothic picture.",
  }),
  freebuff({
    id: "fan-tros",
    title: "Fan TROs picture",
    file: "fan-tros-pages.jpg",
    src: fanTros,
    alt: "A desk lamp lights a stack of binder-clipped technical readout sheets with machine sketches, beside a small weathered model of a walking war machine on a cluttered workshop bench.",
    appears: "A band at the top of the Fan TROs page, on a wide screen.",
    prompt:
      "1980s retro sci-fi painted book cover art: a cluttered salvage workshop bench with a stack of worn binder-clipped technical readout sheets and blueprints, a small painted model of a custom battle machine beside them, desk lamp glow, warm rust, cream and teal tones, cinematic, no text, no logos, no readable lettering.",
    note: "Cropped from 3:2 to 4:3 and resized.",
  }),
  freebuff({
    id: "fan-tros-icon",
    title: "Fan TROs icon",
    file: "fan-tros-icon.jpg",
    src: fanTrosIcon,
    alt: "",
    appears: TILE_ICON,
    prompt:
      "Square painted icon, 1980s retro sci-fi style: a single worn technical readout binder with a simple stamped emblem of a walking war machine on its cover, resting on a scratched metal desk, warm rust and cream tones, bold simple shapes that read small, no text, no logos, no readable lettering.",
    note: "Made as its own square picture and resized to 128 by 128.",
  }),
  creen({
    id: "nova-combat",
    title: "Nova Combat picture",
    file: "nova-combat-desert-salvo.jpg",
    src: nova,
    alt: "A huge four-limbed walking war machine firing missile salvos from both shoulder pods across a desert canyon, seen past a soldier's weapon.",
    appears: NOT_SHOWN,
    prompt:
      "A cinematic, first-person ground-level perspective looking across a vast, arid rocky desert canyon at a massive 70-ton BattleMech",
    ...START_ONLY,
  }),
  creen({
    id: "nova-combat-icon",
    title: "Nova Combat icon",
    file: "nova-combat-icon.jpg",
    src: novaIcon,
    alt: "",
    appears: TILE_ICON,
    prompt:
      "A cinematic, first-person ground-level perspective looking across a vast, arid rocky desert canyon at a massive 70-ton BattleMech",
    ...START_ONLY,
    note: "Cut from the same original as the Nova Combat picture.",
  }),
  freegen({
    id: "mechwarrior-rpg",
    title: "MechWarrior RPG picture",
    file: "mechwarrior-rpg-bench-repair.jpg",
    src: rpg,
    alt: "A grease-stained technician in a leather jacket, magnifier lenses down, soldering a circuit board while another mechanic passes him a wrench, the legs of a giant war machine behind them.",
    appears: "The Role-playing panel on the front page, and the books on the Role-playing and campaigns page.",
    prompt:
      "Tight over-the-shoulder close-up of a rugged sci-fi salvage technician in a worn leather vest over a sweat-stained jumpsuit, squinting through flipped-down magnifying lenses while soldering",
    ...START_ONLY,
    note: "Photographed from the screen, so the picture was cropped to the image area and shrunk.",
  }),
  freegen({
    id: "mechwarrior-rpg-icon",
    title: "MechWarrior RPG icon",
    file: "mechwarrior-rpg-icon.jpg",
    src: rpgIcon,
    alt: "",
    appears: TILE_ICON,
    prompt:
      "Tight over-the-shoulder close-up of a rugged sci-fi salvage technician in a worn leather vest over a sweat-stained jumpsuit, squinting through flipped-down magnifying lenses while soldering",
    ...START_ONLY,
    note: "Cut from the same original as the MechWarrior RPG picture.",
  }),
  creen({
    id: "campaign-play",
    title: "Campaign play picture",
    file: "campaign-play-salvage-crew.jpg",
    src: campaign,
    alt: "A salvage crew with cranes and flatbed haulers stripping a fallen, one-armed walking war machine at sunset on a smoking battlefield, a command tent with glowing maps and a grounded drop ship behind.",
    appears: "The Campaigns panel on the Role-playing and campaigns page.",
    prompt: "Classic 1980s sci-fi painted book cover art, retro-futuristic military logistics and battlefield salvage scene",
    ...START_ONLY,
  }),
  creen({
    id: "campaign-play-icon",
    title: "Campaign play icon",
    file: "campaign-play-icon.jpg",
    src: campaignIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "Classic 1980s sci-fi painted book cover art, retro-futuristic military logistics and battlefield salvage scene",
    ...START_ONLY,
    note: "Cut from the same original as the Campaign play picture.",
  }),
  creen({
    id: "succession-wars",
    title: "Succession Wars picture",
    file: "succession-wars-war-room.jpg",
    src: succession,
    alt: "An overhead view of a war-room table with a glowing star map split into red, blue, green, purple and yellow territories, small walking war machine figures, hex counters and red arrows on the contested borders, with ledgers, brass dividers, dice and a mug of coffee around it under a desk lamp.",
    appears: "The Succession Wars tile on the front page.",
    prompt: "Overhead angled perspective of a grand-strategy sci-fi war room table during an interstellar galactic campaign",
    ...START_ONLY,
  }),
  creen({
    id: "succession-wars-icon",
    title: "Succession Wars icon",
    file: "succession-wars-icon.jpg",
    src: successionIcon,
    alt: "",
    appears: TILE_ICON,
    prompt: "Overhead angled perspective of a grand-strategy sci-fi war room table during an interstellar galactic campaign",
    ...START_ONLY,
    note: "Cut from the same original as the Succession Wars picture.",
  }),
  nanoBanana({
    id: "empty-bay",
    title: "Empty repair bay",
    file: "empty-bay.jpg",
    src: emptyBay,
    alt: "An empty repair bay: steel scaffolding either side, overhead cranes with hooks and a grabbing claw, and hoses coiled on a bare floor.",
    appears: "The Classic BattleTech home page, under Your 'Mechs, while no 'Mech is saved.",
  }),
  creen({
    id: "aces-quartermaster",
    title: "Aces quartermaster",
    file: "aces-empty-quartermaster.jpg",
    src: acesQuartermaster,
    alt: "A weary quartermaster in grease-stained coveralls checking a lit clipboard beside a workbench of tagged salvaged parts, while mechanics with torches strip a battered walking war machine next to a round dropship in a dusty hangar.",
    appears: "The Aces home page, while no Aces card and no campaign is saved, and the Personnel gear panel on the Role-playing and campaigns page.",
    prompt: "Classic 1980s sci-fi painted book cover art, retro-futuristic military logistics and salvage depot scene",
    ...START_ONLY,
  }),
  nanoBanana3({
    id: "fan-units",
    title: "Fan units picture",
    file: "fan-units.jpg",
    src: fanUnits,
    alt: "Five walking war machines of different sizes and colours lined up in a salvage yard at dusk, under gantry cranes.",
    appears: "The Units tile on the Fan TROs page, and the Fan TROs panel on the front page.",
    prompt: "A row of five mismatched walking war machines of different sizes parked in a salvage yard at dusk, each painted by a different owner, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-gear",
    title: "Fan gear picture",
    file: "fan-gear.jpg",
    src: fanGear,
    alt: "Big gun barrels and clusters of missile tubes, each with a paper tag, on a riveted steel workbench in a repair shed.",
    appears: "The Equipment tile on the Fan TROs page.",
    prompt: "A workshop bench covered with oversized cannon barrels, missile tubes and ammunition drums, tagged and laid out for inspection, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-rules",
    title: "Fan rules picture",
    file: "fan-rules.jpg",
    src: fanRules,
    alt: "An open spiral notebook of hexagon sketches on a scratched steel table, with dice, a mechanical pencil and a small metal war machine.",
    appears: NOT_SHOWN,
    prompt: "A worn open notebook with hexagon sketches, dice and a mechanical pencil on a scratched steel table, small metal robot miniature beside it, unreadable scribbles, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-scenarios",
    title: "Fan scenarios picture",
    file: "fan-scenarios.jpg",
    src: fanScenarios,
    alt: "Officers in a field tent leaning over a round table where a glowing map of hills shows small walking war machines.",
    appears: "The Scenarios tile on the Fan TROs page.",
    prompt: "Commanders leaning over a glowing tabletop terrain map with small machine markers in a dark field tent, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-fiction",
    title: "Fan fiction picture",
    file: "fan-fiction.jpg",
    src: fanFiction,
    alt: "A pilot sitting on the foot of a giant war machine at night, reading a paperback by the light of a lantern.",
    appears: "The Fiction tile on the Fan TROs page.",
    prompt: "A pilot sitting on the foot of a giant war machine at night, reading a battered paperback by lantern light, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-lore",
    title: "Fan lore picture",
    file: "fan-lore.jpg",
    src: fanLore,
    alt: "An old historian holding a lantern to a cracked war machine pilot's helmet in a glass case, in a vaulted library hung with banners.",
    appears: "The By creator tile on the Fan TROs page.",
    prompt: "A dusty archive hall with faded banners, a cracked war machine helmet in a glass case and an old historian with a lamp, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-art-comics",
    title: "Fan art and comics picture",
    file: "fan-art-comics.jpg",
    src: fanArtComics,
    alt: "A drawing desk under a lamp, with inked comic pages of a walking war machine, brushes, ink and pinned sketches.",
    appears: NOT_SHOWN,
    prompt: "An artist's drawing desk with blank comic panels and ink sketches of a giant robot, brushes and a warm desk lamp, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-maps",
    title: "Fan maps picture",
    file: "fan-maps.jpg",
    src: fanMaps,
    alt: "A hand-drawn map of hills, rivers and ruins spread over crates, with a compass, brass dividers and small metal markers.",
    appears: NOT_SHOWN,
    prompt: "A large hand-drawn terrain map of hills, rivers and ruins spread on crates, compass and brass dividers on top, no lettering, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "fan-sites",
    title: "Recovered sites picture",
    file: "fan-sites.jpg",
    src: fanSites,
    alt: "A digger brushing sand off a half-buried old computer in a desert, with a giant robot hand rising from the sand behind.",
    appears: "The Recovered sites tile on the Fan TROs page.",
    prompt: "An archaeologist brushing sand off a half-buried 1990s computer terminal in a desert dig, a giant robot hand rising from the sand behind, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3({
    id: "solaris7-bays",
    title: "Solaris7 bays picture",
    file: "solaris7-bays.jpg",
    src: solaris7Bays,
    alt: "A long repair hangar with a different war machine in each bay on both sides, and floodlights at the far end.",
    appears: NOT_SHOWN,
    prompt: "Long underground hangar with numbered-style repair bays on both sides, a different custom war machine in each, arena lights at the far end, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3b({
    id: "fan-fanzines",
    title: "Fanzines picture",
    file: "fan-fanzines.jpg",
    src: fanFanzines,
    alt: "A stack of stapled fan magazines on a paint-stained workbench, a small metal war machine standing on top, with an old photocopier behind.",
    appears: "The Fanzines tile on the Fan TROs page.",
    prompt: "A stack of hand-stapled fan magazines with blank covers beside an old photocopier in a cluttered garage, a small metal robot miniature standing on top of the stack, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3b({
    id: "fan-planets",
    title: "Fan planets picture",
    file: "fan-planets.jpg",
    src: fanPlanets,
    alt: "An explorer writing in a logbook at the desk of a ship's bridge, with a row of planets, one of them ringed, outside the window.",
    appears: "The Planets tile on the Fan TROs page.",
    prompt: "A row of strange planets seen from a survey ship's bridge window, an explorer sketching them in a logbook, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3b({
    id: "battletech-workshop",
    title: "Workshop picture",
    file: "battletech-workshop.jpg",
    src: workshop,
    alt: "A rust-coloured walking war machine with twin guns for arms in a large workshop, one arm hanging from a crane while welders work on the shoulder.",
    appears: "The Workshop panel on the front page.",
    prompt: "4x3 ratio. Engineers lowering a massive arm onto an unfinished walking war machine with a gantry crane, welding sparks, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark / change the mech entirely... too close to others we have already used / make the mech look more like an old school Rifleman / drop the satelite dish... place a flat radar atop the cockpit section",
    note: "Made in four steps: the first prompt, then three changes, set apart here by a slash.",
  }),
  nanoBanana3b({
    id: "do-aids",
    title: "Rules and aids picture",
    file: "do-aids.jpg",
    src: doAids,
    alt: "A clipboard with a blank form, pressure gauges, dice and a folding ruler on a scratched green steel crate.",
    appears: "The Rules panel on the front page.",
    prompt: "A field technician's kit: clipboard with blank forms, gauges, dice and a folding ruler on a steel crate, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  nanoBanana3b({
    id: "do-shared-table",
    title: "Shared table picture",
    file: "do-shared-table.jpg",
    src: doSharedTable,
    alt: "Players' hands moving miniature war machines on a hexagon map, with dice, tablets and an open rulebook around it.",
    appears: "The Play together panel on the Role-playing and campaigns page.",
    prompt: "Four players' hands around a gaming table seen from above, miniatures, dice and tablets, warm lamp light, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark",
  }),
  flux2Klein({
    id: "type-mech",
    title: "'Mechs picture",
    file: "type-mech.jpg",
    src: typeMech,
    alt: "An orange and green walking war machine striding through smoke, with missile boxes on its shoulders, a clawed right hand and a heavy cannon along its left arm.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: A giant two-legged armoured robot striding through smoke, seen from low down, boxy torso with a small cockpit window, a heavy autocannon in place of the right forearm, a clawed left hand, missile box on one shoulder, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux3Klein({
    id: "type-vehicle",
    title: "Combat vehicles picture",
    file: "type-vehicle.jpg",
    src: typeVehicle,
    alt: "A heavy tracked tank with two long guns side by side in its turret, climbing a muddy ridge.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A low three-quarter view of one heavy battle tank driving over the top of a muddy ridge, its front lifted a little. It has two wide caterpillar tracks with a row of round road wheels, sloped armour plates with rivets, and one broad turret with exactly two long parallel gun barrels of the same length side by side, both pointing forward. Wet mud falls from the tracks, and deep ruts lead up the slope. Behind the tank are only low hills and a cloudy evening sky. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux2Klein({
    id: "type-support",
    title: "Support vehicles picture",
    file: "type-support.jpg",
    src: typeSupport,
    alt: "A big orange recovery truck with a crane, towing a wrecked tank along a wet mountain road.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: A huge armoured six-wheeled recovery truck with a crane towing a wrecked tank along a mountain road, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux2Klein({
    id: "type-infantry",
    title: "Infantry picture",
    file: "type-infantry.jpg",
    src: typeInfantry,
    alt: "Four soldiers in sealed armour and full helmets kneeling with rifles on either side of a huge clawed steel foot.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: Five soldiers in sealed armoured suits with closed helmets and dark mirrored visors that hide their faces, crouching with rifles behind the giant fallen steel foot of a wrecked war robot, the foot has three huge metal toes and is twice as tall as the soldiers, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux2Klein({
    id: "type-emplacement",
    title: "Buildings picture",
    file: "type-emplacement.jpg",
    src: typeEmplacement,
    alt: "A round, rust-streaked concrete bunker with a single-gun turret on a snowy cliff.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: A squat round concrete bunker half buried in a snowy cliff top, and on its flat roof one big armoured steel dome turret with a single long heavy gun barrel pointing left over the valley, narrow vision slits, snow on the ledges, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux3Klein({
    id: "type-fighter",
    title: "AeroSpace fighters picture",
    file: "type-fighter.jpg",
    src: typeFighter,
    alt: "Two angular fighters diving through storm clouds with flames behind their engines and lightning in the distance.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Two angular armoured space fighters dive side by side through dark storm clouds from the upper right toward the lower left, seen from the front and a little from the side. Each fighter has one sharp pointed nose at the front, one dark glass cockpit behind the nose, two short swept wings, two upright tail fins and two engine nozzles at the very back. Long orange flames stream only from the nozzles at the back and trail away up and to the right behind the aircraft. The noses are dark and without any light. The nearer fighter is large in the middle, and the second is smaller and well apart from it. A thin fork of lightning lights the clouds. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "type-ship",
    title: "DropShips picture",
    file: "type-ship.jpg",
    src: typeShip,
    alt: "A huge round landing ship coming down on its engines and landing legs over a dusty plain, with a long ship high in the sky.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A wide view of one enormous round spaceship, a ball-shaped steel hull as tall as a skyscraper, coming down upright to land on a dusty plain. The ball is covered in riveted armour plates with rows of tiny lit windows and a few gun turrets, four short landing legs are folded out below it, and four strong straight columns of orange flame burn from rocket nozzles under its belly and blow dust outward on the ground. High above in the pale evening sky, small and hazy, floats a second spaceship: a long, slim, dagger-shaped war spaceship with engines at its back, no masts, no funnels, clearly a spacecraft and not an ocean ship. Tiny vehicles on the plain show the scale. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux2Klein({
    id: "type-airship",
    title: "Airships picture",
    file: "type-airship.jpg",
    src: typeAirship,
    alt: "An armoured airship over a green mountain valley, with a gun at its nose and two gun pods under its hull.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: An enormous rigid zeppelin airship covered in riveted armour plates, seen from the side over a mountain valley, with four steel gun turrets hanging under its belly, each turret with twin cannon barrels pointing outward, a small bridge cabin at the front and tail fins at the back, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux3Klein({
    id: "type-vtol",
    title: "VTOLs picture",
    file: "type-vtol.jpg",
    src: typeVtol,
    alt: "A green two-seat gunship helicopter hovering low between ruined buildings, with a gun under its nose and rocket pods under its wing.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A side view of one slender armoured attack helicopter flying to the left, hovering just above a ruined street, seen in profile from slightly in front. The body is long and very thin, like a dragonfly, with flat angular armour plates. Two separate small glass canopies sit one behind the other along the top of the nose like two steps of a staircase: in the low front canopy sits one helmeted gunner, and behind it, clearly higher, a second canopy with one helmeted pilot. Behind the second canopy the engine housing rises to the rotor mast. Under the chin hangs a small round turret with one long thin gun barrel pointing left. In the middle of the body a short stub wing carries two fat round rocket pods, each with many small open tubes at the front. There is one main rotor with four long blades above the body, and a long thin tail boom with a small tail rotor at the right. The body behind the canopies is solid, closed armour, and the green paint is plain and bare. The wind of the rotor blows thick ochre dust along the ground, and broken, empty apartment buildings stand behind on the left and the right in the haze. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "type-wige",
    title: "WiGEs picture",
    file: "type-wige.jpg",
    src: typeWige,
    alt: "A rust-coloured craft with four engines on its back skimming just above a grey sea, its shadow on the water and spray behind it.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A low side view, from just above the waves, of one broad armoured aircraft flying very low and level over a grey sea, about two metres above the water. The whole craft is in the air: its flat belly is dry, and a clear, open strip of air with the far horizon showing through it separates the belly from the waves. Its long dark shadow lies on the water directly below it. The craft has a wide, flat, heavy fuselage with riveted armour plates, a small cockpit with narrow windows at the front, two short, thick, square wings, and a tall T-shaped tail at the back. Four big round jet engines sit in a row on top of the fuselage behind the cockpit. Behind the craft its wind whips up a long trail of white spray from the sea surface. The sea is grey with small waves, and the sky is pale and cloudy. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux2Klein({
    id: "type-surface-ship",
    title: "Surface ships picture",
    file: "type-surface-ship.jpg",
    src: typeSurfaceShip,
    alt: "A grey gun cruiser streaked with rust ploughing through storm waves.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: A long grey steel navy battle cruiser at sea seen from the side, sharp tall bow cutting through storm waves, two big gun turrets in front of a high bridge tower and one behind it, each turret with three barrels all firing to the right, two funnels, masts and radar, no wheels, no tank, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux2Klein({
    id: "type-submarine",
    title: "Subsurface ships picture",
    file: "type-submarine.jpg",
    src: typeSubmarine,
    alt: "A dark submarine gliding past an undersea cliff with its lights on.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: Deep underwater scene, no water surface visible, a long black military submarine fully submerged seen from the side, smooth round bow, a conning tower fin on top, propeller at the stern, two floodlights shining forward through dark green water at a rocky undersea cliff, bubbles, drifting particles, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Classic BattleTech picture was given to the tool as a guide to the painting style.",
  }),
  flux2Klein({
    id: "type-small-craft",
    title: "Small craft picture",
    file: "type-small-craft.jpg",
    src: typeSmallCraft,
    alt: "A stubby armoured spacecraft leaving a docking bay on a jet of flame, with a planet's curve below.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: A stubby armoured space shuttle leaving a lit docking bay, planet curve below, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Fan planets picture was given to the tool as a guide to the painting style.",
  }),
  flux3Klein({
    id: "type-jumpship",
    title: "JumpShips picture",
    file: "type-jumpship.jpg",
    src: typeJumpship,
    alt: "A needle-thin starship joined by thin cables to a vast round black sail, with a small distant sun.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A very wide view of deep space with one extremely long, needle-thin starship seen from the side, small in the vast darkness. The ship is a straight, slender steel spine with a sharp pointed bow at the left, a few small round modules along its length and a small engine block at its stern, and it fills only the left half of the picture. Then comes a wide gap of empty space, crossed only by many hair-thin straight cables that spread out from the stern like a long narrow cone. At the far right end of the cables hangs a vast circular sail, seen at an angle as a tall oval. The sail is pitch black all over, a flat disc of the deepest black without any shine, folds or pattern, darker than the space around it, and only its thin rim catches a line of orange light. Behind the sail glows a soft verdigris green and rust brown nebula, so the black disc stands out clearly as a silhouette. High in the upper left corner, far away from the ship, shines one tiny distant orange sun. Many fine stars fill the background. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux2Klein({
    id: "type-station",
    title: "Stations picture",
    file: "type-station.jpg",
    src: typeStation,
    alt: "A wheel-shaped space station with two docked ships above a red planet.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "Use the reference picture only for its painting style: the same oil brushwork, rust orange and verdigris green palette, weathered metal and light. Do not copy its subject, machine or composition. Paint a completely new picture: Outer space, black sky with stars: a giant ring-shaped orbital space station floating above a planet, one smooth closed ring of white and green metal modules with tiny lit windows, four thick tube corridors joining the ring to a round central hub, two small rocket-powered cargo spaceships attached at the hub, a thin red line of sunrise on the curve of the planet below, no ground, no clouds, no wagons, no room, no window frame, cinematic retro sci-fi book cover art, oil painting texture, rust orange and verdigris green palette, dramatic side light, one clear subject in the centre, uncluttered background, no text, no logo, no watermark, no signature, no paper border",
    note: "The Fan planets picture was given to the tool as a guide to the painting style.",
  }),
  flux3Klein({
    id: "type-protomech",
    title: "ProtoMechs picture",
    file: "type-protomech.jpg",
    src: typeProtomech,
    alt: "Five squat armoured machines with long arms and short legs charging through tall yellow grass.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A wide, low view across a plain of tall yellow grass, with a pack of exactly five small war machines running through it from the right to the left. Each machine is only about twice as tall as a man and is built like a crouched beast: a low hunched armoured body leaning far forward, a small wedge-shaped steel head with two dark glass eyes held low at the front, two strong backward-bent legs with clawed steel feet, and two short arms with steel claws. None of them has a gun turret or wheels. The nearest one is large in the middle, in full stride, and the other four are smaller, spread out behind it on both sides. The grass reaches up to their knees and is pushed aside, and dust and torn grass fly up behind them. Behind are low hills and a hazy ochre sky. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "type-industrialmech",
    title: "IndustrialMechs picture",
    file: "type-industrialmech.jpg",
    src: typeIndustrialmech,
    alt: "A yellow and black walking work machine in a forest, sawing through a tree with one arm and holding a log in the claw of the other.",
    appears: "The Fan units page.",
    prompt: "A low three-quarter view of one boxy two-legged work machine, as tall as a house, felling trees in a muddy logging camp. Its square steel body is painted worn yellow with broad black diagonal warning stripes, and a small cabin with a big window and one driver sits at the front. It stands on two thick jointed legs with wide flat steel feet, deep in the mud. Its right arm ends in one giant round circular saw blade with sharp teeth, which cuts into the trunk of a tall pine tree in a spray of wood chips. Its left arm ends in a heavy steel lifting claw with three curved fingers that holds one cut log. Tree stumps, stacked logs and a small wooden hut stand around it, and a misty dark pine forest rises behind under a grey morning sky. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "type-battle-armor",
    title: "Battle armor picture",
    file: "type-battle-armor.jpg",
    src: typeBattleArmor,
    alt: "Five soldiers in heavy powered armour leaping over ruined rooftops on the jets of their backpacks.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A low view from the street looking up at a squad of exactly five soldiers in bulky powered armour, leaping together off the flat rooftop edge of a ruined concrete building. Each soldier wears a thick rounded steel suit that covers the whole body, with a closed helmet with one narrow dark visor slit, big round shoulder plates, two heavy arms with steel gloves, two thick legs with broad boots and a square backpack with two small jet nozzles. A short orange flame burns from each backpack nozzle and leaves a thin trail of smoke. The five are spread out in the air in a loose diagonal line, well apart from each other, the nearest one large in the middle and the others smaller behind, with knees bent for the landing. They carry no loose guns. Behind them are broken empty buildings in the haze and a pale cloudy evening sky. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "type-conventional-fighter",
    title: "Conventional fighters picture",
    file: "type-conventional-fighter.jpg",
    src: typeConventionalFighter,
    alt: "Two green jet fighters taking off from a desert runway, one close and one farther off.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "A low side view of two rugged old jet fighters just lifting off from a dusty desert airstrip, both flying toward the left with their noses at the left. Each fighter has a thick, sturdy steel body with a blunt round nose, one glass cockpit with one pilot near the front, two broad straight wings that stick out square from the middle of the body, one upright tail fin with two small flat tail wings at the back, and one round engine nozzle at the very end of the tail on the right, with one small short orange flame. The nearer fighter is large in the middle, about one man's height above the runway, with its wheels still out. The second fighter is much smaller, clearly farther back and higher up on the right, with a wide strip of open empty sky between the two, so that they do not touch or overlap. Pale dust streams along the runway below them. There is no other fire, no smoke column and no weapon being fired. Behind are a flat desert, low red hills in the haze and a pale evening sky. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "type-warship",
    title: "WarShips picture",
    file: "type-warship.jpg",
    src: typeWarship,
    alt: "A long armoured warship above a burning planet, firing five guns down along its side.",
    appears: "The Workshop page and the Fan units page.",
    prompt: "An exact side view, in flat profile, of one colossal slab-sided armoured spaceship in orbit in black space, stretched across the picture from left to right. Its hull is one long, heavy, flat-sided steel block with thick riveted armour plates and rows of tiny lit windows. The left end is the bow, a closed blunt solid wedge of plain armour. The right end is the stern, cut off flat, and from it four long straight blue-white engine flames stream out to the right into empty space, away from the ship; the engines are hidden behind the edge of the hull, and only the flames can be seen. The flank that faces the viewer is plain armour with one straight row of six round gun turrets, and all their barrels point down to the lower left. From the ends of the barrels thin straight beams of orange light shoot away in parallel to the lower left corner. Below the ship, filling the bottom right of the picture, curves the edge of one huge dark planet covered in glowing orange fires and brown smoke clouds, with a thin bright rim of air. The rest is black space with fine stars, which reaches to all four edges of the picture. It has no masts, no funnels and no deck, and there is no water anywhere. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "rpg-mw1",
    title: "MechWarrior, First Edition picture",
    file: "rpg-mw1.jpg",
    src: rpgMw1,
    alt: "A tired young pilot with a smudged face holding a battered helmet beside a huge machine's foot.",
    appears: "The Role-playing and campaigns page.",
    prompt: "A half-length view of one young pilot standing in front of the huge steel leg of a worn war machine. The pilot has short dark tousled hair, a calm, tired face with a smear of oil on one cheek, and looks a little past the viewer. The pilot wears a padded olive cooling vest with thin flexible tubes sewn across the chest over a plain grey undershirt, and holds one large heavy round helmet with a dark visor in front of the belly with both hands, one hand on each side of it. Directly behind the pilot stands the machine's armoured leg, as thick as a tower, with a big round knee joint, rivets, scratches and peeling green paint, and beside it a dim hangar with a wide open door full of warm evening light. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "rpg-mw2",
    title: "MechWarrior, Second Edition picture",
    file: "rpg-mw2.jpg",
    src: rpgMw2,
    alt: "Four people arguing over a blank contract at a round table under a lamp, with a ship outside the window.",
    appears: "The Role-playing and campaigns page.",
    prompt: "A view into a smoky spaceport bar at night. Four hard-bitten mercenaries argue around one small round table with a single lamp hanging low above it. In the middle of the table lies one large sheet of completely blank cream paper with a pen beside it. All four wear simple, plain, worn work clothes in one colour each, smooth cloth with only buttons and seams, and their heads are bare. On the left a broad grey-bearded man in a plain brown leather jacket leans forward and points at the sheet with one finger. On the right a woman with short red hair in a plain olive wool sweater leans back with crossed arms and an angry frown. Behind the table, between them, a bald man in a plain grey coat raises one open hand as he speaks, and a young woman with dark curly hair in a plain ochre shirt rests her chin on her fist and listens. Three metal mugs stand on the table. Behind them thick blue-grey tobacco smoke drifts in front of a dim bare steel wall, and one big round window looks out on a landed round spaceship on a dark landing field with small orange lamps. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "rpg-classic",
    title: "Classic BattleTech RPG picture",
    file: "rpg-classic.jpg",
    src: rpgClassic,
    alt: "Three crew members sharing a meal at a campfire between the feet of a great machine at night.",
    appears: "The Role-playing and campaigns page.",
    prompt: "A wide evening view of three travellers sharing rations around a small campfire, beside the two gigantic steel feet of a parked war machine. On the left sits a technician in stained overalls with a tool belt, who holds out an open tin. In the middle behind the fire sits a scout in a hooded dusty cloak with binoculars around the neck, who holds a spoon and a metal bowl. On the right sits a pilot in a padded vest, with a big round helmet lying on the ground beside, who warms both hands on a metal mug. They sit on wooden crates and smile a little. Behind them the machine's two broad flat feet and thick armoured lower legs rise like towers out of the top of the picture, lit orange from below by the fire. Around them lies a dark empty plain, and the first stars stand in a deep green-blue evening sky. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "rpg-atow",
    title: "A Time of War picture",
    file: "rpg-atow.jpg",
    src: rpgAtow,
    alt: "A figure in a long coat and hat waiting in a rainy alley of coloured signs, with a searchlight behind.",
    appears: "The Role-playing and campaigns page.",
    prompt: "A tall view down a narrow city alley at night in heavy rain. In the middle one lone spy in a long dark coat with a turned-up collar and a wide-brimmed hat slips along the wall on the left, seen from the side, with one hand in the pocket and the head turned to look back over the shoulder. On the walls of the alley hang a few plain glowing panels of solid colour, orange, green and dull red, completely empty and smooth, only flat light without any marks. Behind the spy, at the far end of the alley, one strong pale searchlight beam sweeps down from above through the rain and lights the wet ground. Puddles mirror the coloured light. Pipes, fire stairs and dark windows cover the high walls, and steam rises from a grating. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux3Klein({
    id: "rpg-destiny",
    title: "MechWarrior: Destiny picture",
    file: "rpg-destiny.jpg",
    src: rpgDestiny,
    alt: "A pilot in a green helmet gripping two control sticks in a cramped, smoking cockpit.",
    appears: "The Role-playing and campaigns page.",
    prompt: "A tight close view inside the cramped cockpit of a war machine, seen from the front over the edge of the instrument panel. One pilot sits strapped into the seat and fills the picture from the waist up. The pilot wears an open-faced padded helmet and a cooling vest with thin tubes, and has a tense sweating face with narrowed eyes that look straight ahead. Each gloved hand grips one upright control stick, the left hand on the left stick and the right hand on the right stick. Red and amber warning lights on the panel below throw their glow up onto the face, and the rest of the cockpit is dark. Behind the seat are cables, pipes and riveted steel walls, and thin smoke hangs in the air. The instruments are only plain round lamps and plain dials without numbers. The whole picture is a traditional oil painting for the cover of a 1970s science fiction paperback, with thick visible brushstrokes, canvas texture and fine film grain. The palette is rust orange, verdigris green, ochre and soft grey-brown, and all metal is worn, chipped and streaked with rust. Warm light falls from one side and leaves deep, soft shadows, and the distance is loosely painted and hazy. One clear subject in the middle, calm surroundings, no writing, no lettering, no logo, no signature and no border.",
  }),
  flux2Klein({
    id: "gremlin-gr1",
    title: "Gremlin GR1 drawing",
    file: "gremlin-gr1.png",
    src: gremlinGr1,
    alt: "An ink drawing of the Gremlin running with both hands open: a hunched walking machine with legs that bend backward from the ringed hips on its torso and a large ringed laser on its back.",
    appears: "The page of the Gremlin GR1-2 among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. The gun on top is a laser: a domed glass lens with a bright glint, set back inside a round riveted hood, not a hollow barrel. Ringed coils behind it. Hands have three solid fingers and a thumb, palms facing the body, fingers curling toward the thumb. Fingertips are solid. The legs hang from the big round ringed disc at the rear of the torso: a short thigh goes down and back from the disc to the knee, then a long shin goes forward to the foot. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Gremlin's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. The cockpit windows were corrected afterwards.",
  }),
  flux2Klein({
    id: "gremlin-gr1a",
    title: "Gremlin GR1a drawing",
    file: "gremlin-gr1a.png",
    src: gremlinGr1a,
    alt: "An ink drawing of the Gremlin halted with one hand raised: a hunched walking machine with legs that bend backward from the ringed hips on its torso, a large ringed laser on its back and a small sensor pod on its shoulder.",
    appears: "The page of the Gremlin GR1a among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. The gun on top is a laser: a domed glass lens with a bright glint, set back inside a round riveted hood, not a hollow barrel. The laser is the machine's only gun. Behind the back and above the hands there is only empty white paper. Both hands have three solid fingers and a thumb curling toward each other. The legs hang from the big round ringed disc at the rear of the torso: a short thigh goes down and back from the disc to the knee, then a long shin goes forward to the foot. Rounded toe caps. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Gremlin's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. The sensor pod, for the variant's probe, is the team's idea. The cockpit windows were corrected afterwards.",
  }),
  flux2Klein({
    id: "gremlin-grb",
    title: "Gremlin GRb drawing",
    file: "gremlin-grb.png",
    src: gremlinGrb,
    alt: "An ink drawing of the Gremlin standing braced with one hand raised: a hunched walking machine with legs that bend backward from the ringed hips on its torso and a long particle cannon over its shoulder.",
    appears: "The page of the Gremlin GRb among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. The machine has exactly one gun: the long cannon that points to the right, with ringed collars and one slotted muzzle at its right end. Behind the vented box of the gun there are only two thin whip antennas and empty white paper. Both hands have three solid fingers and a thumb curling toward each other. The legs hang from the big round ringed disc at the rear of the torso: a short thigh goes down and back from the disc to the knee, then a long shin goes forward to the foot. Rounded toe caps. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Gremlin's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "hopper",
    title: "Hopper drawing",
    file: "hopper.png",
    src: hopperDrawing,
    alt: "An ink drawing of the Hopper stepping forward with one hand raised: a hunched walking machine on clawed bird legs, with a cluster of six short barrels on its back and jet nozzles under its shoulders.",
    appears: "The page of the Hopper among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A hunched walking war machine on two bird legs with clawed feet. On top of its back is exactly one gun: a cluster of six short barrels held by two rings, pointing forward. The nose has one tall narrow glass canopy. Under the shoulders hang round jet nozzles. Two hands, each with four fingers and a thumb. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Hopper's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "cricket",
    title: "Cricket drawing",
    file: "cricket.png",
    src: cricketDrawing,
    alt: "An ink drawing of the Cricket: a low, armless walking machine slung between long legs with joints high above its body, with a bubble canopy, a gun pod on each side and a missile tube under the nose.",
    appears: "The page of the Cricket among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A low walking war machine like a grasshopper: the hip struts rise to two high joints above the body, long thighs go down behind it, and the shins go forward to round three-toed feet. The body is a smooth hull with one glass bubble canopy at the front and a round grid screen on its side. No arms and no hands. Exactly one short barrel on each side pod and one round missile tube under the nose. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Snow Cheetah, on the Cricket's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "duster",
    title: "Duster drawing",
    file: "duster.png",
    src: dusterDrawing,
    alt: "An ink drawing of the Duster standing: a broad walking machine with a pointed glass head, a wide eight-sided cannon mouth for one arm and two long thin barrels for the other.",
    appears: "The page of the Duster among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A broad walking war machine. The head is a narrow pointed glass canopy with no face. The arm at the left of the picture ends in one wide short eight-sided cannon mouth. The arm at the right ends in a dark block with two thin barrels, one above the other. No hands. A round glass dome sits at the belly. Raised bands around the shins, wide flat feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Duster's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "slingshot",
    title: "Slingshot drawing",
    file: "slingshot.png",
    src: slingshotDrawing,
    alt: "An ink drawing of the Slingshot aiming one arm at the viewer: a tall walking machine with a large square launch tube on one shoulder and two short dark barrels in its chest.",
    appears: "The page of the Slingshot among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A tall walking war machine. The head is a small box with one square window and no face. Exactly one large square launch tube with a dark eight-sided mouth sits on the shoulder at the right of the picture; the other shoulder has none. Two short dark barrels in the chest. At the left of the picture is the block of four stacked bars with one round gun tube on top, seen from the front; directly under this block there is only empty white paper, all the way down to the feet. Heavy blocks at the knees and shins. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Slingshot's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Stray shapes beside the machine were erased afterwards.",
  }),
  flux2Klein({
    id: "basilisk",
    title: "Basilisk drawing",
    file: "basilisk.png",
    src: basiliskDrawing,
    alt: "An ink drawing of the Basilisk striding with one hand out: a hunched walking machine with a beak-like nose and two square boxes of six launch tubes on each side of it.",
    appears: "The page of the Basilisk among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A hunched walking war machine with a broad rounded hull and a long flat beak-like nose under a sloping glass canopy. On each side of the nose stand two square launcher boxes, one above the other, each with exactly six round tubes in two columns of three. A curved armor plate over the shoulder at the left of the picture. A crossed brace on the front of each shin, wide flat feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Basilisk's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "chiron",
    title: "Chiron drawing",
    file: "chiron.png",
    src: chironDrawing,
    alt: "An ink drawing of the Chiron crouching on clawed bird legs: a walking machine with a sloping glass cab, a large eight-sided gun mouth on one side of it and a round lens on the other.",
    appears: "The page of the Chiron among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A crouching walking war machine on two bird legs with three-clawed feet. A cab with sloping glass and a long blunt chin forms the head. Exactly one large eight-sided gun mouth at the left of the cab, and one round lens on the box at the right of the cab. One small flat dish and two short rods on top. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Chiron's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Stray marks were erased afterwards.",
  }),
  flux2Klein({
    id: "outlander",
    title: "Outlander drawing",
    file: "outlander.png",
    src: outlanderDrawing,
    alt: "An ink drawing of the Outlander walking, seen from its side: a lean machine with a tall back pack, one fist closed round the shaft of a raised hatchet with its blade forward.",
    appears: "The page of the Outlander among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. The hatchet stands upright, high above the machine; its short shaft runs down through the one closed block fist in front of the hood, and its wide flat blade at the top points to the right. The low arm at the right of the picture is empty and touches nothing. All parts are hard angular metal blocks. The head is a plain closed angular block, half hidden behind the fist. Two short thin rods on the back pack, a cross on the round shoulder disc, two-toed feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Outlander's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "lunis",
    title: "Lunis drawing",
    file: "lunis.png",
    src: lunisDrawing,
    alt: "An ink drawing of the Lunis: a low tracked tank with long sloping fenders, one very thick short cannon in the turret and two boxes of six launch tubes on the front deck.",
    appears: "The page of the Lunis among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A low heavy tracked tank with long sloping front fenders. The turret has exactly one very thick short cannon with a round mouth, and on top of the turret one small gun, one flat plate and one thin rod aerial. Two boxes with six round tubes each on the front deck, two short barrels in the front plate below them, and two long tanks lying on the rear deck. No crew. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Lunis's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "half-cat",
    title: "Half-Cat drawing",
    file: "half-cat.png",
    src: halfCatDrawing,
    alt: "An ink drawing of the Half-Cat: an armless walking machine on clawed bird legs, with a glass bubble nose and a big square missile box with open hatches on each shoulder.",
    appears: "The page of the Half-Cat among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A walking war machine on two bird legs with three-clawed feet. The body is a flat wedge with one smooth glass bubble for a nose. On each shoulder sits one big square box; its two hatches are open, and behind each hatch are exactly five round tubes. Exactly one thin gun barrel beside the glass nose. No arms and no hands. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Half-Cat's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "roadrunner",
    title: "RoadRunner drawing",
    file: "roadrunner.png",
    src: roadrunnerDrawing,
    alt: "An ink drawing of the RoadRunner running: an armless machine built like a jet fighter, with a long needle nose, two long bird legs and a fat round gun pod on its shoulder.",
    appears: "The page of the RoadRunner among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A running war machine built like a jet fighter on two long bird legs. A long smooth needle nose, a low glass canopy with a hoop frame, a slatted intake on the side, and a big round hub at the hip. Exactly one fat round gun pod on the near shoulder and two thin tubes, one above the other, on the far shoulder. Broad flat feet with two blunt toes. No arms, no hands and no wings. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the RoadRunner's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Stray marks were erased afterwards.",
  }),
  flux2Klein({
    id: "cockroach",
    title: "Cockroach drawing",
    file: "cockroach.png",
    src: cockroachDrawing,
    alt: "An ink drawing of the Cockroach: a low machine on four long insect legs, with a square window under a lamp bar and a barred grille between two curved shields.",
    appears: "The page of the Cockroach among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A low walking war machine with exactly four long legs like an insect; each leg rises to a high knee and comes down to a pointed foot. The body has a sloped hood, one square window under a long lamp bar, two small gun barrels on the hood, a barred grille on the snout and one curved shield on each side of the snout. Two short round tubes, one above the other, beside the window. No arms and no hands. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Cockroach's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "switch-blade",
    title: "Switch Blade drawing",
    file: "switch-blade.png",
    src: switchBladeDrawing,
    alt: "An ink drawing of the Switch Blade: a six-wheeled armored truck with a sloping hood, a winch at the front and two gun barrels side by side in a small turret on the cab.",
    appears: "The page of the Switch Blade among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A six-wheeled armored truck with big lugged tires: exactly three wheels on the near side. A long sloping hood, a winch drum between the front fenders, a small cab with two narrow windows, and a small turret on the roof with exactly two gun barrels side by side and two thin rod aerials. No crew. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Switch Blade's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Stray marks were erased afterwards.",
  }),
  flux2Klein({
    id: "omen",
    title: "Omen drawing",
    file: "omen.png",
    src: omenDrawing,
    alt: "An ink drawing of the Omen stepping forward: a broad, headless walking machine with a cockpit window low in its belly, riveted plates down its chest and a thick five-barrelled cannon for a right arm.",
    appears: "The page of the Omen among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. The one round gun drum sits close beside the body, under the shoulder cover, and faces the viewer: five short round barrels in one ring round a small hub, all the same length, ending where they end in the picture. Left of the drum there is only empty white paper. The low arm at the right of the picture is empty. All parts are hard metal blocks. Three riveted plates down the middle of the body, one low window of three panes, two short beaded rods on top, two big round drums at the hips, riveted box shins, feet with two long toes. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Omen's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "cetan",
    title: "Cetan drawing",
    file: "cetan.png",
    src: cetanDrawing,
    alt: "An ink drawing of the Cetan sprinting on bird legs: a hunched machine with an egg-shaped body, a wide particle cannon on one shoulder and a ring of six laser barrels on the other.",
    appears: "The page of the Cetan among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A hunched running war machine on two bird legs with three-pointed feet. The body is a faceted egg with one tall narrow window at the front. On top of the body sit exactly two guns side by side: at the left one wide round barrel with a cone inside, at the right a ring of six thin barrels. One short thin barrel on top of the forearm at the left. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Cetan's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Stray marks were erased afterwards.",
  }),
  flux2Klein({
    id: "hotei",
    title: "Hotei drawing",
    file: "hotei.png",
    src: hoteiDrawing,
    alt: "An ink drawing of the Hotei braced wide: a low machine with a flat body slung between two thick legs, and four thin laser barrels and one thicker one on its back.",
    appears: "The page of the Hotei among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A low wide walking war machine: a flat broad body slung between two thick legs that stand far apart. The cockpit has sloping glass and juts forward. On top of the body sit exactly two guns side by side: at the left four thin barrels in two rows of two, at the right one thicker barrel. Tall square blocks over the hips, round calves, split feet, one thin rod aerial. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Hotei's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Two extra aerials were erased afterwards.",
  }),
  flux2Klein({
    id: "vanth",
    title: "Vanth drawing",
    file: "vanth.png",
    src: vanthDrawing,
    alt: "An ink drawing of the Vanth walking: a barrel-chested machine with a flat pointed hood across its shoulders, a particle cannon for one arm and two lasers above an autocannon for the other.",
    appears: "The page of the Vanth among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A tall walking war machine with a barrel chest and no neck: a flat pointed hood lies across the shoulders, with sloping glass at the front and one spike at the back. Big round ball shoulders. The arm at the left ends in two short barrels side by side above one long thin barrel. The arm at the right ends in one wide round barrel with a cone inside. Tall pointed blades on the shins, broad flat feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Vanth's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "sidekick",
    title: "Sidekick drawing",
    file: "sidekick.png",
    src: sidekickDrawing,
    alt: "An ink drawing of the Sidekick aiming one arm: a tall machine with an eight-sided trunk, a tapering glass cab for a head, five missile tubes in its chest and a comb-shaped aerial on one shoulder.",
    appears: "The page of the Sidekick among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A tall walking war machine with an eight-sided trunk; the head is a tapering cab with three sloping windows and no face. At the left of the chest is one square plate with exactly five round tubes, like the five on a die. Exactly one short barrel sticks out low in the middle of the trunk. The arm at the right carries two thin barrels side by side. A small comb-shaped aerial on the shoulder at the right. A flared pointed collar round the hips, tall pointed blades on the shins, broad flat feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Sidekick's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein({
    id: "scythe",
    title: "Scythe drawing",
    file: "scythe.png",
    src: scytheDrawing,
    alt: "An ink drawing of the Scythe stalking forward: a square-chested machine with a round visored head, two tall curved horns behind it and four missile tubes across the chest.",
    appears: "The page of the Scythe among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A walking war machine with a square chest. The head is a smooth round helmet with a glass visor split by one upright bar, no face. Two tall curved horns rise behind the shoulders. Across the top of the chest are exactly four round tubes, two on each side, and below them one square grille. The arm at the left ends in one thin barrel with one small nozzle under it. The arm at the right ends in two thin barrels side by side with one small nozzle under them. Round knees, feet with two blunt toes. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Scythe's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink. Four small shadows drawn as circles were erased afterwards.",
  }),
  flux2Klein({
    id: "sustinere",
    title: "Sustinere drawing",
    file: "sustinere.png",
    src: sustinereDrawing,
    alt: "An ink drawing of the Sustinere: a long, low tracked troop carrier with a faceted glass nose, hatches along its roof, a laser on top and twin machine guns in a ball on its side.",
    appears: "The page of the Sustinere among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. A long low tracked troop carrier. The front is one faceted glass nose with a band round its middle. Two flat fenders slope down in front of the tracks. Along the side of the roof are three square hatches. On the roof is exactly one small mount with one barrel. One ball with two thin barrels on the side, and one thin barrel at each side of the glass nose. Seven round road wheels on the near side, one thin rod aerial at the back. No crew. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Sustinere's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "jonkers",
    title: "Jonkers drawing",
    file: "jonkers.png",
    src: jonkersDrawing,
    alt: "An ink drawing of the Jonkers walking: a barrel-chested machine with a round dome for a head, two long barrels raised on its right arm and one thick barrel for a left arm.",
    appears: "The page of the Jonkers among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A tall walking war machine with a deep keg-shaped chest. A round glass bubble is the head. In the middle of the chest is one flat round disc and below it a strip with short dark slots; it is a plate, not a gun. A flat pointed plate runs round the hips. The arm at the left is raised straight up and ends in exactly two thin barrels close together. The arm at the right is raised and ends in exactly one thick barrel. Round knees, long flat feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Jonkers's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "keres",
    title: "Keres drawing",
    file: "keres.png",
    src: keresDrawing,
    alt: "An ink drawing of the Keres stepping past: a tall faceted body with a pointed, horned head, one barrel on the right arm and three on the left.",
    appears: "The page of the Keres among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A slim running war machine with an egg-shaped faceted trunk and a long dark panel down its front. The head is a sloping glass cab with a peak. Two flat swept-back blades behind it. The arm at the left ends in exactly one barrel. The arm at the right ends in two short barrels side by side above one longer thin barrel. Square plates over the knees, feet with two blunt toes. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Keres's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "stenner",
    title: "Stenner drawing",
    file: "stenner.png",
    src: stennerDrawing,
    alt: "An ink drawing of the Stenner walking on lean legs: a round body with a big cannon in its belly and a long barrel over each closed hand.",
    appears: "The page of the Stenner among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A walking war machine with a long wedge-shaped body like an aircraft, a long sloping window at its nose and a bent pipe arch over its back. Exactly one very big round gun with a cone inside sits under the nose. Each forearm is a round sleeve with one thin barrel on top of it. Egg-shaped shins, feet with two blunt toes. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Stenner's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "lineman",
    title: "Lineman drawing",
    file: "lineman.png",
    src: linemanDrawing,
    alt: "An ink drawing of the Lineman standing guard: a square machine with a wedge head, a column of twelve missile tubes, a wide cannon in its chest and a heavy gun on each arm.",
    appears: "The page of the Lineman among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A tall heavy walking war machine made of upright slabs. A small pointed glass cab is the head, with exactly one short barrel beside it. At the left of the chest are three square frames one above the other, each with exactly four round tubes. A faceted shield covers the breast, and below it is exactly one big round gun with a cone inside. The arm at the left has one barrel under the forearm. The arm at the right is one very wide six-sided gun barrel. Banded square shins, wide flat feet. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Lineman's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "pagan",
    title: "Pagan drawing",
    file: "pagan.png",
    src: paganDrawing,
    alt: "An ink drawing of the Pagan stalking on two long legs: a flat wedge body with a cannon and a six-tube missile box on top and a gun on each arm.",
    appears: "The page of the Pagan among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A low wide walking war machine with a flat arrow-shaped body and a small sloping window near the nose. On its back sit one square box with two columns of three round openings at the left, and exactly one long thick barrel beside it. The arm at the left ends in exactly one wide round gun with a cone inside. The arm at the right carries exactly two thin barrels. A round drum across the hips, thin legs with round knees, feet splayed like tents. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Pagan's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "fly-swatter",
    title: "Fly Swatter drawing",
    file: "fly-swatter.png",
    src: flySwatterDrawing,
    alt: "An ink drawing of the Fly Swatter: a tank turret with bundled barrels on four jointed legs with round feet.",
    appears: "The page of the Fly Swatter among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A four-legged war machine: a tank hull with a long sloping front and a tank turret on top, standing on four spider legs. Each leg ends in a round domed pad. In the turret is exactly one gun of four long dark barrels bundled together, and above it exactly two short thick barrels side by side. On the turret roof stand one square box with slots and one open square hood. A thick round roller hangs under the front of the hull. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: BeerRunner, on the Fly Swatter's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "grainger",
    title: "Grainger drawing",
    file: "grainger.png",
    src: graingerDrawing,
    alt: "An ink drawing of the Grainger hovertank: an angular hull on a skirt, a cannon turret at the back and a ball turret with four thin barrels at the bow.",
    appears: "The page of the Grainger among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A hovering tank: a cabin with sloping sides on a thick faceted air skirt, no wheels, no tracks. On the sloping front are one round ball with exactly two thin barrels and one square window. At the back sits a flat wedge turret with exactly one thick gun barrel. One round fan drum on the side, two dark windows, bent handrails on the roof. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Brian/Perrin42, on the Grainger's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "serpent",
    title: "Serpent drawing",
    file: "serpent.png",
    src: serpentDrawing,
    alt: "An ink drawing of the Serpent SPT-1SW: a round-bodied machine with a flat waist plate and a wide-mouthed cannon under each forearm.",
    appears: "The page of the Serpent among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A stocky walking war machine with a wide smooth shell of a torso that bulges forward over the waist. A low head with one wide sloping window sits on top, three short fins stand behind it. Flat wing-like shoulder plates. One small square plate low in the middle of the chest. Thick blocky legs on plain wedge feet. Under the forearm at the left is exactly one wide round barrel, and under the forearm at the right exactly one wide round barrel. One very thin short barrel beside the window. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Serpent's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "serpent-b",
    title: "Serpent B drawing",
    file: "serpent-b.png",
    src: serpentBDrawing,
    alt: "An ink drawing of the Serpent in configuration B: a ring of missile tubes around each fist and one laser in the belly.",
    appears: "The page of the Serpent B among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A stocky walking war machine with a wide smooth shell of a torso that bulges forward over the waist. A low head with one wide sloping window sits on top, three short fins stand behind it. Flat wing-like shoulder plates. One small square plate low in the middle of the chest. Thick blocky legs on plain wedge feet. Each arm ends in one big round drum with a ring of fifteen small round tubes on its face. Exactly one short thin barrel sticks out low in the middle of the chest. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Serpent B's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "serpent-c",
    title: "Serpent C drawing",
    file: "serpent-c.png",
    src: serpentCDrawing,
    alt: "An ink drawing of the Serpent in configuration C: one huge cannon in place of the right forearm and three thin barrels under the left.",
    appears: "The page of the Serpent C among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A stocky walking war machine with a wide smooth shell of a torso that bulges forward over the waist. A low head with one wide sloping window sits on top, three short fins stand behind it. Flat wing-like shoulder plates. One small square plate low in the middle of the chest. Thick blocky legs on plain wedge feet. The arm at the left is one huge gun: a square block with exactly one very wide eight-sided barrel. The forearm at the right has exactly three thin barrels side by side under it. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Serpent C's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "serpent-d",
    title: "Serpent D drawing",
    file: "serpent-d.png",
    src: serpentDDrawing,
    alt: "An ink drawing of the Serpent in configuration D: a long barrel under each forearm, one in the belly and one beside the head.",
    appears: "The page of the Serpent D among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A stocky walking war machine with a wide smooth shell of a torso that bulges forward over the waist. A low head with one wide sloping window sits on top, three short fins stand behind it. Flat wing-like shoulder plates. One small square plate low in the middle of the chest. Thick blocky legs on plain wedge feet. Under each forearm is exactly one long thin barrel. Exactly one thicker barrel sticks out low in the middle of the chest. One small short barrel beside the window. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Serpent D's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
  flux2Klein27({
    id: "serpent-e",
    title: "Serpent E drawing",
    file: "serpent-e.png",
    src: serpentEDrawing,
    alt: "An ink drawing of the Serpent in configuration E: a large missile box of sixteen tubes for a right arm and four thin barrels under the left.",
    appears: "The page of the Serpent E among the fan units.",
    prompt: "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page. A stocky walking war machine with a wide smooth shell of a torso that bulges forward over the waist. A low head with one wide sloping window sits on top, three short fins stand behind it. Flat wing-like shoulder plates. One small square plate low in the middle of the chest. Thick blocky legs on plain wedge feet. The arm at the left is one big square box, its face filled with four rows of four round tubes. The forearm at the right has exactly four thin barrels under it. One very thin short barrel beside the window. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.",
    note: "Idea and original design: Perrin42, on the Serpent E's page in the DropShipCommand Tech Readout. The team built its own 3D model of it in a new pose, and the tool turned a view of that model into ink.",
  }),
];

const BY_ID = new Map(BATTLETECH_IMAGES.map((image) => [image.id, image]));

/** An entry of the list, with its `src` (every picture in this folder has one). */
export function battletechImage(id: string): ImageCredit & { src: string } {
  const image = BY_ID.get(id);
  if (image?.src === undefined) throw new Error(`The BattleTech image list has no picture "${id}"`);
  return { ...image, src: image.src };
}
