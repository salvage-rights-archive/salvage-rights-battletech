// Battles and campaigns from topics of battletech.com's fan boards. No program reads that forum: the owner opened each topic by hand and gave us what it says
// (AGENTS.md), so each entry has the day, and its wording is ours.
import type { SiteScenario } from "./site-scenarios";

const FORUM = "battletech_forum";
const topic = (id: number): string => `https://www.battletech.com/forums/index.php/topic,${String(id)}.0.html`;
const CHALLENGE = topic(87650);
const READ = "2026-12-29";

export const FORUM_SCENARIOS: readonly SiteScenario[] = [
  {
    id: "forum-ciampino", site: FORUM, maker: "AlphaMirage", readOn: READ, name: "Civil war at Ciampino", line: "Five battles in space between the inner worlds and the outer moons of one Lyran system.", url: CHALLENGE,
    ours: "The maker calls it a campaign track and gives it no title, so the name is ours. It gives no map sizes, turn limits or Battle Values, and says of no scenario which comes next: play them in order and agree on the rest. The system is among the Fan planets and the Fury among the Fan units.",
    parts: [
      ["The campaign", "The Interiore, the inner worlds of Ciampino, and the Esterna, its outer moons, have been near civil war since 3142. The Interiore must guard the C.O.T.U.S. cageworks, so what it can send out is about equal to what the Esterna has. In the domes of Guadagnolo the Esterna has secretly built the Venezia, a pocket battlecruiser on the hull of a Behemoth, with sub-capital guns."],
      ["Rules for all five", "Use rolling maps, centered on the main objective, so that fuel and speed matter. The base skills are gunnery 5 and piloting 4. JumpShips and C.O.T.U.S. may be boarded and taken, never destroyed."],
      ["What both sides fly", "Fighters: Cheetah F-13 (25 tons, four ER medium lasers and a recon camera), Sternensturm (40 tons, 10 tons of pods), Morgenstern (70 tons, 31 tons of pods) and Eisensturm (95 tons, 46 tons of pods). Small craft: S-7A bus, Condotierre and K-1 dropshuttle. DropShips: any Union or Leopard, the Fury Fast Boarding Craft and the Gazelle."],
      ["1. Turncoat Satellite", "The Interiore has spy satellites around Campagna, and the Esterna wants one of them. Esterna: a squadron of medium fighters, a Leopard CV and a Hoshiryokou light tug. Interiore: a squadron of medium fighters and a Leopard CV. The Interiore wins if it puts the enemy fighters out of the fight. The Esterna wins if it loads the satellite aboard, or gets engineers to it who reprogram it. If it is reprogrammed and then shot down, that is a partial win."],
      ["2. Sardinia Station", "The Esterna raids from this station, and the Interiore wants it whole. Interiore: a Fury, four fighter squadrons, marines, boarding craft, two Union CVs and an Avenger. Esterna: an Achilles, an Avenger, five fighter squadrons, a Leopard CV and a Union missile ship. The Interiore wins by taking the station with marines; the Esterna by beating them inside it or stopping their transports. It is a partial win for the Interiore if the station holds but has lost its defenders."],
      ["3. High Value Cargo", "A guarded transport leaves Campagna with rich cargo. Escorts: the transport, a Trojan with more weapons, fighters and marines, two fighter squadrons, a Union CV and an Avenger. Pirates: three fighter squadrons, a Fury, marines, a Union CV and a Leopard CV. Cripple or grapple the transport, then board it. There are only partial wins: for the pirates if they get away with the cargo or the transport's side loses more than six fighters, for the escorts if they lose fewer than six, or stop the Fury and keep their carriers safe."],
      ["4. Raid on Stromboli Shipyard", "While the Venezia is away, the Interiore attacks its home dome on Guadagnolo from space and on the ground. Defenders: marines, vacuum tanks, 'Mechs, fighters and bunkers with capital and sub-capital guns. Raiders: marines, 'Mechs, three wings of fighters, the Vengeance carrier Gloriana, three Interdictors, two Titans, three Furies, two Avengers and a Union. The raiders win if they bomb or board the bunkers that guard the dome. The defenders win if they stop the fighters and throw back the landing. If the bunkers fall and the dome stands, that is a partial win for the raiders."],
      ["5. Neutralize the Venezia", "Esterna: the Venezia, three Overlord A3s, two Titans, 78 fighters, marines and boarding craft. Interiore: two Overlord CVs, two Claymores, two Elephant tugs, 84 fighters, marines and boarding craft, with leave to use nuclear weapons. The Interiore wins if the Venezia is destroyed, boarded, hit in the engines or made to withdraw; the Esterna wins if it does the same to the enemy's DropShips. A side that loses more than 36 fighters, or more than three DropShips with the Venezia not among them, has given the other a partial win."],
      ["Battles of your own", "The maker makes the fighter squadron, with a Leopard CV or Union CV, the basic unit in place of the lance. Fighter missions: clear a volume of space, escort something, or strike it. Missions for small craft and DropShips: deliver something, destroy it, or defend a place. Stations, JumpShips, WarShips and moon bases are the objectives, and mostly end in a boarding action; a moon base also has ground and guns of its own to get past."],
    ],
  },
  {
    id: "forum-panjang", site: FORUM, maker: "Vehrec", readOn: READ, name: "Trouble at Panjang", line: "Four ideas for battles in a League system where every moon wants a seat in Parliament.", url: CHALLENGE,
    ours: "These are ideas, not finished scenarios: the maker gives no forces, maps or ways to win. The name is ours. The system is among the Fan planets.",
    parts: [
      ["The runaway heiress", "The heiress of a great family of the Fat Beach Ball, Panjang 6, has run away to a community of spacers and married one. The family's agents went to fetch her and met her wife, who is very tall and has a shotgun. Your job is to talk the heiress into coming home. Nobody will ask what became of the wife, but attack openly and the whole clan of spacers sends its ships."],
      ["The Watch at Panjang 12", "An agent of Clan Wolf's Watch is hunting for a laboratory near Panjang 12 that clones people from Clan stock. You are on the laboratory's side: it is breeding a new kind of spacer from the genes of Clan pilots."],
      ["Pirates from the past", "Piracy is growing in the outer system and nobody knows why. The answer is the generation ship Chinook, which left in the days of the Terran Alliance, has only now arrived, and is taking what it needs to patch itself up. If you do not destroy it, it can become a station, a monitor or a shipyard that moves around the system."],
      ["The mass driver", "DropShip lines own every mining company on Panjang 1. Some independent miners are building a mass driver to break their hold. Defend it or attack it before it is ready."],
    ],
  },
  {
    id: "forum-sldf-grand-campaign", site: FORUM, maker: "DevianID", readOn: READ, name: "SLDF grand campaign", line: "Alpha Strike units on BattleForce orders: the 19th Army against the Taurian uprising.", url: topic(90572),
    ours: "It needs Alpha Strike, the BattleForce and Strategic BattleForce rules, and the battle armor and upkeep rules of Mercenaries and Hot Spots: Hinterlands. The maker was still working on the orders, and had posted one mission when the topic was read.",
    parts: [
      ["The game", "Units move and fight as in Alpha Strike, but each lance stands on one movement tray and follows BattleForce's commands and groups. A hit on a lance goes to one of its units at random, as with battle armor, so nobody can shoot the leader first."],
      ["What a lance costs", "Take the point value of four units as 100%. Three units cost 70%, five cost 135% and six cost 173%."],
      ["The players", "Each player leads one lance, which grows over the campaign. Together they also get a few lances of armor, a few companies of infantry, and support from off the map: aircraft, artillery, even a WarShip in orbit."],
      ["Orders", "For a battle of a battalion, each player gets one order rolled at random, one of choice, and artillery. Lances can also be ordered to leave damaged units behind that slow them down."],
      ["Winning", "Ten turns. As in BattleForce, each side has two objectives and a headquarters, each worth about a third of the point value, so kills make half of the victory points and objectives the other half. Touching an objective earns half of it. Hold it for two turns to score it in full and take it off the table. Each side places one of the other's objectives."],
      ["New equipment", "After each battle, roll 9 or more to change a lance's equipment, one unit a lance, by the SLDF's rules for minor modifications. A lieutenant may swap one item of up to 5 critical slots, or have a fifth unit. A captain may change more slots, or have a sixth. A major may take Royal variants."],
      ["Skill and losses", "After each set of two to six missions, the lance's skill goes up one step. One dead pilot costs nothing. Two cost one step. With three or more, the lance is broken up into a new one."],
      ["Special pilot abilities", "Only the leader has them. The leader may share one with the whole lance as an order, which costs as many command points as the ability itself."],
      ["The story", "Someone has set off nuclear weapons at SLDF bases in the Concordat, and 18 worlds have left the Star League. Taurus says that it has no part in it, though nearly all of its soldiers have joined. The rebels, the Taurian Freedom Army, dig out machines from the Reunification War. The Taurians have 13 'Mech regiments under the treaties and the SLDF's 19th Army about 110. General Kerensky is with the army and wants a quick end to it."],
      ["Mission 1. Old is Old", "The 349th Dragoons raid two rebel bases before the crews there learn their machines. Help comes from the 176th Mechanized Infantry Division, WarShips of the 11th Fleet and the Dictator DropShip Henry III. The rebels have Toros, Wasp 1As, Locusts, Korvin tanks, simple carriers with SRMs and autocannons, crowds of militia, and mines, some of them set off by hand. Expect primitive armor, and technicals that run from 'Mechs and infernos."],
      ["Its objectives", "Take Charlie, the works where heavy weapons are made ready, and Golf, the lookout on high ground. Hold Alpha, a road crossing for supplies, and Bravo, the SLDF's listening post on high ground. Then destroy the enemy's supply base and protect your own."],
      ["How it went", "The players brought lances of Atlases, Black Knights, Griffins, Ostscouts and Hussars, with J. Edgars, Maxims and infantry to help. Their probes gave them the better intelligence, so they chose open ground for the middle. The rebels spread out over the objectives and lost. The hovercraft did best of all."],
    ],
  },
  {
    id: "forum-battle-of-tukayyid", site: FORUM, maker: "SANSd20", readOn: READ, name: "Historical: Battle of Tukayyid, campaign rules update", line: "New campaign rules for the published Battle of Tukayyid, a playtest that wants your reports.", url: topic(91479),
    pages: [["Version 0.1 to download", "https://github.com/SANSd20/historical-battle-of-tukayyid/releases/tag/v0.1-playtest"], ["What to test", "https://github.com/SANSd20/historical-battle-of-tukayyid/blob/main/PLAYTESTING.md"]],
    ours: "This is the maker's own project and still in work, so the rules are there and not here.",
    parts: [
      ["What it is", "It keeps the shape of the published campaign, 21 days in seven regions of Tukayyid in May 3052, and brings its rules up to date with the Core Rulebook and Hot Spots: Draconis Reach. It has only what changes or is new."],
      ["You need", "Battle of Tukayyid and Hot Spots: Draconis Reach. For Classic BattleTech, also the Core Rulebook, or Total Warfare with BattleTech: Mercenaries. For Alpha Strike, the Commander's Edition."],
      ["For Alpha Strike", "Since August 2026 it has limits on point value, starting supplies and support for Alpha Strike too, with the costs of repair, rearming and healing, and what becomes of lost units and their pilots."],
      ["Help the maker", "Reports of games you played are welcome, and so are thoughts on balance, pace, objectives and the campaign's economy. The maker's pages have a form for each."],
    ],
  },
];
