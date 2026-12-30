// Works on the fan fiction sites (data/fiction-sites.ts) that are no fiction, by address, with what each is: judged from its saved text. They are off the Fan fiction
// list. A campaign is on the Scenarios page and under Role-playing, a magazine on the Fanzines page, and the rest on its site's page and its writer's.
export type OtherWork = "Campaign" | "Article" | "Magazine" | "Book" | "Rules" | "Gallery" | "Index";

const HQ = "https://battletechhq.com/articles/";
const LEGIONNAIRE = "https://theblackpantslegion.com/";
const MECHSTRATEGEN = "https://mechstrategen.de/wp-content/uploads/";
const KAPTEYN = "https://web.archive.org/web/";

export const NOT_STORIES: Readonly<Record<string, OtherWork>> = {
  "https://secretsofbattletech.substack.com/p/3026-outworlds-alliance": "Campaign",
  "https://flaming-devil-monkeys.netlify.app/missions": "Campaign",
  "https://snordirregulars.blogspot.com/2009/06/estalla-la-guerra-en-el-concordato.html": "Campaign",
  "https://snordirregulars.blogspot.com/2009/03/incidente-zeus-en-summer.html": "Campaign",
  "https://meditacionesdeuncaballoloco.blogspot.com/2010/09/la-historia-hasta-ahora.html": "Campaign",
  [`${MECHSTRATEGEN}2025/12/BT_AS_Schlacht_Brixtania-en-GB_1_1.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2025/12/BT_AS_Broken_sword-en-GB_1_1.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2025/12/BT_AS_damian-en-GB_1_1.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2025/12/die-schlacht-um-luthien-3052-operation-dragonslayer.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2026/01/die-falle-von-wolcott.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2026/04/abspaltung-von-andurien-3030-3040.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2026/05/die-schlacht-von-new-avalon.pdf`]: "Campaign",
  [`${MECHSTRATEGEN}2026/07/der-krieg-von-3039.pdf`]: "Campaign",

  "https://secretsofbattletech.substack.com/archive": "Index",
  "https://secretsofbattletech.substack.com/p/battletech-as-grimdark": "Article",
  "https://secretsofbattletech.substack.com/p/mysteries-of-the-protomech": "Article",
  [`${HQ}fedcom-civil-war/`]: "Article",
  [`${HQ}succession-wars-deep-dive/`]: "Article",
  [`${HQ}eridani-light-horse/`]: "Article",
  [`${HQ}kell-hounds/`]: "Article",
  [`${HQ}northwind-highlanders/`]: "Article",
  [`${HQ}wolfs-dragoons/`]: "Article",
  "https://battleint.net/index.php/Record_Book_Twelve:_UK_%26_US_Newsletter_Mechs": "Article",
  "https://olenegorsk.murman.ru/bt/btech_hist.html": "Article",
  "https://falconhussars.narod.ru/Welcome/Jade_Falcon/History/History.htm": "Article",
  "https://kerlin.de/alt/homepage/3028his.html": "Article",
  "https://kerlin.de/alt/homepage/3058his.html": "Article",
  "https://kerlin.de/alt/homepage/clanhis.html": "Article",
  "https://www.geocities.ws/CollegePark/4288/battletech/history.htm": "Article",
  "http://mechwarrior.ru/article.php4?action=view&dir=10511952601553350784&post=1051200846114103492": "Article",
  "http://mechwarrior.ru/index.php4?dir=1051206351710987029": "Index",
  "https://www.gpforums.co.nz/battletech-novels-t235832.html": "Article",
  "https://timeldred.com/battletechfallout1995/": "Article",
  "https://panther6actual.blogspot.com/2026/02/mektek-battletech-fanzine-1.html": "Article",
  "https://cofradiadragon.com/?p=7": "Article",
  "https://cofradiadragon.com/?p=18": "Rules",
  "https://cofradiadragon.com/?p=12": "Magazine",
  "https://cofradiadragon.com/?p=9": "Magazine",

  "http://www.tro42.com/Industries/3060HTML/BTInd_3065_A.zip": "Book",
  [`${KAPTEYN}20221202194935/https://ourbattletech.com/kapteyn/downloads/CISA_YIR_3023_Revised.pdf`]: "Book",
  [`${KAPTEYN}20221202204651/https://ourbattletech.com/kapteyn/downloads/CISA_YIR_3024.pdf`]: "Book",
  "https://ourbattletech.com/wp-content/uploads/2013/08/Kapteyn-Universe-Field-Manual-Clans.pdf": "Book",
  "https://ourbattletech.com/wp-content/uploads/2018/04/FR_AFFS.pdf": "Book",

  "https://www.sarna.net/files/docs/stories/iris_compendium.zip": "Book",

  "https://www.greggles.art/battletechdrop": "Gallery",
  "https://www.greggles.art/wolfdragoons": "Gallery",
  "https://www.greggles.art/big-kevs-brigade": "Gallery",
  "https://www.greggles.art/big-kevs-brigade/urbanmech": "Gallery",
  "https://battletechsg.wordpress.com/": "Index",
  "https://flaming-devil-monkeys.netlify.app/fiction": "Index",

  [`${LEGIONNAIRE}issue-1/from-the-desk-of-the-editor/`]: "Article",
  [`${LEGIONNAIRE}issue-8/into-the-berm/`]: "Article",
  [`${LEGIONNAIRE}category/issue-1/`]: "Magazine",
  [`${LEGIONNAIRE}the-legionnaire/`]: "Magazine",
  "http://www.sorrowclown.de/Battletech/Magazine/BattleTech%20-%20Magazine%20-%20Commander%20Quarterly%203067.pdf": "Magazine",
};

/** Every work of this site is an issue of one of two magazines, or the list of its issues. */
const MAGAZINE_SHELF = "https://files.spawningpool.net/";

/** What a work is, when it is no fiction. */
export const otherWork = (url: string): OtherWork | undefined => (url.startsWith(MAGAZINE_SHELF) ? "Magazine" : NOT_STORIES[url]);

/** What each campaign is about, in our words. */
export const CAMPAIGN_LINES: Readonly<Record<string, string>> = {
  "https://secretsofbattletech.substack.com/p/3026-outworlds-alliance": "The briefing for a campaign in the Outworlds Alliance of 3026, with people to meet and hooks for the players",
  "https://flaming-devil-monkeys.netlify.app/missions": "The contracts of a mercenary unit, each with where it was and how it ended",
  "https://snordirregulars.blogspot.com/2009/06/estalla-la-guerra-en-el-concordato.html": "Battle reports of a campaign on St. Gabriel",
  "https://snordirregulars.blogspot.com/2009/03/incidente-zeus-en-summer.html": "A battle report: three young Davion pilots try to stop a Zeus",
  "https://meditacionesdeuncaballoloco.blogspot.com/2010/09/la-historia-hasta-ahora.html": "The timeline that a campaign for new players starts from",
  [`${MECHSTRATEGEN}2025/12/BT_AS_Schlacht_Brixtania-en-GB_1_1.pdf`]: "An Alpha Strike campaign to play as attacker or defender",
  [`${MECHSTRATEGEN}2025/12/BT_AS_Broken_sword-en-GB_1_1.pdf`]: "The Iron Revenants against House Kurita on Valentina: take the spaceport and get away",
  [`${MECHSTRATEGEN}2025/12/BT_AS_damian-en-GB_1_1.pdf`]: "A first campaign for Alpha Strike, in the years after the Clan Invasion began",
  [`${MECHSTRATEGEN}2025/12/die-schlacht-um-luthien-3052-operation-dragonslayer.pdf`]: "Four Alpha Strike missions on the defense of Luthien in January 3052",
  [`${MECHSTRATEGEN}2026/01/die-falle-von-wolcott.pdf`]: "Four Alpha Strike missions in the mud and rain of Wolcott",
  [`${MECHSTRATEGEN}2026/04/abspaltung-von-andurien-3030-3040.pdf`]: "Four linked Alpha Strike missions on the duchy's break from the Free Worlds League",
  [`${MECHSTRATEGEN}2026/05/die-schlacht-von-new-avalon.pdf`]: "Five Alpha Strike missions of the FedCom Civil War, from 150 to 400 PV",
  [`${MECHSTRATEGEN}2026/07/der-krieg-von-3039.pdf`]: "Five Alpha Strike missions on the attack on the Draconis Combine",
};

/** Works in English on a site whose others are not. */
const IN_ENGLISH = new Set([`${MECHSTRATEGEN}2025/12/BT_AS_Schlacht_Brixtania-en-GB_1_1.pdf`, `${MECHSTRATEGEN}2025/12/BT_AS_Broken_sword-en-GB_1_1.pdf`, `${MECHSTRATEGEN}2025/12/BT_AS_damian-en-GB_1_1.pdf`]);
export const languageOf = (url: string, site: string | undefined): string | undefined => (IN_ENGLISH.has(url) ? undefined : site);
