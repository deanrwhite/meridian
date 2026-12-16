// Meridian spaceflight briefing data. All facts as of LAST_UPDATE_ISO.
// RULES:
//  1. Every entry's `orgs` must reference ids in ORG_IDS. This is enforced at
//     compile time (OrgId union type) and at runtime by validateBriefing().
//  2. An organization appears in EVERY function where it has a role.
//     validateBriefing() also checks each org is used at least once.
//  3. Use status "open" whenever no date is firm. Never invent launch dates.

export const LAST_UPDATE_ISO = "2026-12-16";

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
  { id: "jpl-horizons", publisher: "NASA JPL", title: "JPL Horizons ephemeris API (Voyager 1 = -31, Voyager 2 = -32; observer range at 2026-12-16 14:00 UTC)", url: "https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='-31'&EPHEM_TYPE='OBSERVER'&CENTER='500@399'&START_TIME='2026-12-16%2014:00'&STOP_TIME='2026-12-16%2015:00'&STEP_SIZE='1h'&QUANTITIES='20'" },
  { id: "nasa-voyager-where", publisher: "NASA", title: "Where Are Voyager 1 and Voyager 2 Now? (live tracker)", url: "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/" },
  { id: "nasa-artemis3-ops", publisher: "NASA", title: "NASA's Artemis III Mission to Test Future Moon Lander Operations (Oct 23, 2026)", url: "https://www.nasa.gov/missions/artemis/nasas-artemis-iii-mission-to-test-future-moon-lander-operations/" },
  { id: "nasa-artemis3-crew", publisher: "NASA", title: "Our Artemis III Crew", url: "https://www.nasa.gov/our-artemis-iii-crew/" },
  { id: "space-artemis3", publisher: "Space.com", title: "NASA lays out plan for Artemis 3 moon-lander test flight — but when will it launch? (Oct 23, 2026)", url: "https://www.space.com/space-exploration/artemis/nasa-lays-out-plan-for-artemis-3-moon-lander-test-flight-but-when-will-it-launch" },
  { id: "nasa-blog-1026", publisher: "NASA", title: "Week Begins with Robotics Prep for Spacewalk and Advanced Research (Oct 26, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/10/26/week-begins-with-robotics-prep-for-spacewalk-and-advanced-research/" },
  { id: "spacex-launches", publisher: "SpaceX", title: "SpaceX launches page (Crew-13 return April 2027; upcoming LF-04 Dec 19, Starlink Dec 19 and Dec 22, Starship Flight 16 Dec 20, USSF-491 undated; checked Dec 16, 2026)", url: "https://www.spacex.com/launches/" },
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
  { id: "ula-leo1-updates", publisher: "ULA", title: "Vulcan Leo 1 updates (anomaly Nov 15; preliminary findings Nov 17 and Nov 18, 2026)", url: "https://blog.ulalaunch.com/blog/vulcan-leo-1-updates" },
  { id: "sfn-vulcan-fail", publisher: "Spaceflight Now", title: "ULA suffers first outright failure with loss of Vulcan rocket carrying 40 Amazon Leo satellites (Nov 15, 2026)", url: "https://spaceflightnow.com/2026/11/15/ula-suffers-first-total-mission-failure-with-loss-of-vulcan-rocket-carrying-40-amazon-leo-satellites/" },
  { id: "spacenews-vulcan-core", publisher: "SpaceNews", title: "ULA CEO says Vulcan failure probe focused on liquid core booster (Nov 17, 2026)", url: "https://spacenews.com/ula-ceo-says-vulcan-failure-probe-focused-on-liquid-core-booster/" },
  { id: "arianespace-va271-window", publisher: "Arianespace", title: "Mission VA271: Launch window on November 23, 2026 (Nov 18, 2026)", url: "https://www.arianespace.com/news/mission-va271-launch-window-on-november-23-2026/" },
  { id: "nasa-crs35-departure", publisher: "NASA", title: "NASA to Cover 35th SpaceX Resupply Mission Space Station Departure (Nov 17, 2026; Nov 18 attempt stood down)", url: "https://www.nasa.gov/news-release/nasa-to-cover-35th-spacex-resupply-mission-space-station-departure/" },
  { id: "nasa-blog-1118", publisher: "NASA", title: "NASA, SpaceX Stand Down from Dragon's Undocking on Wednesday (Nov 18, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/18/nasa-spacex-stand-down-from-dragons-undocking-on-wednesday/" },
  { id: "spacex-crs35", publisher: "SpaceX", title: "CRS-35 mission page (complete: splashdown Sat Nov 21, 2026)", url: "https://www.spacex.com/launches/crs35/" },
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
  { id: "arianespace-va271-success", publisher: "Arianespace", title: "Arianespace successfully launches another 36 Amazon Leo satellites on Ariane 6's 10th flight (Nov 24, 2026)", url: "https://newsroom.arianespace.com/arianespace-successfully-launches-another-36-amazon-leo-satellites-on-ariane-6s-10th-flight/" },
  { id: "arianespace-va271-resched", publisher: "Arianespace", title: "Mission VA271/LE-04: Ariane 6 launch rescheduled for November 24, 2026 (Nov 23 ground-system event)", url: "https://www.arianespace.com/news/mission-va271-le-04-ariane-6-launch-rescheduled-for-november-24-2026/" },
  { id: "sfn-va271", publisher: "Spaceflight Now", title: "Arianespace launches 36 Amazon Leo sats amid rocket crunch (Nov 24, 2026)", url: "https://spaceflightnow.com/2026/11/23/live-coverage-arianespaces-launches-amazon-leo-sats-amid-rocket-crunch/" },
  { id: "ars-amazon-f9", publisher: "Ars Technica", title: "Amazon discovers Falcon 9 and Ariane 6 can deliver when nobody else can (Nov 24, 2026; 432 satellites, next Falcon 9 in December)", url: "https://arstechnica.com/space/2026/11/amazon-surges-launches-with-rival-spacex-after-ula-fails-to-deliver/" },
  { id: "nasa-crs35-undock", publisher: "NASA", title: "Dragon Undocks from Station Packed With Science and Cargo (Nov 20, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/20/dragon-undocks-from-station-packed-with-science-and-cargo/" },
  { id: "nasa-crs35-splash", publisher: "NASA", title: "Dragon Returns to Earth Packed With Science and Cargo (Nov 21, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/21/dragon-returns-to-earth-packed-with-science-and-cargo/" },
  { id: "nasa-progress97-launch", publisher: "NASA", title: "Progress Cargo Craft Lifts Off to Resupply Expedition 75 Crew (Nov 24, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/24/progress-cargo-craft-lifts-off-to-resupply-expedition-75-crew/" },
  { id: "nasa-blog-1124", publisher: "NASA", title: "Crew Awaits Thanksgiving Day Delivery as Another Cargo Craft Nears Launch (Nov 24, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/24/crew-awaits-thanksgiving-day-delivery-as-another-cargo-craft-nears-launch/" },
  { id: "nasa-ng-crs25-coverage", publisher: "NASA", title: "NASA Sets Coverage for Northrop Grumman CRS-25 Launch, Prelaunch (Nov 18, 2026; capture Tue Dec 1)", url: "https://www.nasa.gov/news-release/nasa-sets-coverage-for-northrop-grumman-crs-25-launch-prelaunch/" },
  { id: "spacex-ng25", publisher: "SpaceX", title: "NG-25 mission page (Sun Nov 29, 10:47 a.m. ET; backup Mon Nov 30, 10:24 a.m. ET)", url: "https://www.spacex.com/launches/ng25" },
  { id: "spacex-ussf266", publisher: "SpaceX", title: "USSF-266 mission (Falcon 9, Vandenberg, Nov 24, 2026)", url: "https://www.spacex.com/launches/ussf266" },
  { id: "xinhua-sz24-launch", publisher: "Xinhua", title: "Launch of Shenzhou-24 crewed spaceship a complete success: CMSA (Nov 25, 2026)", url: "https://english.news.cn/20261125/54552aa59bee44488b1c824e77b91d6e/c.html" },
  { id: "xinhua-sz24-crew", publisher: "Xinhua", title: "China unveils Shenzhou-24 crew, including first foreign astronaut (CMSA, Nov 24, 2026)", url: "https://english.news.cn/20261124/9a10d690b5d54cec8def756e504d76b3/c.html" },
  { id: "reuters-sz24", publisher: "Reuters", title: "Pakistani astronaut becomes first foreigner to board China's Tiangong space station (Nov 25, 2026)", url: "https://www.reuters.com/3fec1b0a85a0/science/chinas-shenzhou-24-space-flight-takes-off-with-pakistani-national-first-foreign-2026-11-25/" },
  { id: "xinhua-zhu-year", publisher: "Xinhua", title: "Chinese astronaut to carry out year-long in-orbit stay experiment (CMSA, Nov 24, 2026)", url: "https://english.news.cn/20261124/43fbb360269c4c25a34e6aa7e04eb2ff/c.html" },
  { id: "xinhua-sz23-return", publisher: "Xinhua", title: "First astronaut from China's Hong Kong to return to Earth after completing spaceflight mission (CMSA, Nov 24, 2026)", url: "https://english.news.cn/20261124/cc3494da34a34866b5dd7e59a07f4ad7/c.html" },
  { id: "singtao-sz23-return", publisher: "Sing Tao Daily", title: "Shenzhou-23 return window reported around early Nov 30 (Beijing time), unofficial (Nov 24, 2026)", url: "https://www.singtaousa.com/2026/11/24/news/china/shenzhou-23-astronaut-lai-returns/" },
  { id: "sfn-vulcan-fuel", publisher: "Spaceflight Now", title: "Vulcan failure investigation focuses on 'inadequate fuel supply' to booster engines (Nov 18, 2026)", url: "https://spaceflightnow.com/2026/11/18/vulcan-failure-investigation-focuses-on-inadequate-fuel-supply-to-booster-engines/" },
  { id: "spo-asap-starliner", publisher: "SpacePolicyOnline", title: "NASA Safety Panel Concerned About Artemis IV, Future Access to LEO (Oct 22, 2026; Starliner-1 NET mid-January)", url: "https://spacepolicyonline.com/news/nasa-safety-panel-concerned-about-artemis-iv-future-access-to-leo/" },
  { id: "govtribe-cldc", publisher: "GovTribe (SAM.gov data)", title: "CLDC RFP 80JSC027R0004 Amendment 1 (Nov 9, 2026): proposals due Dec 14, 2026, 1:00 PM CT", url: "https://govtribe.com/opportunity/federal-contract-opportunity/commercial-low-earth-orbit-leo-destination-contract-cldc-request-for-proposal-80jsc027r0004" },
  { id: "indiatoday-gaganyaan", publisher: "India Today", title: "Gaganyaan first uncrewed launch unlikely before February 2027, ISRO officials say (Nov 20, 2026)", url: "https://www.indiatoday.in/science/story/gaganyaan-mission-delay-first-uncrewed-isro-launch-unlikely-before-february-2027-3043002-2026-11-20" },
  { id: "newsdrum-gaganyaan", publisher: "NewsDrum (PTI)", title: "'Gaganyaan not delayed, rocket ready, orbital module work underway': ISRO chief (Nov 24, 2026)", url: "https://www.newsdrum.in/national/gaganyaan-not-delayed-rocket-ready-orbital-module-work-underway-isro-chief-12837783" },
  { id: "rklb-night-owls", publisher: "Rocket Lab", title: "Night Owls Never Sleep (Electron, launched Nov 27, 2026, 1:15 p.m. NZDT / 00:15 UTC; 101st launch)", url: "https://rocketlabcorp.com/missions/launches/night-owls-never-sleep/" },
  { id: "cmse-sz23-landing", publisher: "CMSA", title: "神舟二十三号载人飞船返回舱成功着陆 (Shenzhou-23 return capsule lands, Nov 30, 2026)", url: "https://www.cmse.gov.cn/xwzx/202611/t20261130_57959.html" },
  { id: "xinhua-sz23-landing", publisher: "Xinhua", title: "Shenzhou-23 return capsule touches down, astronauts all sound (Nov 30, 2026)", url: "https://english.news.cn/20261130/99124c234c444a2fb0a27accaa06868f/c.html" },
  { id: "chinadaily-sz23-landing", publisher: "China Daily", title: "China's Shenzhou XXIII return capsule touches down on Earth (Nov 30, 2026)", url: "http://subsites.chinadaily.com.cn/innermongolia/2026-11/30/c_1232060.htm" },
  { id: "nasa-progress97-dock", publisher: "NASA", title: "Progress Cargo Craft Docks to Station on Thanksgiving Day (Nov 26, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/11/26/progress-cargo-craft-docks-to-station-on-thanksgiving-day/" },
  { id: "nasa-ng-crs25-launch", publisher: "NASA", title: "NASA Science, Cargo Launch Aboard Northrop Grumman CRS-25 (Nov 29, 2026)", url: "https://www.nasa.gov/news-release/nasa-science-cargo-launch-aboard-northrop-grumman-crs-25/" },
  { id: "nasa-ng25-capture", publisher: "NASA", title: "Cygnus XL Cargo Craft Captured with Robotic Arm (Dec 1, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/12/01/cygnus-xl-cargo-craft-captured-with-robotic-arm/" },
  { id: "nasa-ng25-installed", publisher: "NASA", title: "Cygnus XL Installed on Station for Cargo Operations (Dec 1, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/12/01/cygnus-xl-installed-on-station-for-cargo-operations/" },
  { id: "spacex-ussf380", publisher: "SpaceX", title: "USSF-380 Mission (Falcon 9, SLC-4E, Nov 29, 2026)", url: "https://www.spacex.com/launches/ussf-380" },
  { id: "space-starlink-nov", publisher: "Space.com", title: "SpaceX goes a full month without a Falcon 9 Starlink launch (Dec 1, 2026)", url: "https://www.space.com/space-exploration/launches-spacecraft/a-vision-of-the-future-spacex-goes-a-full-month-without-a-falcon-9-starlink-launch" },
  { id: "rklb-101-success", publisher: "Rocket Lab", title: "MISSION SUCCESS: Rocket Lab Launches 101st Electron Mission (Nov 27, 2026)", url: "https://rocketlabcorp.com/updates/mission-success-rocket-lab-launches-101st-electron-mission/" },
  { id: "starlust-ng-cadena", publisher: "Starlust", title: "New Glenn 2027 return flight delayed by couple of weeks, according to CADENA (range schedule NET Jan 22, 2027; reported, not official)", url: "https://starlust.org/blue-origins-new-glenn-2027-return-flight-delayed-by-couple-of-weeks/" },
  { id: "xinhua-lunar-1124", publisher: "Xinhua (via ICSTI)", title: "China steadily advances lunar exploration endeavors (CMSA briefing, Nov 24, 2026)", url: "https://en.ncsti.gov.cn/Latest/news/202611/t20261124_265389.html" },
  { id: "ars-china-lunar-timeline", publisher: "Ars Technica", title: "China publicly discloses plan for a lunar landing within three years (Nov 2, 2026)", url: "https://arstechnica.com/space/2026/11/china-releases-timeline-for-lunar-landing-on-the-moon-targeting-before-2030/" },
  { id: "geekwire-orbital-reef", publisher: "GeekWire", title: "Blue Origin puts its space station plans on hold to concentrate on moon missions instead (Nov 13, 2026)", url: "https://www.geekwire.com/2026/blue-origin-space-station-on-hold-moon/" },
  { id: "spacenews-bo-cld", publisher: "SpaceNews", title: "Blue Origin bows out of NASA commercial space station competition (Nov 13, 2026)", url: "https://spacenews.com/blue-origin-bows-out-of-nasa-commercial-space-station-competition/" },
  { id: "axiom-redwire-module2", publisher: "Axiom Space", title: "Redwire awarded follow-on ROSA contract for Axiom Station's second module (Oct 5, 2026; first module launch planned 2028)", url: "https://axiomspace.com/release/redwire-follow-on-contract-second-module" },
  { id: "sfn-electron-101", publisher: "Spaceflight Now", title: "Rocket Lab Electron launch marks new record for small-lift rocket (Nov 28, 2026)", url: "https://spaceflightnow.com/2026/11/28/rocket-lab-electron-launch-marks-new-record-for-small-lift-rocket/" },
  { id: "spacex-mdachorus", publisher: "SpaceX", title: "MDA Space – MDA CHORUS Mission (Falcon 9, SLC-40, Dec 4, 2026, 7:55 a.m. ET)", url: "https://www.spacex.com/launches/mdachorus" },
  { id: "spacex-nrol132", publisher: "SpaceX", title: "NROL-132 Mission (Falcon 9, SLC-4E, Dec 5, 2026, 1:00 p.m. PT)", url: "https://www.spacex.com/launches/nrol132" },
  { id: "nro-nrol132", publisher: "NRO", title: "NRO successfully launches 16th proliferated architecture mission with NROL-132 (Dec 5, 2026)", url: "https://www.nro.gov/news-media-featured-stories/news-media-press-releases/Archived-Press-Releases/Press-Release-Article/Article/4669566/nro-successfully-launches-16th-proliferated-architecture-mission-with-nrol-132/" },
  { id: "spacex-oneweb21", publisher: "SpaceX", title: "OneWeb Launch 21 Mission (Falcon 9, SLC-4E, Dec 7, 2026, 7:50 a.m. PT)", url: "https://www.spacex.com/launches/oneweblaunch21" },
  { id: "spacenews-oneweb21", publisher: "SpaceNews", title: "Eutelsat begins OneWeb replenishment with Falcon 9 launch (Dec 7, 2026)", url: "https://spacenews.com/eutelsat-begins-oneweb-replenishment-with-falcon-9-launch/" },
  { id: "spacex-starlink-1218", publisher: "SpaceX", title: "Starlink Mission (Falcon 9, 27 satellites, SLC-4E; now Sat Dec 19, 2026, 11:35–15:35 ET)", url: "https://www.spacex.com/launches/sl-15-21" },
  { id: "space-s43-static", publisher: "Space.com", title: "SpaceX gets fired up for its next Starship launch with full duration upper stage engine test (Dec 8, 2026)", url: "https://www.space.com/space-exploration/launches-spacecraft/spacex-gets-fired-up-for-its-next-starship-launch-with-full-duration-upper-stage-engine-test-video" },
  { id: "bo-gs2-hotfire", publisher: "Blue Origin", title: "New Glenn's Second Stage Completes First Hotfire at Stennis (Dec 4, 2026)", url: "https://www.blueorigin.com/news/new-glenn-second-stage-completes-first-hotfire-at-stennis" },
  { id: "bo-series-a", publisher: "Blue Origin", title: "Blue Origin Raises More Than $10 Billion in Oversubscribed Series A (Dec 7, 2026)", url: "https://www.blueorigin.com/news/blue-origin-raises-more-than-10-billion-in-series-a" },
  { id: "bo-amazon-120", publisher: "Blue Origin", title: "Amazon Leo Secures 120 Incremental New Glenn Launches Beginning in 2029 (Dec 3, 2026)", url: "https://www.blueorigin.com/news/amazon-leo-secures-120-incremental-new-glenn-launches" },
  { id: "amazon-bo-120", publisher: "Amazon", title: "Amazon and Blue Origin sign 120-launch contract to deploy more than 5,000 next-generation Leo satellites (Dec 3, 2026)", url: "https://www.aboutamazon.com/news/amazon-leo/amazon-leo-blue-origin-launch-deal" },
  { id: "arianespace-va272", publisher: "Arianespace", title: "Arianespace to launch Europe's Metop-SGB1 weather satellite aboard Ariane 6 on 17 December 2026 (Nov 25, 2026)", url: "https://newsroom.arianespace.com/arianespace-to-launch-europes-metop-sgb1-weather-satellite-aboard-ariane-6-on-17-december-2026/?lang=eng" },
  { id: "cnes-va272", publisher: "CNES / Centre Spatial Guyanais", title: "VA272 mission: how to watch the launch (Dec 17, 21:36 local = Dec 18, 00:36 UTC)", url: "https://centrespatialguyanais.cnes.fr/en/assister-au-lancement-va272" },
  { id: "nasa-asi-mph", publisher: "NASA", title: "NASA, Italian Space Agency Partner to Build, Launch Moon Base Habitat (Dec 8, 2026)", url: "https://www.nasa.gov/news-release/nasa-italian-space-agency-partner-to-build-launch-moon-base-habitat/" },
  { id: "spacenews-asi-mph", publisher: "SpaceNews", title: "NASA and Italy sign agreement on lunar habitat (Dec 9, 2026)", url: "https://spacenews.com/nasa-and-italy-sign-agreement-on-lunar-habitat/" },
  { id: "kyodo-htvx2-fy27", publisher: "Kyodo (via Minami-Nippon Shimbun)", title: "新型補給機打ち上げ、27年度に 宇宙基本計画工程表改定へ (HTV-X2 launch slips from FY2026 to FY2027 in draft revised Basic Plan on Space Policy roadmap, Dec 4, 2026)", url: "https://373news.com/news/national/detail/2026120401001696" },
  { id: "vast-haven1-page", publisher: "Vast", title: "Haven-1 (\"targeted to launch in 2027\")", url: "https://www.vastspace.com/haven-1" },
  { id: "spacex-nrol53", publisher: "SpaceX", title: "NROL-53 Mission (Falcon 9, SLC-4E, Dec 11, 2026, 6:00 a.m. PT)", url: "https://www.spacex.com/launches/nrol53" },
  { id: "spacex-ussf321", publisher: "SpaceX", title: "USSF-321 Mission (Falcon 9, SLC-4E, Dec 13, 2026, 6:10 p.m. PT)", url: "https://www.spacex.com/launches/ussf321" },
  { id: "spacex-flight16", publisher: "SpaceX", title: "Starship Flight 16 (as soon as Sun Dec 20, 2026, window opens 3:00 p.m. CT; also Dec 21, 22, then Jan 4)", url: "https://www.spacex.com/launches/starship-flight-16" },
  { id: "ars-flight16", publisher: "Ars Technica", title: "SpaceX's next Starship flight will shut main engines down 1 second earlier (Dec 14, 2026)", url: "https://arstechnica.com/space/2026/12/spacex-sets-next-starship-flight-for-sunday-with-tweaks-to-catch-booster/" },
  { id: "nsf-flight16-b24", publisher: "NASASpaceFlight", title: "Starship Flight 16 completes pre-flight testing as Booster 24 arrives at KSC (Dec 13, 2026)", url: "https://www.nasaspaceflight.com/2026/12/flight-16-testing-booster-24-arrives-ksc/" },
  { id: "spacex-lf04", publisher: "SpaceX", title: "LF-04 Mission (Falcon 9, SLC-40, Sat Dec 19, 2026, 3:53–6:18 a.m. ET; backup Dec 20)", url: "https://www.spacex.com/launches/lf-04" },
  { id: "amazon-relativity", publisher: "Amazon", title: "Amazon Leo adds Relativity Space to its launch lineup with 70+ Terran R launches (Dec 10, 2026)", url: "https://www.aboutamazon.com/news/amazon-leo/amazon-leo-relativity-space-terran-r-launches" },
  { id: "reuters-relativity", publisher: "Reuters", title: "Amazon books at least 28 rocket launches with Relativity Space (Dec 10, 2026)", url: "https://www.reuters.com/legal/transactional/amazon-books-least-28-rocket-launches-with-relativity-space-2026-12-10/" },
  { id: "rklb-102", publisher: "Rocket Lab", title: "MISSION SUCCESS: Rocket Lab Launches 102nd Electron Mission and 23rd Launch in 2026 (Dec 15, 2026 NZDT)", url: "https://rocketlabcorp.com/updates/mission-success-rocket-lab-launches-102nd-electron-mission-and-23rd-launch-in-2026/" },
  { id: "vast-cld-proposal", publisher: "Vast", title: "Vast Submits Proposal to NASA's Commercial LEO Destinations (CLD) Program (Dec 15, 2026)", url: "https://www.vastspace.com/updates/vast-submits-proposal-to-nasas-commercial-leo-destinations-cld-program" },
  { id: "ars-pam-transport", publisher: "Ars Technica", title: "The looming shortage of astronaut transportation is no longer theoretical (Dec 14, 2026)", url: "https://arstechnica.com/space/2026/12/two-of-nasas-next-three-private-astronaut-missions-have-no-ride-to-space/" },
  { id: "axiom-gravitics", publisher: "Axiom Space", title: "Gravitics and Axiom Space announce $270 million expanded cargo services agreement for Axiom Station (Dec 15, 2026)", url: "https://axiomspace.com/release/gravitics-and-axiom-space-announce-cargo-services-agreement" },
  { id: "nasa-a3-shortstack", publisher: "NASA", title: "NASA Invites Media to Artemis III Short Stack Tanking Test (Dec 9, 2026; rollout NET Mon Dec 28)", url: "https://www.nasa.gov/news-release/nasa-invites-media-to-artemis-iii-short-stack-tanking-test/" },
  { id: "nasa-starliner1-media", publisher: "NASA", title: "NASA Invites Media to Boeing's Starliner Launch (Dec 14, 2026; as early as January 2027, no official target date)", url: "https://www.nasa.gov/news-release/nasa-invites-media-to-boeings-starliner-launch/" },
  { id: "avweek-raven", publisher: "Aviation Week", title: "Blue Origin Renamed Raven Spacecraft In Testing Prior To Launch (Dec 15, 2026)", url: "https://aviationweek.com/space/launch-vehicles-propulsion/blue-origin-renamed-raven-spacecraft-testing-prior-launch" },
  { id: "indiatoday-gaganyaan-chute", publisher: "India Today", title: "Isro tests main parachute that will land Gaganyaan astronauts returning from space (Dec 16, 2026; test Dec 15)", url: "https://www.indiatoday.in/science/gaganyaan-mission/story/isro-tests-main-parachute-that-will-land-gaganyaan-astronauts-from-space-3062106-2026-12-16" },
  { id: "dafeng-yangliwei", publisher: "Dafeng News (via NetEase), citing Southern Metropolis Daily", title: "杨利伟：关键性技术已突破，在2030年前，一定会看到我国航天员在月球上的身姿 (Yang Liwei at Zhuhai Airshow, Dec 11, 2026)", url: "https://www.163.com/dy/article/LDVCS65P05561G0D.html" },
  { id: "nasa-blog-1214", publisher: "NASA", title: "Biotechnology, Spacewalk Gear Start the Week for Expedition 75 (Dec 14, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/12/14/biotechnology-spacewalk-gear-start-the-week-for-expedition-75/" },
  { id: "nasa-blog-1215", publisher: "NASA", title: "Cosmic Particle Detector, Spacesuits Keep Station Crew Focused (Dec 15, 2026)", url: "https://www.nasa.gov/blogs/spacestation/2026/12/15/cosmic-particle-detector-spacesuits-keep-station-crew-focused/" },
  { id: "esa-metopsgb1-fairing", publisher: "ESA", title: "MetOp Second Generation-B1 sealed in rocket fairing (Dec 15, 2026)", url: "https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/meteorological-missions/metop-second-generation/metop-second-generation-b1-sealed-in-rocket-fairing" },
];

export const FUNCTIONS: BriefingFunction[] = [
  { id: "flying-people", title: "Flying people", entries: [
    { id: "iss-crew13", title: "ISS — SpaceX Crew-13", status: "active", when: "Arrived Oct 1, 2026; return planned April 2027 (SpaceX)",
      detail: "Jessica Watkins, Luke Delaney (NASA), Joshua Kutryk (CSA), Sergey Teteryatnikov (Roscosmos). Expedition 75. Kutryk and Anil Menon completed US spacewalks 100 (Oct 29, 7 h 11 min) and 101 (Nov 5, 6 h 59 min; Menon's fifth, Kutryk's second), installing the last two roll-out solar arrays; Watkins and Delaney supported from inside.",
      orgs: ["nasa", "spacex", "csa", "roscosmos"], sources: ["nasa-crew13", "nasa-eva101-done", "csa-eva-1105", "spacex-launches"] },
    { id: "iss-ms29", title: "ISS — Soyuz MS-29", status: "active", when: "Docked Jul 14, 2026; return planned April 2027",
      detail: "Anil Menon (NASA), Pyotr Dubrov, Anna Kikina (Roscosmos). Seven people aboard ISS after Crew-12's departure.",
      orgs: ["roscosmos", "nasa"], sources: ["nasa-ms29", "nasa-vv"] },
    { id: "tiangong-sz23", title: "Tiangong — Shenzhou-23 return", status: "complete", when: "Undocked Nov 29, 11:42 p.m. Beijing (9:42 AM CT); landed at Dongfeng Nov 30, 5:21 a.m. Beijing (Sun Nov 29, 3:21 PM CT)",
      detail: "Zhang Zhiyuan and Li Jiaying (Lai Ka-ying, first Hong Kong astronaut) came home after 189 days in orbit, bringing Pakistan's Muhammad Zeeshan Ali back after his 5-day visit; CMSA says all three are in good health and calls it the completion of China's first joint flight with a foreign astronaut. Shenzhou-23 launched May 24, 2026; the crew made one spacewalk. Commander Zhu Yangzhu stayed aboard Tiangong for China's first year-long stay.",
      orgs: ["cmsa"], sources: ["cmse-sz23-landing", "xinhua-sz23-landing", "chinadaily-sz23-landing", "xinhua-zhu-year", "xinhua-sz23"] },
    { id: "sz24", title: "Tiangong — Shenzhou-24", status: "active", when: "Launched Nov 25, 2026, 8:18 a.m. Beijing (Nov 24, 6:18 PM CT); about six months planned",
      detail: "Now aboard: Tang Hongbo (commander, his third Tiangong visit), Wu Yi (first flight) and Zhu Yangzhu, who stayed on from Shenzhou-23 for China's first year-long stay. Payload specialist Muhammad Zeeshan Ali — Pakistan's first astronaut and the first foreign national aboard Tiangong — flew up with Shenzhou-24, ran China–Pakistan experiments for 5 days and returned on Shenzhou-23 on Nov 30. More than 90 experiments are planned for the mission.",
      orgs: ["cmsa"], sources: ["xinhua-sz24-launch", "xinhua-sz24-crew", "cmse-sz23-landing", "xinhua-zhu-year", "reuters-sz24"] },
    { id: "crew12-return", title: "Crew-12 splashdown", status: "complete", when: "Oct 8, 2026",
      detail: "Jessica Meir, Jack Hathaway (NASA), Sophie Adenot (ESA), Andrey Fedyaev (Roscosmos) returned.",
      orgs: ["nasa", "spacex", "esa", "roscosmos"], sources: ["nasa-vv", "nasa-crew13"] },
  ].map((e) => ({ ...e, group: "In orbit now" } as Entry)).concat([
    { id: "starliner-1", title: "Boeing Starliner-1 (uncrewed)", status: "open", when: "As early as January 2027 (NASA, Dec 14); official launch target not set",
      detail: "Uncrewed engineering flight to the ISS on a ULA Atlas V from SLC-41, Cape Canaveral, to evaluate the system's performance and inform redesigns needed for crew rotations as early as 2028; it will also carry some cargo. NASA opened media accreditation on Dec 14 \"to protect launch opportunities throughout January\" and says teams are completing mission readiness assessments. NASA's safety panel had said on Oct 22 it would be no earlier than mid-January.", orgs: ["boeing", "nasa", "ula"], sources: ["nasa-starliner1-media", "spo-asap-starliner", "sfn-starliner"] },
    { id: "starliner-2", title: "Boeing Starliner-2 (crewed)", status: "open", when: "Mid-2028 (not firm)",
      detail: "First crewed rotation-class Starliner flight; NASA's Warren \"Woody\" Hoburg named commander, rest of crew not yet named.", orgs: ["boeing", "nasa", "ula"], sources: ["sfn-starliner"] },
    { id: "artemis-3", title: "Artemis III — LEO docking test", status: "open", when: "2027 (NASA targeting summer 2027; no date)",
      detail: "Crew named Oct 23: Randy Bresnik (commander), Luca Parmitano (ESA, pilot), Andre Douglas and Frank Rubio (mission specialists). Planned 14-day Orion flight in low Earth orbit (up to 17): docks with a Blue Moon MK2 test article (crew goes aboard for ~2 days), then a ~2-hour docking with a Starship V3 test article launched later. Isaacman said last month the mission was ~90 days behind schedule. SLS core stage was stacked between the boosters on Oct 28 (\"short stack\"); NASA now targets rolling this short stack out to Pad 39B no earlier than Mon Dec 28 for a tanking test: loading the core stage, counting down to about 30 seconds before launch, and checking new hydrogen and oxygen quick-disconnect fittings meant to reduce leaks. Isaacman (Oct 29): Artemis III \"must fly\" in 2027.",
      orgs: ["nasa", "spacex", "blue-origin", "esa"], sources: ["nasa-a3-shortstack", "nasa-artemis3-ops", "nasa-artemis3-crew", "space-artemis3", "nasa-a3-core", "usat-isaacman"] },
    { id: "ax-5", title: "Axiom Mission 5 (Ax-5)", status: "open", when: "No date; was NET January 2027 (Axiom/NASA, Jan 30, 2026); no signed ride yet (SpaceX via Ars Technica, Dec 14)",
      detail: "Fifth private astronaut mission to the ISS for up to 14 days docked; crew not yet announced. SpaceX told Ars Technica (Dec 14) that Axiom — and Voyager, for its own 2028 private mission — do not have signed Crew Dragon contracts; Vast, whose mission NASA's schedule puts around September 2027, does. Axiom said it is \"working closely with NASA and transportation providers on the Ax-5 mission and schedule\" and will share an update. NASA says it is holding time on the 2027 ISS schedule for two private missions. Voyager Technologies handles Ax-5 payload integration.",
      orgs: ["axiom", "nasa", "spacex", "voyager", "vast"], sources: ["ars-pam-transport", "axiom-ax5"] },
    { id: "ms30", title: "Soyuz MS-30", status: "open", when: "March 2027 (Cosmonaut Training Center; no exact date)",
      detail: "Dmitry Petelin, Konstantin Borisov (Roscosmos), Deniz Burnham (NASA). Replaces MS-29.",
      orgs: ["roscosmos", "nasa"], sources: ["interfax-ms30", "nasa-ms29"] },
    { id: "gaganyaan-g1", title: "ISRO Gaganyaan G1 (uncrewed)", status: "open", when: "No date: ISRO chair (Nov 24) says \"not delayed\", launch \"at the earliest opportunity\"; India Today (Nov 20) reports not before February 2027",
      detail: "First uncrewed test of India's crew capsule on HLVM3 from Sriharikota, carrying the Vyommitra robot. Earlier target was December 2026. ISRO chair V. Narayanan said on Nov 24 the rocket hardware is ready and work continues on the orbital module; unnamed ISRO officials told India Today the crew module is cleared and should move to Sriharikota within weeks, but more simulations could push the launch to February 2027 or later. On Dec 15 ISRO, DRDO, the Indian Air Force and Army drop-tested a new two-stage-reefing main parachute design for the crew module (5.25-tonne test platform from an IL-76 at 2.5 km) — a first in India; still no launch date.",
      orgs: ["isro"], sources: ["indiatoday-gaganyaan-chute", "newsdrum-gaganyaan", "indiatoday-gaganyaan", "idn-gaganyaan"] },
  ].map((e) => ({ ...e, group: "Upcoming crew flights" } as Entry)))},
  { id: "stations", title: "Stations", entries: [
    { id: "iss", title: "International Space Station", status: "active",
      detail: "Expedition 75, seven aboard. Six spaceships attached (NASA, Dec 1): Crew-13 Dragon, Soyuz MS-29, Progress 95, 96 & 97 and Cygnus XL NG-25. Progress 97 docked to Rassvet on Nov 26; Cygnus XL was captured with Canadarm2 on Dec 1 and installed on Unity's Earth-facing port, completing the year's last cargo arrival. Power upgrade complete: spacewalk 101 (Nov 5) installed the 8th and final IROSA roll-out array (~215 kW generating capacity, up from 160 kW). This week (Dec 14–15) the crew configured US spacesuits and Russian Orlan suits \"for future spacewalks\" and reviewed Alpha Magnetic Spectrometer (AMS-02) tools and hardware; NASA has not announced spacewalk dates.",
      orgs: ["nasa", "roscosmos", "esa", "jaxa", "csa", "northrop-grumman"], sources: ["nasa-blog-1215", "nasa-blog-1214", "nasa-ng25-installed", "nasa-ng25-capture", "nasa-progress97-dock", "nasa-eva101-done", "nasa-vv"] },
    { id: "tiangong", title: "Tiangong", status: "active", detail: "Three aboard: Shenzhou-24's Tang Hongbo and Wu Yi plus Zhu Yangzhu (year-long stay). The handover ended when Shenzhou-23 (Zhang Zhiyuan, Li Jiaying and Pakistan's Muhammad Zeeshan Ali, the station's first foreign visitor) undocked Nov 29 and landed Nov 30 Beijing time. Tianzhou-10 cargo ship remains docked.", orgs: ["cmsa"], sources: ["cmse-sz23-landing", "xinhua-sz23-landing", "xinhua-sz24-launch", "xinhua-zhu-year", "cmse-tz10"] },
  ]},
  { id: "cargo", title: "Cargo", entries: [
    { id: "crs-35", title: "SpaceX CRS-35 (Cargo Dragon)", status: "complete", when: "Undocked Fri Nov 20, 11:05 AM CT; splashed down Sat Nov 21, 2:03 p.m. PST (4:03 PM CT)",
      detail: "After 37 days docked to Harmony (arrived Oct 15; delivered the last pair of IROSA solar arrays), Dragon left the station after a Nov 18 weather stand-down and splashed down in the Pacific near Los Angeles. It returned a 3D-bioprinted blood vessel construct, frozen tumor organoids, antibiotic-resistant bacteria samples and a lighting system tested for more than three years aboard. The capsule's fourth flight (CRS-26, -29, -33, -35).", orgs: ["spacex", "nasa"], sources: ["nasa-crs35-splash", "nasa-crs35-undock", "spacex-crs35", "nasa-crs35-dock"] },
    { id: "progress", title: "Progress 95, 96 & 97", status: "active", when: "P97 launched Nov 24; docked Thu Nov 26, 7:08 a.m. EST (6:08 AM CT)",
      detail: "Progress 95 and 96 (docked Sep 19) are attached to ISS. Progress 97 docked autonomously to Rassvet's Earth-facing port on Thanksgiving morning with about three tons of food, fuel and supplies; it will stay about eight months before a destructive re-entry with trash.", orgs: ["roscosmos"], sources: ["nasa-progress97-dock", "nasa-progress97-launch", "nasa-vv"] },
    { id: "ng-24", title: "Cygnus NG-24", status: "complete", when: "Released Oct 9, 2026",
      detail: "Cygnus XL departed after a nearly six-month stay at Unity.", orgs: ["northrop-grumman", "nasa"], sources: ["nasa-vv", "nasa-ng-crs25"] },
    { id: "ng-25", title: "Cygnus XL NG-25 (NASA NG CRS-25)", status: "active", when: "Launched Sun Nov 29, 10:47 a.m. EST (9:47 AM CT); captured Tue Dec 1, 2:54 a.m. EST (1:54 AM CT); installed 5:37 a.m. EST (4:37 AM CT)",
      detail: "Third Cygnus XL, launched on a SpaceX Falcon 9 from SLC-40, Cape Canaveral (booster's ninth flight, landed at LZ-40). Jessica Watkins captured it with Canadarm2, assisted by Luke Delaney; ground controllers then installed it on Unity's Earth-facing port and the crew began unloading about 11,000 lb of science and supplies. Planned to stay until May 2027, then leave with trash and burn up on re-entry. The year's final ISS cargo mission.", orgs: ["northrop-grumman", "nasa", "spacex"], sources: ["nasa-ng25-installed", "nasa-ng25-capture", "nasa-ng-crs25-launch", "spacex-ng25"] },
    { id: "htv-x2", title: "JAXA HTV-X2", status: "open", when: "Japanese FY2027 (April 2027–March 2028) per draft revised government space roadmap, Dec 4 (Kyodo); no date",
      detail: "H3 from Tanegashima. Japan's Cabinet Office space policy committee draft roadmap (Dec 4) moves HTV-X2 from FY2026 to FY2027, as reported by Kyodo. No firm date.", orgs: ["jaxa", "nasa"], sources: ["kyodo-htvx2-fy27", "nasa-htvx2", "jaxa-schedule"] },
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
      detail: "Tests Orion docking with both HLS test articles in LEO before crewed landings near the south pole in 2028, starting with Artemis IV. NASA has not yet chosen which lander flies Artemis IV; both providers plan lunar landing missions in 2028. Both landers must first make uncrewed lunar landing demos. SLS core stage and boosters stacked Oct 28; short-stack rollout to Pad 39B for a tanking test targeted no earlier than Dec 28.", orgs: ["nasa", "spacex", "blue-origin"], sources: ["nasa-a3-shortstack", "nasa-artemis3-ops", "space-artemis3", "nasa-hls-iac", "nasa-a3-core"] },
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
    { id: "moonbase-habitat", title: "Moon Base habitat (Italy's Multi-Purpose Habitation module)", status: "open", when: "Agreement signed Dec 8, 2026; no launch date",
      detail: "First major international partnership for NASA's Moon Base: the Italian Space Agency (ASI) will design and develop a pressurized surface habitat where US and international astronauts can live for up to 30 days near the lunar south pole; NASA will integrate, launch and deliver it to the Moon. In return NASA intends to give ASI two astronaut flight opportunities on future lunar surface missions, timing to be set through NASA's normal crew assignment process.",
      orgs: ["nasa"], sources: ["nasa-asi-mph", "spacenews-asi-mph"] },
    { id: "china-crewed-lunar", title: "China crewed lunar landing (Mengzhou + Lanyue)", status: "open", when: "Crewed landing targeted by 2030 (CMSA); uncrewed Long March 10A/Mengzhou test reported for early 2027 (conference slides); no official dates",
      detail: "Plan detailed at the 7th Manned Space Symposium (Oct 31–Nov 1): two Long March 10 launches from Wenchang put the Lanyue lander and Mengzhou crew ship in lunar orbit, where they dock; two astronauts land and drive a Tansuo rover while the third stays in orbit. On Nov 24 CMSA spokesman Zhang Jingbo said the Long March 10A rocket and Mengzhou will soon hold joint exercises at Wenchang to verify launch procedures and interfaces, followed by a technical verification test flight of Long March 10; Lanyue's first flight is proceeding as planned. On Dec 11 at the Zhuhai Airshow, deputy chief designer Yang Liwei said the crewed landing's prototype (初样) phase has ended and key technologies are mastered, and that Chinese astronauts will be seen on the Moon before 2030 (Chinese media reports). No dates given.", orgs: ["cmsa"], sources: ["dafeng-yangliwei", "xinhua-lunar-1124", "ars-china-lunar-timeline", "chinadaily-lunar-plan", "cgtn-cmsa-lunar", "spo-china-lunar"] },
  ]},
  { id: "launch", title: "Launch", entries: [
    { id: "falcon", title: "Falcon 9 / Falcon Heavy", status: "flying", when: "Next: Amazon Leo LF-04 (Cape Canaveral) Sat Dec 19, 3:53 a.m. ET (2:53 AM CT); Starlink (Vandenberg) Sat Dec 19, 11:35 a.m.–3:35 p.m. ET (10:35 AM–2:35 PM CT) and Tue Dec 22; USSF-491 not yet dated (SpaceX)",
      detail: "Latest: two Falcon 9 launches since last edition, both successful, both from Vandenberg for US national security — NROL-53 for the NRO on Fri Dec 11, 6:00 a.m. PT (8:00 AM CT; booster's 15th flight, landed at LZ-4) and USSF-321 for the Space Force on Sun Dec 13, 6:10 p.m. PT (8:10 PM CT; slipped from Dec 12; booster landed on the droneship). Earlier this month: MDA CHORUS (Dec 4), NROL-132 (Dec 5) and OneWeb Launch 21 (Dec 7). Up next is Amazon's LF-04 with 24 Amazon Leo satellites from SLC-40 on Sat Dec 19 (backup Dec 20), on a booster making its 30th flight. November had no Falcon 9 Starlink launch, the first such month since November 2022; SpaceX now lists 27-satellite Falcon 9 Starlink missions from Vandenberg on Dec 19 (moved from Dec 18) and Dec 22. Falcon Heavy flew NROL-97 Oct 1.", orgs: ["spacex", "amazon"], sources: ["spacex-launches", "spacex-ussf321", "spacex-nrol53", "spacex-lf04", "spacex-starlink-1218", "spacex-mdachorus", "spacex-nrol132", "spacex-oneweb21", "space-starlink-nov"] },
    { id: "starship", title: "Starship", status: "flying", when: "Flight 16: as soon as Sun Dec 20, 2026, 75-minute window opening 3:00 PM CT, pending regulatory approval; also Dec 21 and 22, otherwise resuming Jan 4 (SpaceX) · Flight 15: Nov 13–14",
      detail: "Flight 15 was the first time an orbital rocket's upper stage was caught back at its launch site: Ship 42 reached orbit, deployed 26 Starlink V3 satellites, flew 14 orbits for about 22.5 hours, then returned to Starbase and was caught by the Pad 2 tower arms. Super Heavy Booster 22 did not come back: its boostback burn ended early on low fuel mass (cause under investigation), its guidance aborted the catch, and it diverted to an offshore Gulf landing burn, after which its flight termination system fired. Flight 16 (announced Dec 14) will fly from Starbase Pad 2 and try to catch both Starship and Super Heavy at the launch site — if successful, the first full recovery of an orbital launch system. SpaceX says it is holding more propellant in reserve for the booster's boostback and landing burns (main-engine cutoff comes 1 second earlier) and will deploy 24 Starlink V3 satellites, two fewer than Flight 15. Booster 23 completed its static fire on Dec 11 and Ship 43 its six-engine static fire in early December. Booster 24 arrived at Kennedy Space Center by barge (NASASpaceFlight, Dec 13) for the first Florida launch from LC-39A, likely mid-February 2027 or later (reported).", orgs: ["spacex"], sources: ["spacex-flight16", "ars-flight16", "nsf-flight16-b24", "space-s43-static", "spacex-s15-result", "sfn-s15", "spacex-rtls"] },
    { id: "new-glenn", title: "New Glenn", status: "grounded", when: "Return to flight now planned January 2027 (CEO memo, Nov 4; no date)",
      detail: "Grounded after a May 2026 pad explosion. CEO Dave Limp told staff the return slipped from December to January because rebuilding LC-36 took longer, partly due to summer weather; the vehicle access tower is reassembled. A range schedule (CADENA presentation, reported by Starlust; not confirmed by Blue Origin) lists the return no earlier than Jan 22, 2027 (was Jan 8) and a second New Glenn flight Feb 20. Return flight to carry Blue Ring (per Bezos). On Nov 5 Blue Origin also unveiled a cheaper, more powerful Northstar engine to eventually replace BE-4 and a hydrogen kick stage for high-energy missions. On Dec 4 a New Glenn second stage (GS2) completed its first hotfire acceptance test at NASA Stennis, a step toward return to flight. On Dec 7 Blue Origin said it raised more than $10 billion in its first outside funding round (valuation over $140 billion). Aviation Week (Dec 15) reports pad repairs nearing completion and the return aimed at \"early 2027\"; the return-flight payload, Blue Ring, has been renamed Raven and is in thermal-vacuum testing at NASA Marshall for \"a handful of weeks\" before shipping to the Cape.", orgs: ["blue-origin"], sources: ["avweek-raven", "bo-gs2-hotfire", "bo-series-a", "cnbc-new-glenn", "starlust-ng-cadena", "ars-rr-1106", "spacenews-ng-rtf"] },
    { id: "vulcan", title: "Vulcan Centaur", status: "grounded", when: "Failed Nov 15, 2026 (Vulcan Leo 1); investigation under way, no return date",
      detail: "Return-to-flight mission LV-01 lifted off from SLC-41 at 12:40 p.m. EST (11:40 AM CT) Sunday Nov 15 with 40 Amazon Leo satellites and was lost about 10 minutes into flight — ULA's first outright mission failure. ULA's findings so far: low first-stage (booster) thrust just after liftoff left the Centaur V too low and slow to reach orbit; on Nov 18 ULA said preliminary indications are the low thrust came from inadequate fuel supply from the vehicle to the BE-4 engines, not from the engines themselves. The Centaur V and the six solid boosters (with improved nozzles) performed normally. ULA has not said which component failed. ULA leads the investigation with FAA oversight; no return-to-flight date.", orgs: ["ula", "amazon"], sources: ["ula-leo1-updates", "sfn-vulcan-fuel", "sfn-vulcan-fail", "spacenews-vulcan-core"] },
    { id: "atlas-v", title: "Atlas V", status: "flying", detail: "Last Amazon Leo Atlas launch LA-08 on Jul 2, 2026.", orgs: ["ula", "amazon"], sources: ["amazon-leo"] },
    { id: "ariane-6", title: "Ariane 6", status: "flying", when: "Next: VA272 (Metop-SG B1) Thu Dec 17, 21:36 Kourou time (6:36 PM CT; Dec 18, 00:36 UTC) · Last: VA271 Nov 24", detail: "The Nov 23 countdown was stopped by a ground-support-system problem before gantry rollback. On Nov 24 the 10th Ariane 6 (Ariane 64 with four P160C boosters) put all 36 Amazon Leo satellites (LE-04) into a ~460 km orbit from Kourou — 10 successes in 10 flights, the fifth Ariane 6 launch of 2026 and the fourth for Amazon (136 Amazon satellites launched by Arianespace this year). Next up, the 11th Ariane 6 flight — an Ariane 62 with two boosters — carries Europe's Metop-SG B1 weather satellite for ESA and EUMETSAT; ESA said Dec 15 the 4,000 kg satellite is sealed in the rocket's fairing, launch still Dec 17 local time.", orgs: ["arianespace", "esa", "amazon"], sources: ["esa-metopsgb1-fairing", "arianespace-va272", "cnes-va272", "arianespace-va271-success", "arianespace-va271-resched", "sfn-va271"] },
    { id: "soyuz-2", title: "Soyuz-2", status: "flying", detail: "Launched MS-29 and Progress 96.", orgs: ["roscosmos"], sources: ["nasa-vv"] },
    { id: "electron-neutron", title: "Electron / Neutron", status: "open", when: "Electron: \"Insight In Shining Armor\" launched Dec 15, 1:34 a.m. NZDT (Mon Dec 14, 6:34 AM CT); next not dated · Neutron debut expected 2027",
      detail: "Electron flying: its 102nd launch, from Launch Complex 1 in New Zealand, put a single Earth-observation satellite for a confidential customer into a 470 km orbit — Rocket Lab's 23rd launch of 2026, a company record, all successful. The 101st (Nov 27) carried Synspective's 14th StriX radar satellite. Its 100th launch (Nov 14) carried iQPS's YAMATSUMI-II. Rocket Lab moved Neutron's first launch from 2026 to 2027 (Oct 14) and its Q3 report (Nov 9) repeats \"no earlier than 2027\", with 16 Neutron missions booked before the debut.", orgs: ["rocket-lab"], sources: ["rklb-102", "rklb-101-success", "rklb-night-owls", "sfn-electron-101", "rklb-neutron", "rklb-q3"] },
    { id: "h3", title: "H3", status: "flying", when: "Flight 10: Oct 20, 2026 (JST)",
      detail: "Launched JAXA's MMX Mars-moons sample-return probe successfully. Also the launcher for HTV-X.", orgs: ["jaxa"], sources: ["jaxa-mmx", "jaxa-schedule"] },
  ]},
  { id: "orbital-networks", title: "Orbital networks", entries: [
    { id: "starlink", title: "Starlink", status: "active", detail: "Nearly 11,200 working satellites, about 65% of all operating spacecraft (Space.com, Dec 1). SpaceX is winding down Falcon 9 Starlink launches — none in November, and none from Florida since August — as V3 satellites move to Starship: 26 on Flight 14 (Sep 28) and 26 on Flight 15 (Nov 13), all of which SpaceX says made contact and began raising their orbits. Falcon 9 Starlink flights are not over yet: SpaceX lists a 27-satellite Falcon 9 Starlink launch from Vandenberg on Dec 19 (moved from Dec 18) and another on Dec 22. Starship Flight 16 (NET Dec 20) is to carry 24 more V3 satellites, three of them fitted with cameras to inspect Starship's heatshield.", orgs: ["spacex"], sources: ["spacex-flight16", "space-starlink-nov", "spacex-s15-result", "spacex-starlink-1218", "spacex-launches"] },
    { id: "amazon-leo", title: "Amazon Leo (formerly Project Kuiper)", status: "active", when: "Next: LF-04, 24 satellites on Falcon 9 from Cape Canaveral, Sat Dec 19, 3:53 a.m. ET (2:53 AM CT) (Amazon/SpaceX) · initial service \"in the coming weeks\" (no date)",
      detail: "432 satellites in orbit after Ariane 6 LE-04 put up 36 more on Nov 24; 17 launches so far, one failure. The 40 satellites on Vulcan LV-01 were lost when the rocket failed on Nov 15; further Vulcan launches (Amazon bought 38) wait on ULA's investigation, and New Glenn launches wait on its return to flight (January 2027). Amazon told Ars it is pulling several purchased Falcon 9 launches forward, with more following the December flight in quick succession; hundreds of satellites are in storage. Amazon (Dec 3) says it has built more than 1,000 satellites, has over 400 in orbit and plans to roll out initial service \"in the coming weeks\". Same day it ordered 120 more New Glenn launches (50 on New Glenn 7x2, 70 on the larger 9x4) starting in 2029 for more than 5,000 Gen 2 and direct-to-device satellites, on top of 24 New Glenn launches already booked — likely the largest commercial launch order ever (SpaceNews). On Dec 10 Amazon added Relativity Space: 28 firm Terran R launches, with at least 70 available, starting in 2028, on top of more than 200 launches already under contract.",
      orgs: ["amazon", "arianespace", "ula", "spacex", "blue-origin"], sources: ["spacex-lf04", "amazon-relativity", "reuters-relativity", "amazon-bo-120", "bo-amazon-120", "ars-amazon-f9", "arianespace-va271-success", "sfn-vulcan-fail", "ula-leo1-updates", "cnbc-new-glenn"] },
  ]},
  { id: "suborbital", title: "Suborbital flight", entries: [
    { id: "new-shepard", title: "Blue Origin New Shepard", status: "paused", when: "Paused ≥2 years from Jan 2026",
      detail: "Last flight NS-38 on Jan 22, 2026.", orgs: ["blue-origin"], sources: ["spacedaily-subo"] },
    { id: "vg-delta", title: "Virgin Galactic Delta (Spaceship Apeiron)", status: "open", when: "First glide flight expected January 2027; first commercial spaceflight early Q2 2027 (Virgin Galactic, Nov 12)",
      detail: "Lead ship Apeiron arrived at Spaceport America on Oct 28 and is in integration testing ahead of flight test, then glide and rocket-powered test flights. Second ship expected to begin commercial flights late Q2/early Q3 2027. A new high-cadence launch hangar is planned to open in 2H 2028.", orgs: ["virgin-galactic"], sources: ["vg-q3", "vg-apeiron-home", "vg-apeiron"] },
  ]},
  { id: "future-stations", title: "Stations not in orbit yet", entries: [
    { id: "cld-rfp", title: "NASA Commercial LEO Destinations Phase 2", status: "open", when: "Proposals closed Dec 14, 2026, 1:00 PM CT; award planned spring 2027 (no date)",
      detail: "Competition (CLDC) to succeed ISS; NASA plans two or more fixed-price contracts. The proposal deadline (extended from Dec 8 by Amendment 1) has passed. Vast announced Dec 15 it submitted Haven Station, a free-flyer built from common modules, with Haven-1 as pathfinder. NASA has not named bidders. Blue Origin said Nov 13 it would not bid (Orbital Reef on hold). Axiom and the Voyager-led Starlab were expected to bid but had not publicly confirmed submissions as of Dec 16; Sierra Space has not said publicly whether it bid.", orgs: ["nasa", "axiom", "vast", "starlab", "voyager", "sierra-space"], sources: ["vast-cld-proposal", "govtribe-cldc", "nasa-cldc", "samgov-cldc", "geekwire-orbital-reef", "spacenews-bo-cld"] },
    { id: "haven-1", title: "Vast Haven-1", status: "open", when: "2027 (Vast, Oct 6); earlier guidance Q1 2027",
      detail: "Single-module station, Falcon 9. ESA's Arnaud Prost confirmed for a Haven-1 mission. Vast's Dec 15 update: life-support subsystems integrated and ready for system-level testing, thermal-control integration in progress, and test hull 3 headed to NASA's Armstrong Test Facility in Ohio for environmental testing; no new launch date given.", orgs: ["vast", "spacex", "esa"], sources: ["vast-cld-proposal", "vast-haven1-page", "vast-esa-mou", "vast-h1-q1", "prior-brief"] },
    { id: "axiom-station", title: "Axiom Station modules", status: "open", when: "First module 2028; second less than a year later (Axiom, Oct 5); no dates",
      detail: "First module (built by Thales Alenia Space) is in final assembly in Turin, then goes to Houston for integration and testing and to Kennedy for launch. The second module can loiter in orbit until it docks with the first; together they form a four-crew free-flying station. Redwire supplies roll-out solar arrays for both. On Dec 15 Axiom and Gravitics detailed a $270 million cargo agreement (effective Oct 1) for the first of up to six Gravitics cargo missions; that vehicle (about 60 m³ of cargo) would stay berthed at least six months as a warehouse and help outfit the station.", orgs: ["axiom", "nasa"], sources: ["axiom-gravitics", "axiom-redwire-module2", "prior-brief"] },
    { id: "starlab-st", title: "Starlab", status: "open", detail: "Voyager-led JV (with Airbus, Mitsubishi, MDA Space); launches fully outfitted on a single Starship flight before ISS retirement. No firm date verified.", orgs: ["starlab", "voyager", "spacex", "esa"], sources: ["voyager-starlab"] },
    { id: "orbital-reef", title: "Orbital Reef", status: "paused", when: "On hold (Blue Origin, Nov 13, 2026); no date",
      detail: "Blue Origin / Sierra Space station concept (NASA CLD Phase 1, $130M in 2021). Blue Origin said on Nov 13 it will not seek further NASA funding or bid for CLD Phase 2, to focus on lunar programs. Sierra Space has not announced its own plans for the project.", orgs: ["blue-origin", "sierra-space"], sources: ["geekwire-orbital-reef", "spacenews-bo-cld"] },
  ]},
];

/** Outside the 8 jobs: humanity's farthest spacecraft. Distances from JPL Horizons
 *  (observer range, quantity 20) at 2026-12-16 14:00 UTC = 8:00 AM CT. 1 AU = 149,597,870.7 km. */
export const DEEP_SPACE: BriefingFunction = { id: "deep-space", title: "Deep space: Voyager", entries: [
  { id: "voyager-1", title: "Voyager 1", status: "active", when: "Launched Sep 5, 1977; in interstellar space since Aug 2012",
    detail: "Farthest human-made object. Radio signals take about 24.0 hours one way (24 h 3 min). Operated by NASA JPL.",
    distances: [
      { from: "Earth", au: 173.45, km: 25_948_174_000, mi: 16_123_448_000 },
      { from: "Sun", au: 172.65, km: 25_828_680_000, mi: 16_049_198_000 },
    ], distancesAsOf: "Dec 16, 2026, 8:00 AM CT (14:00 UTC)",
    orgs: ["nasa"], sources: ["jpl-horizons", "nasa-voyager-where"] },
  { id: "voyager-2", title: "Voyager 2", status: "active", when: "Launched Aug 20, 1977; in interstellar space since Nov 2018",
    detail: "Only spacecraft to visit Uranus and Neptune. Radio signals take about 20.2 hours one way (20 h 10 min). Operated by NASA JPL.",
    distances: [
      { from: "Earth", au: 145.43, km: 21_756_674_000, mi: 13_518_970_000 },
      { from: "Sun", au: 144.74, km: 21_653_366_000, mi: 13_454_778_000 },
    ], distancesAsOf: "Dec 16, 2026, 8:00 AM CT (14:00 UTC)",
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
