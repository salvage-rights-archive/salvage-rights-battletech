// Forces from topics of battletech.com's fan boards: who they are, what they fought and what they field. The owner read each topic by hand (AGENTS.md), so each
// entry has the day, and its wording is ours. Where a topic changes a roster several times, the last one is here.
import type { SiteScenario } from "./site-scenarios";

const topic = (id: number): string => `https://www.battletech.com/forums/index.php/topic,${String(id)}.0.html`;
const WIECZOREK = { site: "battletech_forum", maker: "ANS Kamas P81", readOn: "2026-12-29", url: topic(79273), force: true } as const;
const GOBLIN: readonly [string, string] = ["Dark Age Goblins", topic(79344)];
const FERRET: readonly [string, string] = ["The scout Ferret", topic(79430)];

export const FORUM_FORCES: readonly SiteScenario[] = [
  {
    ...WIECZOREK, id: "forum-wieczoreks-archers", name: "Wieczorek's Archers", line: "A Lyran mercenary command of 3006 whose 'Mechs are all Archers, nine of them with twin Thumpers.",
    pages: [["Thumper Artillery Cannon Archer, by Daryk", topic(72633)], FERRET],
    units: [["the cannon Archers of Daryk", "forum-arc-ltac"], ["the scout Ferret", "forum-ferret-artillery-scout"]],
    ours: "The maker rebuilt this command several times. These are the last rosters for 3006 and 3016 and the last history. The history dates Mirage's birth to 1 November 2980; the character sheet made her older, and the maker then moved it to 2977. The ARC-2ST2 and ARC-2S-LTC-A are designs from the forum, and the topic gives no full sheet for them.",
    parts: [
      ["Mirage Wieczorek", "Her parents, Julius and Irina, came from a noble family of Zoetermeer but served in the 12th Star Guards, he as a technician and she as a MechWarrior. Mirage joined the regiment in 2998. She has a gift for old records, designs her own 'Mech changes, and has a taste for tobacco."],
      ["How it began", "In 3004 she found traces of a Star League base on Zoetermeer, home of the 164th Mechanized Infantry Division until it left with Kerensky. She dug it out in 3005. There was little of value in it but the way to a lost Diplass factory on Erdvynn, in the old Rim Worlds. In 3006 she brought about 40 unfinished Archers from there to Coventry and gave 18 of them, with some Firestarter parts, for the finishing of the other 22. The 4th Regulan Hussars raided Coventry while she was there. That was the Archers' first battle, and New Kyoto became their base."],
      ["3006: battalion command", "Command team: 2 ARC-2S Archers. Two artillery lances, each of 3 ARC-2ST2 Archers and 1 ARC-2S to guard them. Aero lance: 2 EGL-R6 Eagles."],
      ["3006: Alpha and Beta Companies", "Each has 6 ARC-2S Archers (a command team and a fire support lance), a lance of Goblins and a foot platoon with automatic rifles. The Goblins are 2 with LRMs and 2 with SRMs."],
      ["3006: Gamma and Delta Companies", "Gamma flies 6 Warrior H-7s, 2 Ferrets that spot for the artillery and 6 cargo Ferrets. Delta carries the supplies: 3 Uni CargoMechs and 9 flatbed trucks."],
      ["3007 to 3009", "The Archers join the failed invasion of Rochelle and meet Snord's Irregulars as enemies. Within the year the Irregulars change sides and both defend New Kyoto together; a friendly rivalry follows. In 3009 both fight on Alula Australis, the Archers in support of the 19th Lyran Guards."],
      ["3011 to 3015", "On Dieudonne in 3011 they strike the Jarvis Flight Militia from behind and free the encircled Irregulars. In 3012 they cover the evacuation of Callison. In 3014 one lance gets Long Tom Cannons to test: heavy, hot and not liked. During the Marik civil war they raid League supply dumps, and end with the taking of Ford."],
      ["3016 to 3020", "Beta Regiment of Wolf's Dragoons raids New Kyoto in 3016, and the Archers save the RAMTech laser works at Hitihito by shelling the Dragoons' DropShips. In 3019 they steal Guillotines from the Irian factory on Angell II. In 3020 they shell the defenders of McAffe while the Irregulars walk through the sea behind them. Late that year they help to take Alexandria, with heavy losses."],
      ["3016: Viper Battalion, which goes to war", "Command lance: 4 ARC-2S. Alpha Company: 14 ARC-2S. Bravo Company: a command team of 2 ARC-2S, then three lances of 1 ARC-2S and 3 ARC-2ST2. Angel Company: 4 Eagles and 2 Lightnings. Its 32 'Mechs and 6 fighters about fill an Overlord."],
      ["3016: Cobra Battalion, which guards the base", "Command lance: 4 Goblins. Charlie: 2 Goblins and three lances of 2 LRM and 2 SRM Goblins. Delta: four foot platoons. Echo: 6 Partisans, 4 LRM Carriers and 4 Mobile Long Toms. Foxtrot: 6 Warrior H-7s and 8 spotter Ferrets."],
      ["3016: Rattler Battalion, the supply train", "12 Uni CargoMechs and 24 flatbed trucks."],
      ["3021 to 3028", "The Archers grow to a reinforced regiment. On Phecda in 3024 they pretend to leave on a treasure hunt, hide under water at the purification plant, and finish the League force that comes to blow it up. In 3027 they move to the Combine border and see Zoetermeer again; in 3028 they fight on Harvest and then hold Mozirje."],
      ["3030 to 3039", "In 3030 ten double heat sinks make the Long Tom Cannon Archer, the ARC-2S-LTC-A, a useful 'Mech at last, with lasers beside the gun. In 3034 the command goes home to New Kyoto. In 3039 it helps to turn the League's attack on Callison into a rout."],
      ["Its end", "In the 3050s Clan Jade Falcon destroys the Archers in the defense of Zoetermeer. A few of the family get away on an old freighter."],
      ["Mirage in A Time of War", "Daryk built her as a character of 29, in 3006: independent mercenary, born and raised a mercenary's child, military academy with officer training and a scientist's year, a tour of duty, then an explorer. Skills at 5: Gunnery/'Mech and Martial Arts. At 4: Piloting/'Mech, Career/Soldier, Navigation/Ground, Sensor Operations, German, Star League History, Computers and Investigation. At 3: Leadership and Perception. She holds a captain's rank, owns a custom Archer, and has good connections. Against her: a fear of fire, an old enemy in a Marik unit, shyness, a poor purse and tobacco."],
    ],
  },
  {
    ...WIECZOREK, id: "forum-kampfgruppe-wieczorek", name: "Kampfgruppe Wieczorek", line: "Artillery Archers for hire to the Tamar Pact in 3151 to 3153, led by the founder's namesake.",
    pages: [GOBLIN, FERRET, ["Tracked Heavy 'Mech Recovery Vehicle", topic(79436)]],
    units: [["the Goblins", "forum-goblin-isv-wieczorek"], ["the scout Ferret", "forum-ferret-artillery-scout"], ["the tracked recovery vehicle", "forum-heavy-recovery-tracked"]],
    ours: "This is the roster for the start of 3153, which the maker called about finished. The \"Wieczorek\" Archers and Goblins are the maker's own refits. The Goblins are among the Fan units; for these Archers the topic gives weapons but no full sheets. Four of the platoons are among the Fan units: the two armed with the Largo, the Rangers and the jump infantry of an earlier roster.",
    parts: [
      ["Mirage Wieczorek", "Born in 3124, heiress to the family's business on Carlisle, she was raised on a granduncle's stories of the old Archers and named for their founder. She was a cadet at the Nagelring when Clan Wolf and Clan Jade Falcon fought over Tharkad, and served there as a foot soldier; an inferno barrage left her with a fear of fire, and she saw what artillery does to Clan troops. She graduated in 3143 and served in the 15th and later the 26th Arcturan Guards, under Sarah Regis."],
      ["How it began", "A limousine explosion late in 3150 killed most of her family. In 3151 she sold much of what she inherited, had her artillery Archers built by Bowie Industries on Carlisle, and hired crews on Galatea. Regis now led a new Tamar Pact, and Mirage signed on as support for the 21st Centauri Lancers. The first battle, on Pandora against the Jade Falcons, was won, and the Kampfgruppe stayed as its garrison. It calls itself the Krazy Ws."],
      ["What she wants", "She hates the Falcons, distrusts the Wolves and trades with the Sea Foxes. She draws, studies history, worries about the Horses and the Bears, and means to free Zoetermeer one day. Her 'Mech is called Wehrwolf."],
      ["Alpha Battery", "Two artillery lances, each of 3 refitted ARC-5W Archers and a Rifleman IIC against aircraft; Mirage's own Archer is in the first. A third has 3 ARC-5WA Archers with Clan Arrow IV launchers and a Rifleman IIC. A lance of 4 Goblins guards them."],
      ["Bravo Company", "6 Goblins and two motorized platoons with DSK Largo submachine guns. The tank crews are the best that the Kampfgruppe has."],
      ["Charlie Company", "14 squads of foot infantry with the Largo, and 4 Chaparral missile tanks, also refitted to Clan Arrow IV."],
      ["Delta Company", "4 Ferrets with recon cameras, and four Ranger platoons: three two-man teams each, with jump packs, sneak suits and L5L sniper lasers. They find the targets."],
      ["Mike and Sierra Companies", "Mike is 4 squads of Infiltrator Mk II (Marine) battle armor, for the ships. Sierra has 8 Heavy Tracked APCs, 2 Buffel VIII engineering vehicles, a Uni CargoMech and 2 squads of combat engineers."],
      ["Ships", "A Mule DropShip, which carries freight for pay while the unit is in garrison, and a Scout JumpShip."],
      ["The refits", "Goblin: Clan large pulse laser, LRM 10, SRM 6, two machine guns, an anti-missile system and 9 tons of ferro-fibrous armor. Archer: beside its artillery, four Clan SRM 6s, two LRM 10s and 11 tons of ferro-fibrous armor; all but Mirage's also have two ER medium lasers."],
      ["How it fights", "Rangers and Ferrets spot, the Archers fire from behind the next hill and move on, and the Goblins and Riflemen kill whatever comes looking for them."],
    ],
  },
  {
    ...WIECZOREK, id: "forum-new-kyoto-militia", name: "New Kyoto Militia", line: "Brigades of wheeled tanks that guard a Lyran world with a laser factory.",
    ours: "The maker found New Kyoto too populous for this force and went on to the Wyatt Militia, which has an entry of its own. The Hund (30 tons, carries infantry), Teufelshund (medium), Höllenhund and Eisenhund are the maker's own families of tanks; their figures are in topics of their own. The totals here are our count of the roster: the maker's list has 106 vehicles for the regiment.",
    parts: [
      ["The militia", "New Kyoto builds its own wheeled tanks, first for its own defense and then for sale. Three armored cavalry regiments of four battalions make a brigade, with battalions of aircraft, engineers, scouts and heavy artillery. Each regiment has 112 vehicles and 336 infantry."],
      ["Regiment: A Company", "2 Hund (Command), 4 Hund (AAA), 3 Höllenhund (AC/10), 1 Höllenhund (AC/20) and a staff platoon."],
      ["Regiment: 1st, 2nd and 3rd Battalions", "Each has a headquarters company of 1 Hund (Command), 1 Hund (IFV), 4 Teufelshund (LRM) and a staff platoon. Its two line companies each have 3 Teufelshund (Laser), 1 Teufelshund (AC/20), 3 Hund (IFV), 1 Hund (AAA) and a foot platoon."],
      ["Regiment: 4th Battalion", "A headquarters company as above. A heavy company of 11 Höllenhund (AC/10), 3 Höllenhund (AC/20) and 2 Teufelshund (LRM). A battery of 8 Höllenhund (Sniper) with 1 Hund (Command), 1 Hund (IFV), 3 Höllenhund (AC/10), 1 Höllenhund (AC/20) and a foot platoon."],
      ["Brigade: aviation battalion", "Four companies: 18 Warrior H-7s, 24 Ferrets and 14 Karnovs."],
      ["Brigade: engineers and scouts", "Engineers: 1 Hund (Command), 7 Hund (IFV), 2 Hund (AAA), 4 Teufelshund (AC/20), 8 Höllenhund (CE/RV), two engineer platoons and a staff platoon. Scouts: 1 Hund (Command), 1 Hund (IFV), 4 Teufelshund (LRM), 16 Hund (Scout), four foot platoons and a staff platoon."],
      ["Brigade: heavy artillery", "Two batteries, each of 6 Eisenhund with Long Toms, 2 Höllenhund (AC/20), 4 Hund (IFV) and a foot platoon. Their headquarters has 1 Hund (Command), 2 Hund (IFV), 1 Eisenhund (CE/RV), 4 Höllenhund (AC/10), 4 Höllenhund with Long Tom Cannons and a staff platoon."],
      ["After the FedCom Civil War", "The same regiment with new tanks: Arrow IV Höllenhunds take the place of the LRM tanks, Teufelshunds carry LB 10-X cannons or multi-missile launchers, and every heavy lance has 2 Höllenhund with Gauss rifles and 2 with LB 10-Xs. The fire support team of the heavy company becomes 4 Höllenhund with Long Tom Cannons. TAG and CASE are common."],
    ],
  },
  {
    ...WIECZOREK, id: "forum-wyatt-militia", name: "Wyatt Militia", line: "8,226 militia soldiers of 3007 with official tanks only, who guard an Archer factory.",
    ours: "The maker works out Wyatt's population, about 15 million, as a guess of their own; no book gives it. Up to 36 fighters were planned and never settled: the maker thought of Lucifers, Eagles and Chippewas.",
    parts: [
      ["Wyatt", "A desert world of strange rocks, settled in 2271, with few people and one thing worth a raid: its 'Mech factory. So it keeps more soldiers than a world its size should, 0.6% of its people counting the support troops."],
      ["General Fifi McAfee", "The commander is a tall, bald, muscular man, seldom without his scarf and cigar. He rarely makes a speech without calling for heroes from among the people, and he wants them in the militia's uniform. Mirage Wieczorek likes the scarf, and steals the cigars."],
      ["The whole force", "One armored cavalry brigade of 2,806, and two infantry brigades of 2,710. Each brigade is three regiments and a battalion of artillery."],
      ["Cavalry regiment: 1st and 2nd Battalions", "Command lance: 2 Bulldogs and 2 Bulldogs (LRM). Two medium companies, each of 2 Bulldogs, 4 Goblins, 2 Goblins (LRM), 2 Goblins (SRM) and two foot platoons. One light company of 10 Packrats and two foot platoons."],
      ["Cavalry regiment: 3rd Battalion", "Hovercraft. Command lance: 2 Scimitars and 2 Saracens. Three companies, each of 8 Pegasus, 3 Saracens and 3 Saladins (Armor)."],
      ["Cavalry regiment: 4th Battalion", "Command lance: 4 Goblins with a foot platoon. A heavy company of 11 Bulldogs and 3 Bulldogs (LRM). An aviation company of 10 Warrior H-7s and 4 cargo Ferrets. One battery."],
      ["A battery", "6 Long Tom vehicles, 4 Bulldogs and 4 LRM Carriers. Each brigade also has an artillery battalion: three of these batteries and a command lance of 4 Goblins with a foot platoon."],
      ["Infantry regiment", "828 soldiers. 1st and 2nd Battalions: a company of 12 Packrats, two motorized companies and a foot company, which rides in the Packrats. 3rd Battalion: three foot companies and an aviation company of 6 Karnovs, which carry them, and 6 Warrior H-7s."],
    ],
  },
];
