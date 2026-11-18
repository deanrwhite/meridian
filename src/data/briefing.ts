// Meridian spaceflight briefing data. All facts as of LAST_UPDATE_ISO.
// RULES:
//  1. Every entry's `orgs` must reference ids in ORG_IDS. This is enforced at
//     compile time (OrgId union type) and at runtime by validateBriefing().
//  2. An organization appears in EVERY function where it has a role.
//     validateBriefing() also checks each org is used at least once.
//  3. Use status "open" whenever no date is firm. Never invent launch dates.

export const LAST_UPDATE_ISO = "2026-11-18";

export const ORG_IDS = [
  "nasa", "spacex", "blue-origin", "esa", "roscosmos", "cnsa", "cmsa", "jaxa",
  "csa", "isro", "axiom", "vast", "starlab", "voyager", "boeing", "rocket-lab",
  "ula", "amazon", "arianespace", "virgin-galactic", "firefly",
  "intuitive-machines", "astrobotic", "northrop-grumman", "sierra-space",
] as const;
export type OrgId = (typeof ORG_IDS)[number];

export type OrgKind = "agency" | "company";
export interface Organization { id: OrgId; name: string; country: string; kind: OrgKind; website: string; description: string; }

export type Status =
  | "active"     // happening / in orbit now
  | "scheduled"  // firm date announced by primary source
  | "open"       // no firm date
  | "flying"     // vehicle operational
  | "grounded"   // vehicle stood down
  | "paused"     // program paused
  | "complete";  // recently finished

export interface Entry {
  id: string;
  title: string;
  status: Status;
  /** Human-readable timing exactly as stated by sources; omit if unknown. */
  when?: string;
  detail: string;
  orgs: OrgId[];
  sources: string[]; // ids into SOURCES
  /** Optional sub-group within a job, e.g. "In orbit now" / "Upcoming crew flights". */
  group?: string;
  /** Optional measured distances (deep-space entries), with the time they apply to. */
  distances?: { from: "Earth" | "Sun"; au: number; km: number; mi: number }[];
  distancesAsOf?: string;
}

/** The 8 "jobs" on the home map. */
export type FunctionId =
  | "flying-people" | "stations" | "cargo" | "moon"
  | "launch" | "orbital-networks" | "suborbital" | "future-stations";

/** Sections outside the 8 jobs (shown below the map). */
export type SectionId = FunctionId | "deep-space";
export interface BriefingFunction { id: SectionId; title: string; entries: Entry[]; }
export interface Source { id: string; title: string; url: string; publisher: string; }

export const ORGANIZATIONS: Organization[] = [
  { id: "nasa", name: "NASA", country: "US", kind: "agency", website: "https://www.nasa.gov", description: "US civil space agency; runs ISS operations, Artemis, CLPS and commercial station programs." },
  { id: "spacex", name: "SpaceX", country: "US", kind: "company", website: "https://www.spacex.com", description: "Builds Falcon 9/Heavy, Dragon and Starship; operates Starlink." },
  { id: "blue-origin", name: "Blue Origin", country: "US", kind: "company", website: "https://www.blueorigin.com", description: "Builds New Glenn, New Shepard and the Blue Moon lunar lander." },
  { id: "esa", name: "ESA", country: "Europe", kind: "agency", website: "https://www.esa.int", description: "European Space Agency; ISS partner and Artemis contributor." },
  { id: "roscosmos", name: "Roscosmos", country: "Russia", kind: "agency", website: "https://www.roscosmos.ru", description: "Russian state space corporation; flies Soyuz crew and Progress cargo ships." },
  { id: "cnsa", name: "CNSA", country: "China", kind: "agency", website: "https://www.cnsa.gov.cn/english/", description: "China's national space agency; leads the Chang'e lunar program." },
  { id: "cmsa", name: "China Manned Space Agency", country: "China", kind: "agency", website: "https://www.cmse.gov.cn", description: "China Manned Space Agency; runs Shenzhou crews and the Tiangong station." },
  { id: "jaxa", name: "JAXA", country: "Japan", kind: "agency", website: "https://global.jaxa.jp", description: "Japan's space agency; HTV-X cargo ship and H3 rocket." },
  { id: "csa", name: "Canadian Space Agency", country: "Canada", kind: "agency", website: "https://www.asc-csa.gc.ca/eng/", description: "Canadian Space Agency; ISS partner (Canadarm2) and Artemis contributor." },
  { id: "isro", name: "ISRO", country: "India", kind: "agency", website: "https://www.isro.gov.in", description: "Indian Space Research Organisation; Chandrayaan lunar and Gaganyaan crew programs." },
  { id: "axiom", name: "Axiom Space", country: "US", kind: "company", website: "https://www.axiomspace.com", description: "Commercial company building Axiom Station modules and flying private astronaut missions." },
  { id: "vast", name: "Vast", country: "US", kind: "company", website: "https://www.vastspace.com", description: "Commercial station company building Haven-1." },
  { id: "starlab", name: "Starlab Space", country: "US", kind: "company", website: "https://starlab-space.com", description: "Joint venture developing the Starlab commercial station." },
  { id: "voyager", name: "Voyager Technologies", country: "US", kind: "company", website: "https://voyagertechnologies.com", description: "Voyager Technologies; leads the Starlab joint venture and, since July 2026, owns lunar lander maker Astrobotic." },
  { id: "boeing", name: "Boeing", country: "US", kind: "company", website: "https://www.boeing.com/space", description: "Builds the Starliner crew capsule; ULA co-owner." },
  { id: "rocket-lab", name: "Rocket Lab", country: "US/NZ", kind: "company", website: "https://www.rocketlabcorp.com", description: "Small launch provider (Electron) developing medium-lift Neutron." },
  { id: "ula", name: "United Launch Alliance", country: "US", kind: "company", website: "https://www.ulalaunch.com", description: "United Launch Alliance; flies Atlas V and Vulcan Centaur." },
  { id: "amazon", name: "Amazon (Leo)", country: "US", kind: "company", website: "https://www.aboutamazon.com/what-we-do/devices-services/amazon-leo", description: "Building the Amazon Leo (formerly Project Kuiper) broadband constellation." },
  { id: "arianespace", name: "Arianespace", country: "Europe", kind: "company", website: "https://www.arianespace.com", description: "European launch operator flying Ariane 6." },
  { id: "virgin-galactic", name: "Virgin Galactic", country: "US", kind: "company", website: "https://www.virgingalactic.com", description: "Suborbital spaceplane operator developing Delta-class ships." },
  { id: "firefly", name: "Firefly Aerospace", country: "US", kind: "company", website: "https://fireflyspace.com", description: "Builds Alpha rocket and Blue Ghost lunar landers." },
  { id: "intuitive-machines", name: "Intuitive Machines", country: "US", kind: "company", website: "https://www.intuitivemachines.com", description: "Builds Nova-C lunar landers for NASA CLPS." },
  { id: "astrobotic", name: "Astrobotic", country: "US", kind: "company", website: "https://www.astrobotic.com", description: "Builds Peregrine/Griffin lunar landers for NASA CLPS; part of Voyager Technologies since July 2026." },
  { id: "northrop-grumman", name: "Northrop Grumman", country: "US", kind: "company", website: "https://www.northropgrumman.com/space", description: "Builds the Cygnus ISS cargo spacecraft." },
  { id: "sierra-space", name: "Sierra Space", country: "US", kind: "company", website: "https://www.sierraspace.com", description: "Builds the Dream Chaser spaceplane; Orbital Reef partner." },
];

export const SOURCES: Source[] = [
  { id: "nasa-crew13", publisher: "NASA", title: "Crew-13 Members Enter Station, Join Expedition 75 (Oct 1, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/10/01/crew-13-members-enter-station-join-expedition-75/" },
  { id: "nasa-vv", publisher: "NASA", title: "ISS Visiting Vehicles log", url: "https://www.nasa.gov/international-space-station/space-station-visiting-vehicles/" },
  { id: "nasa-ms29", publisher: "NASA", title: "Soyuz MS-29 docks to station (Jul 14, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/07/14/soyuz-docks-to-station-hatches-open-soon-for-crew-greeting/" },
  { id: "nasa-htvx2", publisher: "NASA", title: "JAXA HTV-X2 event page (When: 2026)", url: "https://www.nasa.gov/event/jaxa-htv-x2/" },
  { id: "jaxa-schedule", publisher: "JAXA", title: "JAXA Launch Schedule", url: "https://global.jaxa.jp/projects/in_progress.html" },
  { id: "xinhua-sz23", publisher: "Xinhua", title: "Shenzhou-23 astronauts send National Day greetings (Oct 1, 2026)", url: "https://english.news.cn/20261001/1974e2fe956844f5a75713fbea2f9d99/c.html" },
  { id: "reuters-ce7", publisher: "Reuters", title: "China postpones Chang'e-7 lunar mission (Aug 23, 2026)", url: "https://www.reuters.com/science/china-postpones-change-7-lunar-mission-2026-08-23/" },
  { id: "amazon-leo", publisher: "Amazon", title: "Amazon Leo mission updates (LV-01 on Vulcan targeted Nov 13, 2026)", url: "https://www.aboutamazon.com/news/innovation-at-amazon/project-kuiper-satellite-rocket-launch-progress-updates" },
  { id: "arianespace-le04", publisher: "Arianespace", title: "Arianespace to launch 36 Amazon Leo satellites NET Nov 23", url: "https://newsroom.arianespace.com/arianespace-to-launch-36-amazon-leo-satellites-on-november-23-at-the-earliest-for-10th-ariane-6-flight/" },
  { id: "vg-q2", publisher: "Virgin Galactic", title: "Q2 2026 results and business update", url: "https://www.virgingalactic.com/news/virgin-galactic-announces-second-quarter-2026-financial-results-and-provides-business-update" },
  { id: "spacedaily-subo", publisher: "SpaceDaily", title: "Suborbital tourism: Blue Origin and Virgin Galactic pause", url: "https://spacedaily.com/t-suborbital-space-tourism-blue-origin-virgin-galactic-pause/" },
  { id: "prior-brief", publisher: "Meridian prior verified brief", title: "Previously verified weekly brief (Crew-12/13, CRS-35, Starliner, Starship, New Glenn, Artemis, CLD RFP, Haven-1, Axiom, Griffin-1, Blue Moon)", url: "https://www.nasa.gov/" },
  { id: "nasa-eva100-101", publisher: "NASA", title: "NASA to Host News Conference Previewing US Spacewalks 100, 101 (Oct 14, 2026)", url: "https://www.nasa.gov/news-release/nasa-to-host-news-conference-previewing-us-spacewalks-100-101/" },
  { id: "nasa-blog-1019", publisher: "NASA", title: "Spacewalk Preps and Advanced Biomedical Research Begin Week (Oct 19, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/10/19/spacewalk-preps-and-advanced-biomedical-research-begin-week/" },
  { id: "nasa-artemis-brief", publisher: "NASA", title: "NASA to Discuss Artemis Acceleration, Status of Upcoming Moon Missions (Oct 14, 2026)", url: "https://www.nasa.gov/news-release/nasa-to-discuss-artemis-acceleration-status-of-upcoming-moon-missions/" },
  { id: "nasa-a3-boosters", publisher: "NASA", title: "NASA Completes Artemis III Booster Stacking, Shares Status Update (Oct 13, 2026)", url: "https://www.nasa.gov/blogs/missions/2026/10/13/nasa-completes-artemis-iii-booster-stacking-shares-status-update/" },
  { id: "nasa-hls-iac", publisher: "NASA (NTRS)", title: "NASA's Human Landing System — IAC 2026 paper (Creech)", url: "https://ntrs.nasa.gov/api/citations/20260008717/downloads/HLS%20IAC%202026%20FINAL.pdf" },
  { id: "jaxa-mmx", publisher: "JAXA", title: "Launch result of MMX aboard H3 flight No.10 (Oct 20, 2026)", url: "https://global.jaxa.jp/press/2026/10/20261020-1_e.html" },
  { id: "rklb-neutron", publisher: "Rocket Lab", title: "Rocket Lab adjusts Neutron target launch timing to 2027 (Oct 14, 2026)", url: "https://investors.rocketlabcorp.com/news-releases/news-release-details/rocket-lab-provides-update-neutron-development-and-adjusts" },
  { id: "ars-rr-vulcan", publisher: "Ars Technica", title: "Rocket Report: Vulcan return to flight NET Oct 29 with Amazon Leo (Oct 9, 2026)", url: "https://arstechnica.com/space/2026/10/rocket-report-a-rare-falcon-9-scrub-is-it-just-about-vulcans-time-to-shine/" },
  { id: "sfn-new-glenn", publisher: "Spaceflight Now", title: "Blue Origin to add new Florida launch pads; New Glenn return before year-end (Oct 16, 2026)", url: "https://spaceflightnow.com/2026/10/16/blue-origin-to-add-new-florida-launch-pads-seeks-aggressive-increase-in-new-glenn-flight-rate/" },
  { id: "atv-starship15", publisher: "Advanced Television", title: "Starship Flight 15 scheduled for November with dual catch (Oct 20, 2026)", url: "https://www.advanced-television.com/2026/10/20/starship-15-scheduled-for-november-with-dual-catch/" },
  { id: "voyager-griffin1", publisher: "Voyager Technologies", title: "Voyager's Griffin-1 On Track for the Moon (Oct 13, 2026)", url: "https://investors.voyagertechnologies.com/news/news-details/2026/Voyagers-Griffin-1-On-Track-for-the-Moon/default.aspx" },
  { id: "aiaa-moonbase", publisher: "Aerospace America", title: "NASA expects one lunar launch this year, Moon Base manager says (Sep 15, 2026)", url: "https://aerospaceamerica.aiaa.org/nasa-expects-one-lunar-launch-this-year-moon-base-manager-says/" },
  { id: "cnsa-ce7", publisher: "CNSA", title: "嫦娥七号任务不满足发射条件 不能在今年预定窗口实施 (Chang'e-7 cannot launch in this year's window)", url: "https://www.cnsa.gov.cn/n6758823/n6758838/c10770822/content.html" },
  { id: "chinadaily-ce7-lm5", publisher: "China Daily", title: "Long March 5 rocket arrives for Chang'e 7 lunar mission (Oct 14, 2026)", url: "https://govt.chinadaily.com.cn/s/202610/14/WS6acee67e498e23165e07383f/long-march-5-rocket-arrives-for-change-7-lunar-mission.html" },
  { id: "cmse-tz10", publisher: "CMSA", title: "Tianzhou-10 mission (launched May 11, 2026)", url: "https://en.cmse.gov.cn/missions/tianzhou10/" },
  { id: "aiaa-dream-chaser", publisher: "Aerospace America", title: "After NASA contract change, Sierra Space seeks path forward for Dream Chaser (May 20, 2026)", url: "https://aerospaceamerica.aiaa.org/after-nasa-contract-change-sierra-space-seeks-path-forward-for-dream-chaser/" },
  { id: "interfax-ms30", publisher: "Interfax", title: "Soyuz MS-30 to launch to ISS in March 2027 — Cosmonaut Training Center (Aug 14, 2026)", url: "https://www.interfax.com/newsroom/top-stories/118712/" },
  { id: "spacenews-sz24", publisher: "SpaceNews", title: "China sets up busy Q4 manifest; Shenzhou-24 likely around November", url: "https://spacenews.com/china-launches-guowang-yaogan-40-satellites-sets-up-busy-q4-manifest/" },
  { id: "vast-esa-mou", publisher: "Vast", title: "ESA and Vast strengthen cooperation for post-ISS era; Haven-1 launch anticipated 2027 (Oct 6, 2026)", url: "https://www.vastspace.com/updates/esa-vast-mou-post-iss-cooperation" },
  { id: "voyager-starlab", publisher: "Voyager Technologies", title: "Starlab Space Station", url: "https://voyagertechnologies.com/starlab/" },
  { id: "nasa-cldc", publisher: "NASA", title: "Commercial LEO Destination Contract (CLDC) procurement page", url: "https://www.nasa.gov/johnson/jsc-procurement/cldc/" },
  { id: "samgov-cldc", publisher: "SAM.gov", title: "CLDC final RFP 80JSC026R0021 (questions due Oct 21, 2026, 1:00 PM CT)", url: "https://sam.gov/workspace/contract/opp/aee4374189ab4118b3ec0dcb00ae8408/view" },
  { id: "jpl-horizons", publisher: "NASA JPL", title: "JPL Horizons ephemeris API (Voyager 1 = -31, Voyager 2 = -32; observer range at 2026-11-18 14:00 UTC)", url: "https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='-31'&EPHEM_TYPE='OBSERVER'&CENTER='500@399'&START_TIME='2026-11-18%2014:00'&STOP_TIME='2026-11-18%2015:00'&STEP_SIZE='1h'&QUANTITIES='20'" },
  { id: "nasa-voyager-where", publisher: "NASA", title: "Where Are Voyager 1 and Voyager 2 Now? (live tracker)", url: "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/" },
  { id: "nasa-artemis3-ops", publisher: "NASA", title: "NASA's Artemis III Mission to Test Future Moon Lander Operations (Oct 23, 2026)", url: "https://www.nasa.gov/missions/artemis/nasas-artemis-iii-mission-to-test-future-moon-lander-operations/" },
  { id: "nasa-artemis3-crew", publisher: "NASA", title: "Our Artemis III Crew", url: "https://www.nasa.gov/our-artemis-iii-crew/" },
  { id: "space-artemis3", publisher: "Space.com", title: "NASA lays out plan for Artemis 3 moon-lander test flight — but when will it launch? (Oct 23, 2026)", url: "https://www.space.com/space-exploration/artemis/nasa-lays-out-plan-for-artemis-3-moon-lander-test-flight-but-when-will-it-launch" },
  { id: "nasa-blog-1026", publisher: "NASA", title: "Week Begins with Robotics Prep for Spacewalk and Advanced Research (Oct 26, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/10/26/week-begins-with-robotics-prep-for-spacewalk-and-advanced-research/" },
  { id: "spacex-launches", publisher: "SpaceX", title: "SpaceX launches page (ongoing missions: CRS-35 return November 2026, Crew-13 return April 2027)", url: "https://www.spacex.com/launches/" },
  { id: "nsf-ship42", publisher: "Next Spaceflight", title: "Ship 42 test log (single- and six-engine static fires Oct 27, 2026)", url: "https://nextspaceflight.com/starship/hardware/80/" },
  { id: "spacenews-ng-rtf", publisher: "SpaceNews", title: "Blue Origin still pushing for return to flight of New Glenn this year (Oct 28, 2026)", url: "https://spacenews.com/blue-origin-still-pushing-for-return-to-flight-of-new-glenn-this-year/" },
  { id: "scw-oct-launches", publisher: "Space Coast Wire", title: "No more Florida launches listed for October: Vulcan LV-01 and Cygnus NG-25 now listed for November, no date (Oct 25, 2026)", url: "https://spacecoastwire.com/story/launch-schedule-no-weekend-launches-vulcan-oct-29" },
  { id: "arabnews-sz24", publisher: "Arab News Pakistan", title: "Pakistani astronaut to embark on space mission from China on Nov. 25 — minister (Oct 18, 2026)", url: "https://www.arabnews.pk/pakistan/first-pakistani-astronaut-to-embark-on-space-mission-from-china-on-nov-25-minister-3004545" },
  { id: "vg-oct26", publisher: "Virgin Galactic", title: "Virgin Galactic sets October 28 for lead Delta class spaceship's arrival at Spaceport America (Oct 26, 2026)", url: "https://www.virgingalactic.com/news/virgin-galactic-sets-october-28-for-lead-delta-class-spaceships-arrival-at-spaceport-america" },
  { id: "vg-apeiron", publisher: "Virgin Galactic (Business Wire)", title: "Virgin Galactic Unveils Spaceship Apeiron (Oct 28, 2026)", url: "https://www.businesswire.com/news/home/20261028920619/en/Virgin-Galactic-Unveils-Spaceship-Apeiron" },
  { id: "sfn-starliner", publisher: "Spaceflight Now", title: "NASA plans unpiloted Starliner test flight at end of year (Sep 29, 2026)", url: "https://spaceflightnow.com/2026/09/29/nasa-plans-unpiloted-starliner-test-flight-at-end-of-year/" },
  { id: "pib-isro", publisher: "PIB (Govt. of India)", title: "Parliament question: ISRO's upcoming missions and Gaganyaan programme (Dec 11, 2025)", url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2202454" },
  { id: "uni-gaganyaan", publisher: "UNI India", title: "Gaganyaan first test flight in 2 months: ISRO Chief (Oct 24, 2026)", url: "https://www.uniindia.com/south-india/space-gaganyaan-test-flight-isro-chief/224116" },
  { id: "nasa-blog-1102", publisher: "NASA", title: "Week Starts with Spacewalk Preps and Life Science (Nov 2, 2026; spacewalk 101 start 8:30 a.m. EST Thu Nov 5)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/02/week-starts-with-spacewalk-preps-and-life-science/" },
  { id: "csa-eva-1105", publisher: "Canadian Space Agency", title: "Crew-13: Second spacewalk for Joshua Kutryk (Nov 5, 2026; first spacewalk Oct 29 lasted 7 h 11 min)", url: "https://www.asc-csa.gc.ca/eng/events/2026/2026-11-05-crew-13-second-spacewalk-joshua-kutryk-outside-international-space-station.asp" },
  { id: "nasa-ng-crs25", publisher: "NASA", title: "NASA Invites Media to Northrop Grumman CRS-25 Station Resupply Launch (Nov 2, 2026)", url: "https://www.nasa.gov/news-release/nasa-invites-media-to-northrop-grumman-crs-25-station-resupply-launch/" },
  { id: "nasa-progress97", publisher: "NASA", title: "Roscosmos Progress 97 event page (NET fall 2026)", url: "https://www.nasa.gov/event/roscosmos-progress-97/" },
  { id: "ula-leo1", publisher: "ULA", title: "Vulcan Leo 1 mission page (Nov 13, 12:54 p.m. EST)", url: "https://www.ulalaunch.com/missions/next-launch/vulcan-leo-1" },
  { id: "starlust-s15", publisher: "Starlust", title: "Starship Flight 15: FAA planning date Nov 12, pending regulatory approval", url: "https://starlust.org/spacex-starship-flight-15-possible-launch-date-revealed/" },
  { id: "techtimes-s15", publisher: "Tech Times", title: "SpaceX finishes Starship Flight 15 static fires; first ship catch awaits FAA (Oct 30, 2026)", url: "https://www.techtimes.com/articles/329778/20261030/spacex-finishes-starship-flight-15-static-fire-first-ship-catch-attempt-awaits-faa.htm" },
  { id: "nasa-a3-core", publisher: "NASA", title: "Artemis III SLS Core Stage Joins Boosters at Kennedy (Oct 28, 2026)", url: "https://www.nasa.gov/image-article/artemis-iii-sls-core-stage-joins-boosters-at-kennedy/" },
  { id: "usat-isaacman", publisher: "USA Today / Florida Today", title: "NASA chief Jared Isaacman says Artemis III 'must fly' in 2027 (Oct 29, 2026)", url: "https://www.usatoday.com/story/news/nation/2026/10/29/nasa-administrator-jared-isaacman-artemis-moon/92496332007/" },
  { id: "nasa-clps2", publisher: "NASA", title: "CLPS 2.0 procurement page (preliminary schedule: award Nov 7, 2026)", url: "https://www.nasa.gov/johnson/jsc-procurement/clps2/" },
  { id: "chinadaily-lunar-plan", publisher: "China Daily", title: "China reveals detailed plan for manned lunar mission (Nov 2, 2026)", url: "https://www.chinadaily.com.cn/a/202611/02/WS6ae8aed0e4b06d4aa0566913.html" },
  { id: "cgtn-cmsa-lunar", publisher: "CGTN", title: "CMSA: Lunar-landing phase of exploration program advancing steadily (Nov 1, 2026)", url: "https://news.cgtn.com/news/2026-11-01/CMSA-Lunar-landing-phase-of-exploration-program-advancing-steadily-1RHhZPPs4iA/p.html" },
  { id: "voyager-q3", publisher: "Voyager Technologies", title: "Voyager Reports Record Third Quarter 2026 Results (Nov 2, 2026; Griffin-1 late-2026 launch)", url: "https://investors.voyagertechnologies.com/news/news-details/2026/Voyager-Reports-Record-Third-Quarter-2026-Revenue-Bookings-and-Backlog/default.aspx" },
  { id: "vg-apeiron-home", publisher: "Virgin Galactic", title: "Virgin Galactic's Spaceship Apeiron Arrives Home to Spaceport America (Oct 28, 2026)", url: "https://www.virgingalactic.com/news/virgin-galactics-spaceship-apeiron-arrives-home-to-spaceport-america" },
  { id: "vg-q3-date", publisher: "Virgin Galactic", title: "Virgin Galactic to report Q3 2026 results Nov 12, 2026", url: "https://investors.virgingalactic.com/news/news-details/2026/Virgin-Galactic-Announces-Date-of-Third-Quarter-2026-Financial-Results-and-Conference-Call/default.aspx" },
  { id: "spo-china-lunar", publisher: "SpacePolicyOnline", title: "China Plans \"Two Launches, Lunar Orbit Rendezvous\" to Land Taikonauts on Moon", url: "https://spacepolicyonline.com/news/china-plans-two-launches-lunar-orbit-rendezvous-to-land-taikonauts-on-moon/" },
  { id: "nasa-crs35-dock", publisher: "NASA", title: "SpaceX Dragon Docks with Science, Supplies, and Roll-Out Solar Arrays (Oct 15, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/10/15/spacex-dragon-docks-with-science-supplies-and-roll-out-solar-arrays/" },
  { id: "nasa-eva101-done", publisher: "NASA", title: "Spacewalkers Install Final Roll-Out Solar Array (Nov 5, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/05/spacewalkers-install-final-roll-out-solar-array/" },
  { id: "nasa-blog-1110", publisher: "NASA", title: "Microbiology, Spacesuits, and Cargo Mission Preps Keep Crew Busy (Nov 10, 2026; Dragon returns next week)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/10/microbiology-spacesuits-and-cargo-mission-preps-keep-crew-busy/" },
  { id: "nasa-moonbase-awards", publisher: "NASA", title: "NASA Awards Moon Base Transportation, Technology, Science Projects (Nov 7, 2026)", url: "https://www.nasa.gov/news-release/nasa-awards-moon-base-transportation-technology-science-projects/" },
  { id: "space-moonbase-awards", publisher: "Space.com", title: "NASA unveils $10 billion in moon base contracts, new lunar missions and the 'PROMISE' of a nuclear-powered rover (Nov 7, 2026)", url: "https://www.space.com/space-exploration/artemis/nasa-unveils-usd10-billion-in-moon-base-contracts-new-lunar-missions-and-the-promise-of-a-nuclear-powered-rover" },
  { id: "spacex-s15", publisher: "SpaceX", title: "Starship Flight 15 mission page (as soon as Fri Nov 13, window opens 4:45 p.m. CT, pending regulatory approval)", url: "https://www.spacex.com/launches/starship-flight-15" },
  { id: "spacex-rtls", publisher: "SpaceX", title: "Returning Starship to the Launch Site (Nov 7, 2026)", url: "https://www.spacex.com/updates/starship" },
  { id: "cnbc-new-glenn", publisher: "CNBC", title: "Blue Origin pushes New Glenn launch to January 2027 as it races to rebuild launchpad (Nov 5, 2026)", url: "https://www.cnbc.com/2026/11/05/blue-origin-launch-new-glenn.html" },
  { id: "ars-rr-1106", publisher: "Ars Technica", title: "Rocket Report: New Glenn won't fly this year; Blue Moon MK1 launch in spring (Nov 6, 2026)", url: "https://arstechnica.com/space/2026/11/rocket-report-new-glenn-wont-fly-this-year-china-launches-mini-falcon-heavy/" },
  { id: "chinadaily-sz24", publisher: "China Daily", title: "Pakistani astronaut to join Shenzhou XXIV mission (CMSA, Nov 7, 2026)", url: "https://www.chinadaily.com.cn/a/202611/09/WS6af09cb1e4b03ebf8519b26d.html" },
  { id: "xinhua-sz24", publisher: "Xinhua", title: "中国空间站将迎来首位外籍航天员 (China's space station to host first foreign astronaut, Nov 7, 2026)", url: "https://www.news.cn/tech/20261107/df269b49458f430381d7badf91f0c91f/c.html" },
  { id: "nsf-griffin1", publisher: "Next Spaceflight", title: "Griffin Mission One — Falcon Heavy (tracker: NET Jan 2027)", url: "https://www.nextspaceflight.com/launches/details/6759/" },
  { id: "amazon-lv01", publisher: "Amazon", title: "Amazon Leo to launch 40 satellites on its first Vulcan mission (Nov 9, 2026)", url: "https://www.aboutamazon.com/news/amazon-leo/amazon-leo-vulcan-satellites-launch" },
  { id: "rklb-q3", publisher: "Rocket Lab", title: "Rocket Lab Q3 2026 results (Nov 9, 2026; Neutron NET 2027, 16 missions booked)", url: "https://investors.rocketlabcorp.com/news-releases/news-release-details/rocket-lab-announces-third-quarter-2026-financial-results-posts" },
  { id: "sfn-ussf432", publisher: "Spaceflight Now", title: "Falcon 9 launches from California on classified USSF-432 mission (Nov 6, 2026)", url: "https://spaceflightnow.com/2026/11/06/falcon-9-to-launch-from-california-on-classified-mission-for-u-s-space-force/" },
  { id: "idn-gaganyaan", publisher: "Indian Defence News", title: "Gaganyaan first test flight set for December 2026, ISRO chief confirms (Nov 12, 2026)", url: "https://www.indiandefensenews.in/2026/11/gaganyaan-first-test-flight-set-for.html" },
  { id: "vast-h1-q1", publisher: "Vast", title: "Vast Advances Haven-1 Into Integration Phase; ready to launch Q1 2027 (Jan 20, 2026)", url: "https://www.vastspace.com/updates/vast-advances-haven-1-into-integration-phase" },
  { id: "spacex-s15-result", publisher: "SpaceX", title: "Starship Flight 15 recap: ship caught by tower at Starbase (Nov 13–14, 2026)", url: "https://www.spacex.com/launches/starship-flight-15/" },
  { id: "sfn-s15", publisher: "Spaceflight Now", title: "Starship returns to Starbase and a successful tower catch (Nov 13–14, 2026)", url: "https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/" },
  { id: "ula-leo1-updates", publisher: "ULA", title: "Vulcan Leo 1 updates (anomaly Nov 15; preliminary findings Nov 17, 2026)", url: "https://blog.ulalaunch.com/blog/vulcan-leo-1-updates" },
  { id: "sfn-vulcan-fail", publisher: "Spaceflight Now", title: "ULA suffers first outright failure with loss of Vulcan rocket carrying 40 Amazon Leo satellites (Nov 15, 2026)", url: "https://spaceflightnow.com/2026/11/15/ula-suffers-first-total-mission-failure-with-loss-of-vulcan-rocket-carrying-40-amazon-leo-satellites/" },
  { id: "spacenews-vulcan-core", publisher: "SpaceNews", title: "ULA CEO says Vulcan failure probe focused on liquid core booster (Nov 17, 2026)", url: "https://spacenews.com/ula-ceo-says-vulcan-failure-probe-focused-on-liquid-core-booster/" },
  { id: "arianespace-va271-window", publisher: "Arianespace", title: "Mission VA271: Launch window on November 23, 2026 (Nov 18, 2026)", url: "https://www.arianespace.com/news/mission-va271-launch-window-on-november-23-2026/" },
  { id: "nasa-crs35-departure", publisher: "NASA", title: "NASA to Cover 35th SpaceX Resupply Mission Space Station Departure (Nov 17, 2026; Nov 18 attempt stood down)", url: "https://www.nasa.gov/news-release/nasa-to-cover-35th-spacex-resupply-mission-space-station-departure/" },
  { id: "nasa-blog-1118", publisher: "NASA", title: "NASA, SpaceX Stand Down from Dragon's Undocking on Wednesday (Nov 18, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/18/nasa-spacex-stand-down-from-dragons-undocking-on-wednesday/" },
  { id: "spacex-crs35", publisher: "SpaceX", title: "CRS-35 mission page (undock NET Thu Nov 19, 12:05 p.m. ET)", url: "https://www.spacex.com/launches/crs35/" },
  { id: "nasa-ng-crs25-event", publisher: "NASA", title: "NASA's Northrop Grumman CRS-25 event page (NET Nov 29, 2026, 10:47 a.m.)", url: "https://www.nasa.gov/event/nasas-northrop-grumman-crs-25/" },
  { id: "xinhua-sz24-transfer", publisher: "Xinhua", title: "Combination of Shenzhou-24 crewed spacecraft and rocket transferred to launch area (Nov 17, 2026)", url: "https://english.news.cn/20261117/9224aaf0c93d46ce9453b5731a198e84/c.html" },
  { id: "gt-sz24", publisher: "Global Times", title: "China prepares Shenzhou-24 mission to carry first Pakistani astronaut to space station (Nov 2026)", url: "https://www.globaltimes.cn/page/202611/1374541.shtml" },
  { id: "lunr-q3", publisher: "Intuitive Machines (SEC filing)", title: "Intuitive Machines Q3 2026 results (Nov 12, 2026): IM-3 + Altus-1 March/April 2027; Altus-2–5 together in 2028", url: "https://www.sec.gov/Archives/edgar/data/1844452/000162828026073106/lunr-20260930xexx991.htm" },
  { id: "vg-q3", publisher: "Virgin Galactic", title: "Q3 2026 results and business update (Nov 12, 2026): first glide flight January, commercial service early Q2 2027", url: "https://investors.virgingalactic.com/news/news-details/2026/Virgin-Galactic-Announces-Third-Quarter-2026-Financial-Results-and-Provides-Business-Update/default.aspx" },
  { id: "voyager-moonbase", publisher: "Voyager Technologies", title: "Delivering the Moon Base (Griffin-1 on track to launch January 2027)", url: "https://voyagertechnologies.com/insights/delivering-the-moon-base/" },
  { id: "spacenews-dream-chaser", publisher: "SpaceNews", title: "Sierra Space gets FAA reentry license for Dream Chaser; first flight planned spring 2027 (Nov 11, 2026)", url: "https://spacenews.com/sierra-space-gets-faa-reentry-license-for-dream-chaser/" },
  { id: "rklb-electron-100", publisher: "Rocket Lab", title: "Rocket Lab Hits 100 Electron Launches (Nov 14, 2026)", url: "https://investors.rocketlabcorp.com/news-releases/news-release-details/rocket-lab-hits-100-electron-launches-fastest-commercial-rocket" },
  { id: "axiom-ax5", publisher: "Axiom Space", title: "NASA Selects Axiom Space for Fifth Private Astronaut Mission (Jan 30, 2026; Ax-5 NET January 2027)", url: "https://www.axiomspace.com/release/nasa-selects-axiom-space-for-fifth-private-astronaut-mission-to-international-space-station" },
  { id: "ispace-nammo", publisher: "ispace", title: "ispace and Nammo sign MoU on propulsion supply-chain resilience (Nov 12, 2026)", url: "https://www.ispace-inc.com/2026/11/12/ispace-and-nammo-sign-memorandum-of-understanding-to-strengthen-long-term-propulsion-supply-chain-resilience-and-procurement-cooperation/" },
];

export const FUNCTIONS: BriefingFunction[] = [
  { id: "flying-people", title: "Flying people", entries: [
    { id: "iss-crew13", title: "ISS — SpaceX Crew-13", status: "active", when: "Arrived Oct 1, 2026; return planned April 2027 (SpaceX)",
      detail: "Jessica Watkins, Luke Delaney (NASA), Joshua Kutryk (CSA), Sergey Teteryatnikov (Roscosmos). Expedition 75. Kutryk and Anil Menon completed US spacewalks 100 (Oct 29, 7 h 11 min) and 101 (Nov 5, 6 h 59 min; Menon's fifth, Kutryk's second), installing the last two roll-out solar arrays; Watkins and Delaney supported from inside.",
      orgs: ["nasa", "spacex", "csa", "roscosmos"], sources: ["nasa-crew13", "nasa-eva101-done", "csa-eva-1105", "spacex-launches"] },
    { id: "iss-ms29", title: "ISS — Soyuz MS-29", status: "active", when: "Docked Jul 14, 2026; return planned April 2027",
      detail: "Anil Menon (NASA), Pyotr Dubrov, Anna Kikina (Roscosmos). Seven people aboard ISS after Crew-12's departure.",
      orgs: ["roscosmos", "nasa"], sources: ["nasa-ms29", "nasa-vv"] },
    { id: "tiangong-sz23", title: "Tiangong — Shenzhou-23", status: "active", when: "Launched May 24, 2026",
      detail: "Zhu Yangzhu (cmdr), Zhang Zhiyuan, Li Jiaying (Lai Ka-ying, first Hong Kong astronaut). One crew member is expected to stay on for a year-long mission (reported, not confirmed by CMSA).",
      orgs: ["cmsa"], sources: ["xinhua-sz23"] },
    { id: "crew12-return", title: "Crew-12 splashdown", status: "complete", when: "Oct 8, 2026",
      detail: "Jessica Meir, Jack Hathaway (NASA), Sophie Adenot (ESA), Andrey Fedyaev (Roscosmos) returned.",
      orgs: ["nasa", "spacex", "esa", "roscosmos"], sources: ["nasa-vv", "nasa-crew13"] },
  ].map((e) => ({ ...e, group: "In orbit now" } as Entry)).concat([
    { id: "starliner-1", title: "Boeing Starliner-1 (uncrewed)", status: "open", when: "~Dec 2026 / Jan 2027 (not firm)",
      detail: "Uncrewed flight to ISS (NASA: December–January time frame) to test thruster and propulsion fixes ahead of crewed certification.", orgs: ["boeing", "nasa", "ula"], sources: ["sfn-starliner"] },
    { id: "starliner-2", title: "Boeing Starliner-2 (crewed)", status: "open", when: "Mid-2028 (not firm)",
      detail: "First crewed rotation-class Starliner flight; NASA's Warren \"Woody\" Hoburg named commander, rest of crew not yet named.", orgs: ["boeing", "nasa", "ula"], sources: ["sfn-starliner"] },
    { id: "artemis-3", title: "Artemis III — LEO docking test", status: "open", when: "2027 (NASA targeting summer 2027; no date)",
      detail: "Crew named Oct 23: Randy Bresnik (commander), Luca Parmitano (ESA, pilot), Andre Douglas and Frank Rubio (mission specialists). Planned 14-day Orion flight in low Earth orbit (up to 17): docks with a Blue Moon MK2 test article (crew goes aboard for ~2 days), then a ~2-hour docking with a Starship V3 test article launched later. Isaacman said last month the mission was ~90 days behind schedule. SLS core stage was stacked between the boosters on Oct 28 (\"short stack\"); after checkouts it rolls to Pad 39B for a core-stage tanking test (no date). Isaacman (Oct 29): Artemis III \"must fly\" in 2027.",
      orgs: ["nasa", "spacex", "blue-origin", "esa"], sources: ["nasa-artemis3-ops", "nasa-artemis3-crew", "space-artemis3", "nasa-a3-core", "usat-isaacman"] },
    { id: "ax-5", title: "Axiom Mission 5 (Ax-5)", status: "open", when: "NET January 2027 (Axiom/NASA, Jan 30, 2026); no date",
      detail: "Fifth private astronaut mission to the ISS, launching from Kennedy on a SpaceX Dragon for up to 14 days docked. Crew not yet announced. Voyager Technologies handles payload integration.",
      orgs: ["axiom", "nasa", "spacex", "voyager"], sources: ["axiom-ax5"] },
    { id: "ms30", title: "Soyuz MS-30", status: "open", when: "March 2027 (Cosmonaut Training Center; no exact date)",
      detail: "Dmitry Petelin, Konstantin Borisov (Roscosmos), Deniz Burnham (NASA). Replaces MS-29.",
      orgs: ["roscosmos", "nasa"], sources: ["interfax-ms30", "nasa-ms29"] },
    { id: "sz24", title: "Shenzhou-24", status: "open", when: "\"At an appropriate time in the near future\" (CMSA, Nov 17); no official date (Pakistan's planning minister said Nov 25)",
      detail: "Next Tiangong rotation from Jiuquan. CMSA confirmed on Nov 7 that a Pakistani astronaut will fly as the crew's payload specialist — the first foreign national aboard Tiangong and China's first joint crew with a foreign astronaut. He will spend several days in orbit and return with the Shenzhou-23 crew. On Nov 17 the Shenzhou-24 spacecraft and its Long March 2F rocket were rolled to the launch pad at Jiuquan; Shenzhou-25 and another Long March 2F stand by as the rescue backup. Candidates: Muhammad Zeeshan Ali and Khurram Daud (one flies, one is backup); CMSA has not said which.",
      orgs: ["cmsa"], sources: ["xinhua-sz24-transfer", "gt-sz24", "chinadaily-sz24", "xinhua-sz24", "arabnews-sz24", "spacenews-sz24"] },
    { id: "gaganyaan-g1", title: "ISRO Gaganyaan G1 (uncrewed)", status: "open", when: "December 2026 target (ISRO chair, reported Nov 12); no date",
      detail: "First uncrewed test of India's crew capsule on HLVM3 from Sriharikota, carrying the Vyommitra robot. ISRO's chair said about 7,700 of 10,000 planned tests are done.",
      orgs: ["isro"], sources: ["idn-gaganyaan", "uni-gaganyaan"] },
  ].map((e) => ({ ...e, group: "Upcoming crew flights" } as Entry)))},
  { id: "stations", title: "Stations", entries: [
    { id: "iss", title: "International Space Station", status: "active",
      detail: "Expedition 75, seven aboard. Attached: Crew-13 Dragon, Soyuz MS-29, Progress 95 & 96, CRS-35 Cargo Dragon (Harmony zenith). Power upgrade complete: on spacewalk 101 (Nov 5, 6 h 59 min) Menon and Kutryk installed and deployed the 8th and final IROSA roll-out array on the starboard 3B channel, raising generating capacity from 160 kW to ~215 kW (18 spacewalks since 2021; the 286th ISS assembly/maintenance spacewalk). CRS-35 Dragon is packed for return; its Nov 18 undocking was called off for splashdown weather, next chance Thu Nov 19. Next arrivals: Cygnus XL NG-25 (NET Nov 29) and Progress 97 (not confirmed by Roscosmos).",
      orgs: ["nasa", "roscosmos", "esa", "jaxa", "csa", "northrop-grumman"], sources: ["nasa-vv", "nasa-eva101-done", "nasa-blog-1118", "nasa-crs35-departure", "nasa-ng-crs25-event"] },
    { id: "tiangong", title: "Tiangong", status: "active", detail: "Crewed by Shenzhou-23. Shenzhou-24 (with the first foreign visitor, a Pakistani payload specialist) rolled to the Jiuquan pad on Nov 17; CMSA says launch is \"at an appropriate time in the near future\" (no date).", orgs: ["cmsa"], sources: ["xinhua-sz23", "xinhua-sz24-transfer", "chinadaily-sz24"] },
  ]},
  { id: "cargo", title: "Cargo", entries: [
    { id: "crs-35", title: "SpaceX CRS-35 (Cargo Dragon)", status: "active", when: "Docked Oct 15; undocking NET Thu Nov 19, 12:05 p.m. EST (11:05 AM CT), weather permitting",
      detail: "Docked to Harmony space-facing port. Delivered the last pair of IROSA solar arrays, both now installed (Oct 29 and Nov 5). NASA and SpaceX stood down from the Nov 18 undocking because of unfavorable weather at the splashdown sites off California; the next weather review was set for noon EST Nov 18. It returns thousands of pounds of cargo, including a 3D-bioprinted blood vessel construct, frozen tumor organoids and antibiotic-resistant bacteria samples, for a Pacific splashdown.", orgs: ["spacex", "nasa"], sources: ["nasa-blog-1118", "nasa-crs35-departure", "spacex-crs35", "nasa-crs35-dock"] },
    { id: "progress", title: "Progress 95 & 96", status: "active", when: "P96 docked Sep 19, 2026",
      detail: "Both attached to ISS. Next: Progress 97 from Baikonur — NASA lists \"no earlier than fall 2026\"; launch trackers show Nov 24 but Roscosmos has not confirmed a date.", orgs: ["roscosmos"], sources: ["nasa-vv", "nasa-progress97"] },
    { id: "ng-24", title: "Cygnus NG-24", status: "complete", when: "Released Oct 9, 2026",
      detail: "Cygnus XL departed after a nearly six-month stay at Unity.", orgs: ["northrop-grumman", "nasa"], sources: ["nasa-vv", "nasa-ng-crs25"] },
    { id: "ng-25", title: "Cygnus XL NG-25 (NASA NG CRS-25)", status: "scheduled", when: "NET Sun Nov 29, 2026, 10:47 a.m. EST (9:47 AM CT)",
      detail: "Launches on a SpaceX Falcon 9 from SLC-40, Cape Canaveral. Canadarm2 will capture it and berth it to Unity's Earth-facing port; planned to stay until May 2027. About 11,000 lb of supplies and science.", orgs: ["northrop-grumman", "nasa", "spacex"], sources: ["nasa-ng-crs25-event", "nasa-ng-crs25"] },
    { id: "htv-x2", title: "JAXA HTV-X2", status: "open", when: "NASA: 2026; JAXA: FY2026 or later (no date)",
      detail: "H3 from Tanegashima. No firm date.", orgs: ["jaxa", "nasa"], sources: ["nasa-htvx2", "jaxa-schedule"] },
    { id: "dream-chaser", title: "Sierra Space Dream Chaser", status: "open", when: "Company now plans spring 2027 (not firm; depends on Vulcan)",
      detail: "FAA granted a reentry license (up to four landings a year at Vandenberg). First flight is a free-flyer demo (no ISS docking) on ULA Vulcan, which failed on Nov 15 and is under investigation, so timing hinges on Vulcan's return to flight.", orgs: ["sierra-space", "ula", "nasa"], sources: ["spacenews-dream-chaser", "ula-leo1-updates", "aiaa-dream-chaser"] },
    { id: "tianzhou", title: "Tianzhou-10 (Tiangong cargo)", status: "active", when: "Launched May 11, 2026",
      detail: "Docked at Tianhe aft port with ~6.2 t of supplies; planned to stay about 12 months. Next Tianzhou not dated.", orgs: ["cmsa"], sources: ["cmse-tz10"] },
  ]},
  { id: "moon", title: "The Moon", entries: [
    { id: "griffin-1", title: "Astrobotic Griffin-1", status: "open", when: "January 2027 (Voyager); trackers list NET Jan 6 — no official day",
      detail: "Completed acceptance testing (Oct 13); Voyager says it is on track to launch to the lunar south pole in January 2027. Falcon Heavy (CLPS), 10 payloads incl. Astrolab FLIP rover and Voyager's CubeRover, to Mons Mouton near the south pole. Astrobotic is now part of Voyager Technologies (acquired July 2026).",
      orgs: ["astrobotic", "voyager", "spacex", "nasa", "esa"], sources: ["voyager-moonbase", "nsf-griffin1", "voyager-q3", "voyager-griffin1"] },
    { id: "blue-moon-mk1", title: "Blue Moon MK1 pathfinder", status: "open", when: "Spring 2027 (reported; no date)",
      detail: "\"Endurance\" is assembled; flies on New Glenn after its return to flight, now planned for January 2027.", orgs: ["blue-origin", "nasa"], sources: ["ars-rr-1106", "aiaa-moonbase", "prior-brief"] },
    { id: "artemis-3-l", title: "Artemis III (LEO docking test)", status: "open", when: "2027 (NASA targeting summer 2027)",
      detail: "Tests Orion docking with both HLS test articles in LEO before crewed landings near the south pole in 2028, starting with Artemis IV. NASA has not yet chosen which lander flies Artemis IV; both providers plan lunar landing missions in 2028. Both landers must first make uncrewed lunar landing demos. SLS core stage and boosters stacked Oct 28; pad tanking test next.", orgs: ["nasa", "spacex", "blue-origin"], sources: ["nasa-artemis3-ops", "space-artemis3", "nasa-hls-iac", "nasa-a3-core"] },
    { id: "change-7", title: "Chang'e-7 (lunar south pole)", status: "open", when: "Postponed Aug 23, 2026; partners cite early 2027",
      detail: "China said it could not fly in its 2026 window; no official new date. Long March 5 has arrived at Wenchang.", orgs: ["cnsa"], sources: ["cnsa-ce7", "reuters-ce7", "chinadaily-ce7-lm5"] },
    { id: "im-next", title: "Intuitive Machines IM-3 (Nova-C \"Trinity\")", status: "open", when: "March/April 2027 (Intuitive Machines, Nov 12); no date",
      detail: "Heading to Reiner Gamma, flying with the company's first Altus-1 lunar relay satellite. Altus-2 through Altus-5 are now planned to launch together in 2028 on a NASA-provided rocket.", orgs: ["intuitive-machines", "nasa"], sources: ["lunr-q3", "aiaa-moonbase"] },
    { id: "firefly-bg2", title: "Firefly Blue Ghost Mission 2", status: "open", when: "Later in 2027 (NASA)", detail: "Far-side lander.",
      orgs: ["firefly", "nasa", "esa"], sources: ["aiaa-moonbase"] },
    { id: "chandrayaan", title: "ISRO lunar program (Chandrayaan-4 / -5)", status: "open", when: "Chandrayaan-4: 2027 (planned timeline; no date)",
      detail: "Chandrayaan-4 is a south-polar sample-return mission. Chandrayaan-5 (LUPEX) pairs an ISRO lander with a JAXA rover on a JAXA launcher; no date verified.", orgs: ["isro", "jaxa"], sources: ["pib-isro"] },
    { id: "clps-2", title: "NASA CLPS 2 lunar delivery contract", status: "active", when: "Awarded Nov 7, 2026; no CLPS 2 missions ordered yet",
      detail: "NASA picked eight companies — Blue Origin, Firefly Aerospace, Intuitive Machines, ispace-U.S., Lockheed Martin Space, Northrop Grumman Space Systems, SpaceX and Voyager Technologies — for a 10-year multiple-award (IDIQ) contract with a combined maximum value of $10 billion. They will build and operate landers and compete for individual delivery missions (task orders). NASA also raised the original CLPS contract from $2.6 billion to $4.2 billion; it runs through November 2028, with deliveries through November 2033. Separately, ispace signed an MoU with Nammo (Nov 12) on bulk supply of the LEROS engines for its ULTRA landers.",
      orgs: ["nasa", "blue-origin", "firefly", "intuitive-machines", "northrop-grumman", "spacex", "voyager"], sources: ["nasa-moonbase-awards", "space-moonbase-awards", "nasa-clps2", "ispace-nammo"] },
    { id: "promise", title: "NASA PROMISE nuclear-powered rover", status: "open", when: "Launch targeted late 2028 (NASA); 18-month mission",
      detail: "Six-wheeled south-pole rover announced Nov 7, built by JPL from spare flight parts and test models of the Curiosity and Perseverance Mars rovers; carries a drill to sample ice and other resources from ~1 m down. Nuclear power lets it work through lunar night and in permanently shadowed regions. Blue Origin will land it on a Blue Moon MK1 lander ($94 million base award plus a $140 million performance option).",
      orgs: ["nasa", "blue-origin"], sources: ["nasa-moonbase-awards", "space-moonbase-awards"] },
    { id: "moonbase-transport", title: "Moon Base transport & comms awards", status: "open", when: "Awarded Nov 7, 2026; flights not dated (Starship comms demo: 2028)",
      detail: "Six VADR task orders worth ~$1.3 billion to Arrow Science and Technology, Blue Origin and Impulse Space to move Moon Base cargo with orbital transfer vehicles (including CAPSTONE 02 and MoonFall scout drones), launching on New Glenn, Terran R and Falcon 9 with transfer vehicles from Blue Origin, Firefly, Impulse and Quantum Space. SpaceX will launch lunar communications satellites on a Starship to cislunar space in 2028.",
      orgs: ["nasa", "blue-origin", "spacex", "firefly"], sources: ["nasa-moonbase-awards"] },
    { id: "china-crewed-lunar", title: "China crewed lunar landing (Mengzhou + Lanyue)", status: "open", when: "No official dates; uncrewed test flights come first",
      detail: "Plan detailed at the 7th Manned Space Symposium (Oct 31–Nov 1): two Long March 10 launches from Wenchang put the Lanyue lander and Mengzhou crew ship in lunar orbit, where they dock; two astronauts land and drive a Tansuo rover while the third stays in orbit. CMSA says upcoming steps include a Long March 10 verification flight and first flights of Mengzhou and Lanyue.", orgs: ["cmsa"], sources: ["chinadaily-lunar-plan", "cgtn-cmsa-lunar", "spo-china-lunar"] },
  ]},
  { id: "launch", title: "Launch", entries: [
    { id: "falcon", title: "Falcon 9 / Falcon Heavy", status: "flying", detail: "Latest: Falcon 9 launched the classified USSF-432 mission from Vandenberg on Nov 6 (booster landed). Next ISS flight: Cygnus XL NG-25, NET Nov 29. Falcon Heavy flew NROL-97 Oct 1.", orgs: ["spacex"], sources: ["sfn-ussf432", "nasa-ng-crs25", "nasa-vv"] },
    { id: "starship", title: "Starship", status: "flying", when: "Flight 15: launched Nov 13, 2026, 4:47 PM CT; ship caught Nov 14, ~3:20 PM CT · Flight 16: no date",
      detail: "Flight 15 was the first time an orbital rocket's upper stage was caught back at its launch site: Ship 42 reached orbit, deployed 26 Starlink V3 satellites, flew 14 orbits for about 22.5 hours, then returned to Starbase and was caught by the Pad 2 tower arms. Super Heavy Booster 22 did not come back: its boostback burn ended early on low fuel mass (cause under investigation), its guidance aborted the catch, and it diverted to an offshore Gulf landing burn, after which its flight termination system fired. SpaceX has not announced a date, vehicles or site for Flight 16.", orgs: ["spacex"], sources: ["spacex-s15-result", "sfn-s15", "spacex-rtls"] },
    { id: "new-glenn", title: "New Glenn", status: "grounded", when: "Return to flight now planned January 2027 (CEO memo, Nov 4; no date)",
      detail: "Grounded after a May 2026 pad explosion. CEO Dave Limp told staff the return slipped from December to January because rebuilding LC-36 took longer, partly due to summer weather; the vehicle access tower is reassembled. Return flight to carry Blue Ring (per Bezos). On Nov 5 Blue Origin also unveiled a cheaper, more powerful Northstar engine to eventually replace BE-4 and a hydrogen kick stage for high-energy missions.", orgs: ["blue-origin"], sources: ["cnbc-new-glenn", "ars-rr-1106", "spacenews-ng-rtf", "prior-brief"] },
    { id: "vulcan", title: "Vulcan Centaur", status: "grounded", when: "Failed Nov 15, 2026 (Vulcan Leo 1); investigation under way, no return date",
      detail: "Return-to-flight mission LV-01 lifted off from SLC-41 at 12:40 p.m. EST (11:40 AM CT) Sunday Nov 15 with 40 Amazon Leo satellites and was lost about 10 minutes into flight — ULA's first outright mission failure. ULA's early findings (Nov 17): low booster (core stage) performance just after liftoff caused stage separation too low and too slow to reach orbit; the Centaur V upper stage and the six solid boosters (with their improved nozzles) performed normally. ULA leads the investigation with FAA oversight; the probe is focused on the liquid-fueled core stage.", orgs: ["ula", "amazon"], sources: ["ula-leo1-updates", "sfn-vulcan-fail", "spacenews-vulcan-core"] },
    { id: "atlas-v", title: "Atlas V", status: "flying", detail: "Last Amazon Leo Atlas launch LA-08 on Jul 2, 2026.", orgs: ["ula", "amazon"], sources: ["amazon-leo"] },
    { id: "ariane-6", title: "Ariane 6", status: "flying", when: "VA271: Mon Nov 23, 2026, window 11:09–11:38 UTC (5:09–5:38 AM CT)", detail: "10th flight, Ariane 64 with four P160C boosters, carries 36 Amazon Leo sats (LE-04) from Kourou.", orgs: ["arianespace", "esa", "amazon"], sources: ["arianespace-va271-window", "arianespace-le04"] },
    { id: "soyuz-2", title: "Soyuz-2", status: "flying", detail: "Launched MS-29 and Progress 96.", orgs: ["roscosmos"], sources: ["nasa-vv"] },
    { id: "electron-neutron", title: "Electron / Neutron", status: "open", when: "Electron: 100th launch Nov 14, 2026 · Neutron debut expected 2027",
      detail: "Electron flying; its 100th launch (\"The Mountain God Rises\", Nov 14 from New Zealand) put iQPS's YAMATSUMI-II radar satellite in orbit. Rocket Lab moved Neutron's first launch from 2026 to 2027 (Oct 14) and its Q3 report (Nov 9) repeats \"no earlier than 2027\", with 16 Neutron missions booked before the debut.", orgs: ["rocket-lab"], sources: ["rklb-electron-100", "rklb-neutron", "rklb-q3"] },
    { id: "h3", title: "H3", status: "flying", when: "Flight 10: Oct 20, 2026 (JST)",
      detail: "Launched JAXA's MMX Mars-moons sample-return probe successfully. Also the launcher for HTV-X.", orgs: ["jaxa"], sources: ["jaxa-mmx", "jaxa-schedule"] },
  ]},
  { id: "orbital-networks", title: "Orbital networks", entries: [
    { id: "starlink", title: "Starlink", status: "active", detail: "V3 satellites now deploying from Starship: 26 on Flight 14 (Sep 28) and 26 more on Flight 15 (Nov 13); SpaceX says all Flight 15 satellites made contact and began raising their orbits.", orgs: ["spacex"], sources: ["spacex-s15-result", "prior-brief"] },
    { id: "amazon-leo", title: "Amazon Leo (formerly Project Kuiper)", status: "active", when: "Next: Ariane 6 LE-04 Mon Nov 23, 2026 (36 satellites)",
      detail: "396 satellites deployed across 14 launches (latest Jul 2). The 40 satellites on Vulcan LV-01 were lost when the rocket failed on Nov 15; further Vulcan launches (Amazon bought 38) wait on ULA's investigation, and New Glenn launches wait on its return to flight (January 2027). Amazon has built more than 1,000 satellites. Initial service still planned for 2026, no date.",
      orgs: ["amazon", "arianespace", "ula", "spacex", "blue-origin"], sources: ["sfn-vulcan-fail", "ula-leo1-updates", "arianespace-va271-window", "amazon-leo", "cnbc-new-glenn"] },
  ]},
  { id: "suborbital", title: "Suborbital flight", entries: [
    { id: "new-shepard", title: "Blue Origin New Shepard", status: "paused", when: "Paused ≥2 years from Jan 2026",
      detail: "Last flight NS-38 on Jan 22, 2026.", orgs: ["blue-origin"], sources: ["spacedaily-subo"] },
    { id: "vg-delta", title: "Virgin Galactic Delta (Spaceship Apeiron)", status: "open", when: "First glide flight expected January 2027; first commercial spaceflight early Q2 2027 (Virgin Galactic, Nov 12)",
      detail: "Lead ship Apeiron arrived at Spaceport America on Oct 28 and is in integration testing ahead of flight test, then glide and rocket-powered test flights. Second ship expected to begin commercial flights late Q2/early Q3 2027. A new high-cadence launch hangar is planned to open in 2H 2028.", orgs: ["virgin-galactic"], sources: ["vg-q3", "vg-apeiron-home", "vg-apeiron"] },
  ]},
  { id: "future-stations", title: "Stations not in orbit yet", entries: [
    { id: "cld-rfp", title: "NASA Commercial LEO Destinations Phase 2", status: "open", when: "Final RFP Oct 9; proposals due Dec 8, 2026; awards ~Apr 15, 2027",
      detail: "Competition (CLDC) to succeed ISS.", orgs: ["nasa", "axiom", "vast", "starlab", "voyager", "blue-origin", "sierra-space"], sources: ["samgov-cldc", "nasa-cldc", "prior-brief"] },
    { id: "haven-1", title: "Vast Haven-1", status: "open", when: "2027 (Vast, Oct 6); earlier guidance Q1 2027",
      detail: "Single-module station, Falcon 9. ESA's Arnaud Prost confirmed for a Haven-1 mission.", orgs: ["vast", "spacex", "esa"], sources: ["vast-esa-mou", "vast-h1-q1", "prior-brief"] },
    { id: "axiom-station", title: "Axiom Station modules", status: "open", when: "2028 / 2029", detail: "Modules initially attach to ISS.", orgs: ["axiom", "nasa"], sources: ["prior-brief"] },
    { id: "starlab-st", title: "Starlab", status: "open", detail: "Voyager-led JV (with Airbus, Mitsubishi, MDA Space); launches fully outfitted on a single Starship flight before ISS retirement. No firm date verified.", orgs: ["starlab", "voyager", "spacex", "esa"], sources: ["voyager-starlab"] },
    { id: "orbital-reef", title: "Orbital Reef", status: "open", detail: "Blue Origin / Sierra Space concept; no date.", orgs: ["blue-origin", "sierra-space"], sources: [] },
  ]},
];

/** Outside the 8 jobs: humanity's farthest spacecraft. Distances from JPL Horizons
 *  (observer range, quantity 20) at 2026-11-18 14:00 UTC = 8:00 AM CT. 1 AU = 149,597,870.7 km. */
export const DEEP_SPACE: BriefingFunction = { id: "deep-space", title: "Deep space: Voyager", entries: [
  { id: "voyager-1", title: "Voyager 1", status: "active", when: "Launched Sep 5, 1977; in interstellar space since Aug 2012",
    detail: "Farthest human-made object. Radio signals take about 24.0 hours one way (just under 24 h). Operated by NASA JPL.",
    distances: [
      { from: "Earth", au: 173.14, km: 25_900_952_000, mi: 16_094_105_000 },
      { from: "Sun", au: 172.38, km: 25_787_843_000, mi: 16_023_823_000 },
    ], distancesAsOf: "Nov 18, 2026, 8:00 AM CT (14:00 UTC)",
    orgs: ["nasa"], sources: ["jpl-horizons", "nasa-voyager-where"] },
  { id: "voyager-2", title: "Voyager 2", status: "active", when: "Launched Aug 20, 1977; in interstellar space since Nov 2018",
    detail: "Only spacecraft to visit Uranus and Neptune. Radio signals take about 20.1 hours one way (20 h 5 min). Operated by NASA JPL.",
    distances: [
      { from: "Earth", au: 144.95, km: 21_683_948_000, mi: 13_473_780_000 },
      { from: "Sun", au: 144.50, km: 21_616_966_000, mi: 13_432_160_000 },
    ], distancesAsOf: "Nov 18, 2026, 8:00 AM CT (14:00 UTC)",
    orgs: ["nasa"], sources: ["jpl-horizons", "nasa-voyager-where"] },
]};

/** The 8 jobs plus sections shown below the map. */
export const ALL_SECTIONS: BriefingFunction[] = [...FUNCTIONS, DEEP_SPACE];

/** Following Wednesday strictly after the given ISO date (UTC-safe). */
export function nextWednesdayAfter(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  const add = ((3 - d.getUTCDay() + 7) % 7) || 7;
  d.setUTCDate(d.getUTCDate() + add);
  return d.toISOString().slice(0, 10);
}

/** Runtime validation: returns list of problems (empty = OK). */
export function validateBriefing(): string[] {
  const errs: string[] = [];
  const known = new Set<string>(ORGANIZATIONS.map((o) => o.id));
  const srcIds = new Set(SOURCES.map((s) => s.id));
  const used = new Set<string>();
  const entryIds = new Set<string>();
  for (const id of ORG_IDS) if (!known.has(id)) errs.push(`ORG_IDS has ${id} with no ORGANIZATIONS record`);
  for (const f of ALL_SECTIONS) for (const e of f.entries) {
    if (entryIds.has(e.id)) errs.push(`duplicate entry id ${e.id}`);
    entryIds.add(e.id);
    if (e.orgs.length === 0) errs.push(`${e.id} has no orgs`);
    for (const o of e.orgs) { if (!known.has(o)) errs.push(`${e.id} references unknown org ${o}`); used.add(o); }
    for (const s of e.sources) if (!srcIds.has(s)) errs.push(`${e.id} references unknown source ${s}`);
  }
  for (const o of ORGANIZATIONS) if (!used.has(o.id)) errs.push(`org ${o.id} has no role in any function`);
  return errs;
}

/** All roles for one org across functions. */
export function rolesFor(id: OrgId) {
  return ALL_SECTIONS.map((f) => ({ fn: f, entries: f.entries.filter((e) => e.orgs.includes(id)) })).filter((r) => r.entries.length);
}

export const ALL_ENTRIES = ALL_SECTIONS.flatMap((f) => f.entries.map((e) => ({ ...e, fnId: f.id, fnTitle: f.title })));
export const findEntry = (id: string) => ALL_ENTRIES.find((e) => e.id === id);
