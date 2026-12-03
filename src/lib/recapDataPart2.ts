import type {
  CharacterProfile,
  ComicReadingEntry,
  DoomsdayTheory,
  FinalPrepData,
  WatchlistItem,
} from "./recapTypes";

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    name: "Victor von Doom",
    alias: "Doctor Doom",
    faction: "Multiversal Villains",
    actor: "Robert Downey Jr.",
    origin:
      "Born in Latveria to a persecuted Romani healer and a mystic mother (Cynthia von Doom) whose soul was claimed by Mephisto. After an accident scarred him while attempting to pierce the netherworld at college alongside rival Reed Richards, he forged armored majesty in Tibet and claimed Latveria's throne.",
    powers:
      "Top-tier scientific genius rivaling Reed Richards, master of dark and Eldritch sorcery rivaling Doctor Strange, titanium battle armor with force fields, energy blasts, time-platform technology, Doombots, and diplomatic immunity.",
    weaknesses:
      "Colossal pride, obsessive fixation on proving superiority over Reed Richards, and an absolute refusal to admit fault—even when omnipotent.",
    relationships:
      "Arch-rival of Reed Richards; complex protective godfather-like bond with Valeria and Franklin Richards in comics; uneasy ally/rival to Doctor Strange.",
    development:
      "Evolves in comics from tyrannical monarch to cosmic savior-dictator (God Emperor Doom) who salvages fragments of dying universes into Battleworld.",
    mcuStatus2026:
      "Confirmed central antagonist of Avengers: Doomsday (Dec 18, 2026). Teased in The Fantastic Four: First Steps (2025) post-credits kneeling beside young Franklin Richards on Earth-828, and referenced in Spider-Man: Brand New Day (2026) extended stinger as abducting key heroes.",
    comicCounterpart:
      "Earth-616 Victor von Doom (first appeared in Fantastic Four #5, 1962).",
    keyStorylines:
      "Books of Doom, Doctor Strange & Doctor Doom: Triumph and Torment, Secret Wars (1984), Hickman's Avengers/New Avengers, Secret Wars (2015).",
    doomsdayRole:
      "Confirmed primary antagonist hunting threats and leveraging Franklin Richards and collapsing timelines to remake the multiverse.",
  },
  {
    name: "Sam Wilson",
    alias: "Captain America",
    faction: "Original Avengers",
    actor: "Anthony Mackie",
    origin:
      "Former USAF pararescue airman who befriended Steve Rogers in Washington D.C. and inherited the Captain America shield after Endgame.",
    powers:
      "Vibranium-winged flight suit engineered in Wakanda, Captain America's Vibranium shield, Redwing tactical drones, elite aerial combat and leadership.",
    weaknesses:
      "No Super Soldier Serum—relies on peak human conditioning, tactical intellect, and Wakandan armor durability.",
    relationships:
      "Loyal successor to Steve Rogers; close partner to Bucky Barnes and Joaquin Torres (Falcon); tense friction with Valentina's 'New Avengers' trademark.",
    development:
      "Overcame impostor syndrome in The Falcon and the Winter Soldier and proved himself on the global stage against Red Hulk in Captain America: Brave New World (2025).",
    mcuStatus2026:
      "Confirmed returning lead in Avengers: Doomsday, spearheading the official Avengers roster.",
    comicCounterpart: "Sam Wilson / Falcon / Captain America (All-New Captain America).",
    keyStorylines: "Captain America: Brave New World, Secret Empire, All-New Avengers.",
    doomsdayRole:
      "Confirmed field commander uniting Earth-616 Avengers with outside realities against Doom.",
  },
  {
    name: "Thor Odinson",
    alias: "God of Thunder",
    faction: "Original Avengers",
    actor: "Chris Hemsworth",
    origin:
      "Asgardian prince and founding Avenger who survived Ragnarok, the loss of his family, and the war against Thanos.",
    powers:
      "Odinforce-enhanced lightning manipulation, superhuman strength and durability, Stormbreaker Bifrost teleportation, Mjolnir mastery.",
    weaknesses:
      "Emotional scars from losing Loki, Heimdall, and Jane Foster; vulnerable to cosmic-tier reality manipulation.",
    relationships:
      "Adoptive father to Love (Gorr's resurrected daughter); brother to Loki (whose multiversal ascension he has not yet witnessed); founding bond with Steve and Tony.",
    development:
      "Transitioned from brash warrior to depressed survivor to purposeful protector and father.",
    mcuStatus2026:
      "Confirmed returning in Avengers: Doomsday; poised for an emotional collision with God Loki and a villain wearing Tony Stark's face.",
    comicCounterpart: "Thor Odinson; in Secret Wars (2015), an entire multiversal Thor Corps serves as Doom's police force.",
    keyStorylines: "Thor: God of Thunder, Infinity War, Hickman's Time Runs Out (Thor & Hyperion's final stand).",
    doomsdayRole:
      "Confirmed cosmic powerhouse on the Avengers frontline; potential emotional reunion with Loki.",
  },
  {
    name: "Steve Rogers",
    alias: "Captain America (Original)",
    faction: "Original Avengers",
    actor: "Chris Evans",
    origin:
      "WWII Super Soldier frozen for 70 years who led the Avengers through the Infinity Saga before returning the Infinity Stones and living a life with Peggy Carter.",
    powers:
      "Peak Super Soldier physiology, unmatched tactical command, Vibranium shield mastery, worthy of Mjolnir.",
    weaknesses:
      "Mortal aging (in the prime timeline) and unwavering moral idealism that can clash with pragmatic allies.",
    relationships:
      "Lifelong love Peggy Carter; brotherhood with Bucky Barnes and Sam Wilson; complex ideological bond with Tony Stark.",
    development:
      "Completed his heroic arc in Endgame by choosing a peaceful life—whose temporal footprint may have triggered unforeseen ripples.",
    mcuStatus2026:
      "Confirmed in the official Avengers: Doomsday cast alongside Hayley Atwell (Peggy Carter).",
    comicCounterpart: "Earth-616 Steve Rogers (who clashed with Tony Stark's Illuminati during Time Runs Out).",
    keyStorylines: "The Winter Soldier, Civil War, Time Runs Out.",
    doomsdayRole:
      "Confirmed appearance; likely tied to branched timelines, Peggy Carter's reality, or confronting a Doom who shares Tony's face.",
  },
  {
    name: "Loki Laufeyson",
    alias: "God of Stories / Keeper of the Multiverse",
    faction: "Supernatural & Cosmic",
    actor: "Tom Hiddleston",
    origin:
      "2012 Endgame timeline variant of the Frost Giant prince adopted by Odin, arrested by the TVA after escaping with the Tesseract.",
    powers:
      "Time-slipping mastery, illusion magic, frost giant resilience, and now direct cosmic stewardship holding the entire multiversal Yggdrasil tree alive.",
    weaknesses:
      "Bound to his throne at the End of Time—leaving or weakening his grip risks catastrophic multiversal death.",
    relationships:
      "Deep friendship with Mobius M. Mobius and Sylvie; estranged brother to Thor.",
    development:
      "Transformed from selfish trickster villain into the ultimate selfless guardian sacrificing eternity alone so his friends have free will.",
    mcuStatus2026:
      "Confirmed returning in Avengers: Doomsday (with Owen Wilson's Mobius also confirmed). Sitting at the literal center of the multiverse.",
    comicCounterpart: "Loki: Agent of Asgard / God of Stories (Al Ewing).",
    keyStorylines: "Loki Seasons 1 & 2, Avengers (2012), Infinity War.",
    doomsdayRole:
      "Crucial multiversal anchor—if Doom wants to reshape reality, he must go through or usurp Loki's throne.",
  },
  {
    name: "Reed Richards",
    alias: "Mister Fantastic",
    faction: "Fantastic Four",
    actor: "Pedro Pascal",
    origin:
      "Bravest scientific visionary of retro-futuristic Earth-828 whose cosmic-ray expedition transformed him and his family into the Fantastic Four.",
    powers:
      "Extreme bodily elasticity and malleability, plus the single sharpest scientific and multiversal intellect in Marvel lore.",
    weaknesses:
      "Tendency to shoulder impossible ethical burdens alone, over-intellectualizing crises, and extreme vulnerability if his family is threatened.",
    relationships:
      "Married to Sue Storm; father of Franklin Richards; brother-in-law to Johnny Storm; best friend to Ben Grimm; eternal intellectual foil to Doctor Doom.",
    development:
      "Defended Earth-828 from Galactus in The Fantastic Four: First Steps (2025) before crossing dimensions into Earth-616.",
    mcuStatus2026:
      "Confirmed lead in Avengers: Doomsday alongside the full Fantastic Four.",
    comicCounterpart: "Earth-616 Reed Richards (and his dark Ultimate variant, The Maker).",
    keyStorylines: "Hickman's Fantastic Four ('Solve Everything'), New Avengers Illuminati, Secret Wars (2015).",
    doomsdayRole:
      "Confirmed intellectual heart of the heroes' resistance and Doom's ultimate personal rival.",
  },
  {
    name: "Sue Storm & Franklin Richards",
    alias: "Invisible Woman & The Cosmic Heir",
    faction: "Fantastic Four",
    actor: "Vanessa Kirby (Sue Storm)",
    origin:
      "Sue Storm gained light-bending invisibility and near-impenetrable psionic force fields; her son Franklin was born with latent omega-level reality-warping power.",
    powers:
      "Sue: invisibility, lethal-grade force barriers capable of blocking Celestials. Franklin: pocket-universe creation, matter/energy manipulation, cosmic resurrection.",
    weaknesses:
      "Sue's protective instincts for Franklin; Franklin's youth and lack of conscious control over godlike abilities.",
    relationships:
      "Heart of the Fantastic Four family; in comics, Franklin's power is the engine that rebuilds the entire multiverse after Secret Wars.",
    development:
      "In First Steps (2025) mid-credits, Sue's quiet home on Earth-828 is breached by Doctor Doom kneeling beside toddler Franklin.",
    mcuStatus2026:
      "Sue Storm is confirmed in Avengers: Doomsday; Franklin's encounter with Doom is the direct spark of the film's crisis.",
    comicCounterpart: "Earth-616 Sue Storm & Franklin Richards (Powerhouse).",
    keyStorylines: "Fantastic Four: Solve Everything, Secret Wars (2015) #9.",
    doomsdayRole:
      "Franklin may serve as the MCU's catalyst analog to Molecule Man—the living power source Doom seeks to save or rule reality.",
  },
  {
    name: "Yelena Belova & Bucky Barnes",
    alias: "The New Avengers (Thunderbolts*)",
    faction: "New Avengers & Thunderbolts",
    actor: "Florence Pugh & Sebastian Stan",
    origin:
      "Yelena (Red Room Black Widow assassin) and Bucky (WWII hero turned Winter Soldier turned Congressman/protector) united a fractured squad of misfits in Thunderbolts* (2025).",
    powers:
      "Elite espionage, Super Soldier cybernetic combat, plus teammate Bob Reynolds / Sentry—an unstable Superman-tier powerhouse.",
    weaknesses:
      "Political manipulation by Valentina Allegra de Fontaine, public skepticism, and Sentry's dark alter ego, The Void.",
    relationships:
      "Operating out of the former Avengers Tower; rivalrous tension with Sam Wilson's official Avengers; first team to spot the Fantastic Four's ship entering Earth-616.",
    development:
      "Rebranded as the 'New Avengers' at the climax of Thunderbolts*.",
    mcuStatus2026:
      "Full roster (Yelena, Bucky, U.S. Agent, Red Guardian, Ghost, Sentry) confirmed for Avengers: Doomsday.",
    comicCounterpart: "Dark Avengers / Thunderbolts / New Avengers.",
    keyStorylines: "Thunderbolts* (2025), Dark Reign, Siege.",
    doomsdayRole:
      "Confirmed frontline faction; Sentry's vast power could be either a game-changer or a terrifying target for Doom.",
  },
  {
    name: "Charles Xavier & Magneto",
    alias: "Professor X & Master of Magnetism",
    faction: "X-Men",
    actor: "Patrick Stewart & Ian McKellen",
    origin:
      "Lifelong ideological rivals from the classic Fox X-Men continuity—Xavier advocating peaceful mutant-human coexistence, Magneto forged by survival to protect mutants by any means.",
    powers:
      "Xavier: world-class telepathy amplified by Cerebro. Magneto: Omega-level manipulation of electromagnetic fields and metal.",
    weaknesses:
      "Xavier's physical fragility and psychic backlash; Magneto's rage and vulnerability to non-metallic attacks.",
    relationships:
      "Complex friendship/rivalry anchoring Cyclops, Beast, Mystique, Nightcrawler, and Wolverine.",
    development:
      "Following Beast's cameo in The Marvels (2023) and Earth-10005's stabilization in Deadpool & Wolverine (2024), the classic mutant world collides with Earth-616.",
    mcuStatus2026:
      "Patrick Stewart, Ian McKellen, James Marsden, Kelsey Grammer, Alan Cumming, Rebecca Romijn, and Channing Tatum are all officially confirmed for Avengers: Doomsday.",
    comicCounterpart: "Earth-616 Professor X & Magneto (House of X / Krakoa era).",
    keyStorylines: "Days of Future Past, Dark Phoenix, X-Men '97, Avengers vs. X-Men.",
    doomsdayRole:
      "Confirmed third major universe colliding in an incursion with the MCU and Earth-828.",
  },
  {
    name: "Stephen Strange",
    alias: "Doctor Strange",
    faction: "Supernatural & Cosmic",
    actor: "Benedict Cumberbatch",
    origin:
      "Renowned neurosurgeon turned Master of the Mystic Arts who safeguarded the Time Stone and orchestrated the 1-in-14,000,605 Endgame victory.",
    powers:
      "Eldritch sorcery, Mirror Dimension manipulation, astral projection, sling-ring multiversal travel, and Darkhold-tainted third-eye perception.",
    weaknesses:
      "Arrogance, willingness to break multiversal rules 'for the greater good,' and Darkhold corruption.",
    relationships:
      "Allied with Wong, Clea, and America Chavez; in comics, serves as God Emperor Doom's right-hand Sheriff of Battleworld before betraying him to save the heroes.",
    development:
      "Departed with Clea at the end of Multiverse of Madness to fix an incursion he triggered; reappeared in Spider-Man: Brand New Day's Dec 2026 extended stinger warning Wong of Doom's abductions.",
    mcuStatus2026:
      "Directly investigating the multiversal collapse and Doctor Doom's abductions heading into Doomsday and Secret Wars.",
    comicCounterpart: "Earth-616 Doctor Strange (Secret Wars Sheriff of Agamotto).",
    keyStorylines: "Triumph and Torment, New Avengers Illuminati, Secret Wars (2015).",
    doomsdayRole:
      "Critical mystic strategist—and in comics, the one ally Doom trusts enough to help construct Battleworld.",
  },
  {
    name: "Wanda Maximoff",
    alias: "Scarlet Witch",
    faction: "Supernatural & Cosmic",
    actor: "Elizabeth Olsen",
    origin:
      "Sokovian orphan enhanced by the Mind Stone whose latent Chaos Magic fulfilled the Darkhold prophecy of the Scarlet Witch.",
    powers:
      "Spontaneous reality warping, Chaos Magic hexes, telepathy, probability alteration, and multiversal dreamwalking.",
    weaknesses:
      "Profound grief over Vision and her children (Billy & Tommy), making her susceptible to Darkhold corruption.",
    relationships:
      "Mother to Billy Maximoff (Wiccan, resurfaced in Agatha All Along); complex history with Vision (White Vision still active) and Doctor Strange.",
    development:
      "Apparent sacrifice collapsing Mount Wundagore in Multiverse of Madness—though no body was confirmed, and Brand New Day's stinger hints Doom has targeted her.",
    mcuStatus2026:
      "Presumed dead/missing since Multiverse of Madness, with strong setups via Agatha All Along (Wiccan) and Vision's ongoing arc.",
    comicCounterpart: "Earth-616 Scarlet Witch (House of M, Avengers Disassembled).",
    keyStorylines: "House of M, Children's Crusade (where Doom nearly marries an amnesiac Wanda).",
    doomsdayRole:
      "Speculative wildcard—Children's Crusade directly links Wanda and Doctor Doom in comics.",
  },
  {
    name: "Bob Reynolds",
    alias: "Sentry / The Void",
    faction: "New Avengers & Thunderbolts",
    actor: "Lewis Pullman",
    origin:
      "Troubled test subject of Valentina's secret 'Project Sentry' super-soldier program introduced in Thunderbolts* (2025).",
    powers:
      "The power of 'a million exploding suns'—flight, invulnerability, molecular manipulation, photokinesis—balanced by a shadow entity called The Void.",
    weaknesses:
      "Severe psychological trauma and instability; every heroic use of power risks unleashing The Void.",
    relationships:
      "Bound to Yelena Belova and the Thunderbolts* / New Avengers team who pulled him back from darkness.",
    development:
      "Transitioned from terrified lab experiment to the New Avengers' most volatile deterrent.",
    mcuStatus2026:
      "Confirmed returning in Avengers: Doomsday.",
    comicCounterpart: "Earth-616 Robert Reynolds (Dark Avengers, Siege, World War Hulk).",
    keyStorylines: "The Sentry (2000), Dark Avengers, Siege.",
    doomsdayRole:
      "Confirmed powerhouse—fans speculate Doom may either neutralize him early to prove his threat level or manipulate The Void.",
  },
];

export const DOOMSDAY_THEORIES: DoomsdayTheory[] = [
  {
    id: 1,
    title: "Why Doctor Doom Is the Central Villain",
    status: "Confirmed",
    probability: 100,
    summary:
      "Marvel Studios pivoted the culmination of the Multiverse Saga from Kang Dynasty to Avengers: Doomsday with Victor von Doom as the overarching antagonist.",
    supportingEvidence: [
      "Officially announced at San Diego Comic-Con 2024 with the Russo Brothers returning to direct.",
      "The Fantastic Four: First Steps (2025) post-credits directly introduces Doom on Earth-828.",
      "In Jonathan Hickman's Secret Wars (2015), Doom—not Kang—is the mastermind who saves reality from total collapse and becomes God Emperor Doom.",
    ],
    contradictingEvidence: [
      "Earlier Phase 4–5 setups heavily teased the Council of Kangs, creating lingering questions about how Kang's arc is resolved.",
    ],
    comicSource: "Jonathan Hickman's Avengers / New Avengers & Secret Wars (2015).",
  },
  {
    id: 2,
    title: "Why Robert Downey Jr. Plays Doctor Doom",
    status: "Confirmed",
    probability: 100,
    summary:
      "RDJ's casting is confirmed as Victor von Doom, leveraging the emotional shock of Earth-616's heroes confronting their greatest enemy wearing the face of their fallen savior.",
    supportingEvidence: [
      "Marvel officially billed RDJ as 'Victor von Doom'—not 'Evil Iron Man.'",
      "The Russo Brothers stated only RDJ could embody the layered tragedy, charisma, and terrifying intellect required for this version of Doom.",
      "Maximizes dramatic stakes for Steve Rogers, Thor, Bruce Banner, and Spider-Man.",
    ],
    contradictingEvidence: [
      "Some purists worry casting RDJ could overshadow Victor von Doom's authentic Romani Latverian heritage if treated merely as a Tony Stark gimmick.",
    ],
    comicSource: "Infamous Iron Man (2016) & What If? Demon in an Armor (2010).",
  },
  {
    id: 3,
    title: "Is Doctor Doom a Tony Stark Variant (or Dreamwalking/Body-Swapped)?",
    status: "Speculative",
    probability: 65,
    summary:
      "Three leading theories explain the resemblance: (A) Victor von Doom is a variant where Stark was born/adopted in Latveria, (B) 616-Tony was actually a Doom variant pruned onto the Sacred Timeline, or (C) Doom uses sorcery/tech to wear Tony's face to manipulate Earth-616.",
    supportingEvidence: [
      "In comics (What If? Iron Man: Demon in an Armor), Victor von Doom literally swaps minds into Tony Stark's body.",
      "He Who Remains could have engineered the Sacred Timeline so Victor von Doom never rose—turning him into Howard Stark's adopted son instead.",
      "Explains why no Latverian Doom existed in Earth-616 during the Infinity Saga.",
    ],
    contradictingEvidence: [
      "RDJ and the Russo Brothers repeatedly emphasized he is playing 'Victor von Doom,' not a simple evil Tony Stark.",
    ],
    comicSource: "What If? Iron Man: Demon in an Armor #1; Infamous Iron Man.",
  },
  {
    id: 4,
    title: "Doom's Connection to Franklin Richards (The MCU's Molecule Man)",
    status: "Confirmed",
    probability: 92,
    summary:
      "Rather than introducing Owen Reece (Molecule Man) late in the saga, the MCU positions young Franklin Richards as the cosmic reality-shaping power source Doom needs to survive the multiverse's collapse.",
    supportingEvidence: [
      "The Fantastic Four: First Steps (2025) post-credits explicitly shows Doctor Doom kneeling beside young Franklin Richards on Earth-828.",
      "In comics, Franklin Richards literally creates new universes after Secret Wars, and Doom shares a unique protective bond with Reed's children.",
      "Streamlines Hickman's complex Molecule Man lore into an emotional family-driven conflict.",
    ],
    contradictingEvidence: [
      "Loki (God of Stories) or Sentry could also supply part of the cosmic energy needed to forge Battleworld.",
    ],
    comicSource: "Secret Wars (2015) & Fantastic Four by Jonathan Hickman.",
  },
  {
    id: 5,
    title: "Doom Believes He Is Saving the Multiverse from Incursions",
    status: "Rumored",
    probability: 88,
    summary:
      "True to his finest comic writing, Doom does not destroy realities out of cartoon malice—he sees the multiverse dying from incursions and decides only his absolute rule can salvage existence.",
    supportingEvidence: [
      "Hickman's Secret Wars frames Doom as the only being ruthless and brilliant enough to salvage fragments of dying Earths.",
      "Mirrors Thanos's 'inevitable savior' conviction in Infinity War, which the Russo Brothers excelled at portraying.",
    ],
    contradictingEvidence: [
      "Official synopsis notes Doom is hunting heroes across universes—meaning his methods remain brutally tyrannical.",
    ],
    comicSource: "New Avengers (2013) #33 & Secret Wars (2015) #1–#4.",
  },
  {
    id: 6,
    title: "Battleworld Will Be Created at the Climax of Doomsday",
    status: "Rumored",
    probability: 90,
    summary:
      "Avengers: Doomsday will mirror Infinity War's shocking ending: the heroes fail to stop the final incursion, the multiverse collapses, and Doom stitches surviving fragments into Battleworld—setting up Secret Wars (2027).",
    supportingEvidence: [
      "Avengers: Secret Wars is officially scheduled directly after Doomsday, and Battleworld is the defining setting of Secret Wars.",
      "The Void at the End of Time (seen in Loki and Deadpool & Wolverine) already visually foreshadows a patchwork wasteland of realities.",
    ],
    contradictingEvidence: [
      "Battleworld might only appear in the final moments of Doomsday, with full exploration saved for Secret Wars.",
    ],
    comicSource: "Secret Wars (2015) #1–#2.",
  },
  {
    id: 7,
    title: "Loki's Multiversal Tree Is Doom's Ultimate Target",
    status: "Rumored",
    probability: 85,
    summary:
      "Because God Loki holds the living multiverse together at the End of Time, Doom must confront, dethrone, or siphon Loki's throne to gain omnipotent control over all timelines.",
    supportingEvidence: [
      "Tom Hiddleston (Loki) and Owen Wilson (Mobius) are confirmed for Avengers: Doomsday.",
      "Replaces the Beyonders' cosmic energy with an established MCU anchor audiences deeply care about.",
    ],
    contradictingEvidence: [
      "Loki could instead serve as the unseen guide assembling heroes from different branches without losing his throne until Secret Wars.",
    ],
    comicSource: "Loki Season 2 Finale + Secret Wars (2015) Beyonders confrontation.",
  },
  {
    id: 8,
    title: "The Return of the Classic Fox X-Men Universe",
    status: "Confirmed",
    probability: 100,
    summary:
      "The classic X-Men universe (Earth-10005 / Monica Rambeau's stranded reality) is one of the three colliding realities in Doomsday.",
    supportingEvidence: [
      "Patrick Stewart, Ian McKellen, James Marsden, Kelsey Grammer, Alan Cumming, Rebecca Romijn, and Channing Tatum are officially cast.",
      "The Marvels (2023) post-credits stranded Monica Rambeau in a reality with Kelsey Grammer's Beast and Binary.",
    ],
    contradictingEvidence: [
      "Some X-Men may be variants closely resembling—rather than strictly identical to—earlier Fox film timelines.",
    ],
    comicSource: "Avengers vs. X-Men & Time Runs Out (Earth-616 vs. Earth-1610).",
  },
  {
    id: 9,
    title: "What Happened to Kang & the Council of Kangs?",
    status: "Speculative",
    probability: 60,
    summary:
      "Kang's threat may be resolved either off-screen by the TVA (as hinted at the end of Loki Season 2) or via an opening sequence where Doctor Doom annihilates the Council of Kangs to establish his supremacy.",
    supportingEvidence: [
      "Loki Season 2 ended with Mobius noting the TVA is actively monitoring and neutralizing Kang variants across branches.",
      "Showing Doom wipe out the Council would immediately elevate him above every prior Multiverse Saga villain.",
    ],
    contradictingEvidence: [
      "Marvel may prefer a clean break with minimal screen time devoted to Kang following real-world recasting/pivot decisions.",
    ],
    comicSource: "Original MCU adaptation pivot.",
  },
  {
    id: 10,
    title: "Avengers vs. X-Men vs. Fantastic Four: Heroes Fighting Heroes",
    status: "Confirmed",
    probability: 95,
    summary:
      "Before uniting against Doom, heroes from Earth-616, Earth-828, and the X-Men universe clash when an incursion threatens to destroy their respective home worlds.",
    supportingEvidence: [
      "Official plot descriptions confirm heroes from three distinct universes are forced onto a collision course.",
      "In Time Runs Out, Earth-616 and Ultimate Earth-1610 heroes wage a desperate war to save their own Earths before realizing Doom's endgame.",
    ],
    contradictingEvidence: [
      "The hero-vs-hero conflict will likely occupy Act 1–2 before giving way to a united stand against Doom.",
    ],
    comicSource: "Avengers #44 / Secret Wars (2015) #1 ('The Final Incursion').",
  },
  {
    id: 11,
    title: "The Multiverse Collapses at the End of Doomsday",
    status: "Rumored",
    probability: 90,
    summary:
      "Just like Infinity War ended with the Snap, Doomsday is widely expected to end with the catastrophic collapse of Earth-616, Earth-828, and the X-Men universe.",
    supportingEvidence: [
      "The Russo Brothers explicitly structure two-part Avengers epics as 'Tragedy / Fall' followed by 'Resurrection / Triumph.'",
      "Secret Wars cannot exist in its iconic form unless the multiverse dies first.",
    ],
    contradictingEvidence: [
      "A small life raft of surviving heroes (mirroring Reed Richards's and the Cabal's life rafts in Hickman's run) must survive to remember the old world.",
    ],
    comicSource: "Secret Wars (2015) #1.",
  },
  {
    id: 12,
    title: "A Soft Reboot of the MCU After Secret Wars (2027)",
    status: "Speculative",
    probability: 85,
    summary:
      "Following Secret Wars, Franklin Richards and Reed Richards rebuild a single unified prime MCU Earth where Avengers, Fantastic Four, and newly cast X-Men coexist seamlessly.",
    supportingEvidence: [
      "This is literally how Secret Wars (2015) ended in Marvel Comics, merging Miles Morales and key Ultimate elements into Earth-616.",
      "Solves the MCU's long-standing logistical puzzle of why mutants and the Fantastic Four weren't present during the Infinity Saga.",
    ],
    contradictingEvidence: [
      "Kevin Feige has described future eras as a 'reset' rather than a hard reboot—meaning beloved Phase 4–6 heroes will carry forward rather than being erased.",
    ],
    comicSource: "Secret Wars (2015) #9 & All-New, All-Different Marvel.",
  },
];

export const MARVEL_WATCHLIST: WatchlistItem[] = [
  {
    title: "Iron Man",
    year: 2008,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 2,
    doomsdayOrder: 1,
    whyItMatters:
      "Establishes Tony Stark—whose face and legacy are now echoed by Robert Downey Jr.'s Doctor Doom.",
  },
  {
    title: "Captain America: The First Avenger",
    year: 2011,
    category: "Supporting MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 1,
    doomsdayOrder: 2,
    whyItMatters:
      "Introduces Steve Rogers, Peggy Carter, Bucky Barnes, and the Tesseract—all returning threads in Doomsday.",
  },
  {
    title: "The Avengers",
    year: 2012,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 3,
    doomsdayOrder: 3,
    whyItMatters:
      "Forms the original Avengers, introduces Thanos, and spawns the 2012 Loki variant who becomes God of the Multiverse.",
  },
  {
    title: "Captain America: Civil War",
    year: 2016,
    category: "Essential MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 4,
    doomsdayOrder: 4,
    whyItMatters:
      "Directed by the Russo Brothers; establishes ideological rifts among Avengers, Wakanda, and Spider-Man.",
  },
  {
    title: "Doctor Strange",
    year: 2016,
    category: "Supporting MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 5,
    doomsdayOrder: 5,
    whyItMatters:
      "Introduces the Mystic Arts, the Multiverse concept, and Stephen Strange's willingness to bend natural law.",
  },
  {
    title: "Avengers: Infinity War",
    year: 2018,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 6,
    doomsdayOrder: 6,
    whyItMatters:
      "The gold-standard template for Russo Brothers ensemble storytelling and villain-led tragedy.",
  },
  {
    title: "Avengers: Endgame",
    year: 2019,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 7,
    doomsdayOrder: 7,
    whyItMatters:
      "Time Heist creates the branching 2012 Loki timeline, ends Tony Stark's arc, passes the shield to Sam Wilson, and leaves Steve Rogers in an alternate past.",
  },
  {
    title: "WandaVision",
    year: 2021,
    category: "Essential Disney+ Shows",
    importance: "Essential",
    chronoOrder: 8,
    doomsdayOrder: 8,
    whyItMatters:
      "Awakens the Scarlet Witch, introduces Monica Rambeau's powers, and launches Agatha & Billy Maximoff's story.",
  },
  {
    title: "Loki (Seasons 1 & 2)",
    year: 2021,
    category: "Essential Disney+ Shows",
    importance: "Essential",
    chronoOrder: 9,
    doomsdayOrder: 9,
    whyItMatters:
      "The single most important Multiverse Saga series: explains the Sacred Timeline, TVA, Kang, branching timelines, and Loki's ascension as Keeper of the Multiverse.",
  },
  {
    title: "Shang-Chi and the Legend of the Ten Rings",
    year: 2021,
    category: "Supporting MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 10,
    doomsdayOrder: 10,
    whyItMatters:
      "Introduces Shang-Chi (confirmed for Doomsday) and the mysterious cosmic beacon hidden inside the Ten Rings.",
  },
  {
    title: "Spider-Man: No Way Home",
    year: 2021,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 11,
    doomsdayOrder: 11,
    whyItMatters:
      "Proves Sony Spider-Man realities connect directly to Earth-616 and shows how a broken spell nearly tears reality apart.",
  },
  {
    title: "Doctor Strange in the Multiverse of Madness",
    year: 2022,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 12,
    doomsdayOrder: 12,
    whyItMatters:
      "Officially defines Incursions, introduces Earth-838's Illuminati (Reed Richards & Professor X variants), and sends Strange off with Clea to fix an incursion.",
  },
  {
    title: "Ant-Man and the Wasp: Quantumania",
    year: 2023,
    category: "Supporting MCU Movies",
    importance: "Optional",
    chronoOrder: 13,
    doomsdayOrder: 13,
    whyItMatters:
      "Explores the Quantum Realm and introduces the Council of Kangs (helpful context for the Kang-to-Doom pivot).",
  },
  {
    title: "The Marvels",
    year: 2023,
    category: "Supporting MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 14,
    doomsdayOrder: 14,
    whyItMatters:
      "Its post-credits scene strands Monica Rambeau in an X-Men universe featuring Kelsey Grammer's Beast—directly bridging to Doomsday.",
  },
  {
    title: "Deadpool & Wolverine",
    year: 2024,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 15,
    doomsdayOrder: 15,
    whyItMatters:
      "Introduces Anchor Beings, brings the Fox X-Men universe (Earth-10005) and TVA together, and debuts Channing Tatum's Gambit.",
  },
  {
    title: "Captain America: Brave New World",
    year: 2025,
    category: "Essential MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 16,
    doomsdayOrder: 16,
    whyItMatters:
      "Establishes Sam Wilson rebuilding the official Avengers and introduces Adamantium from Tiamut Island.",
  },
  {
    title: "Thunderbolts*",
    year: 2025,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 17,
    doomsdayOrder: 17,
    whyItMatters:
      "Forms the 'New Avengers' with Sentry and ends with the Fantastic Four's ship breaching Earth-616 space.",
  },
  {
    title: "The Fantastic Four: First Steps",
    year: 2025,
    category: "Essential MCU Movies",
    importance: "Essential",
    chronoOrder: 18,
    doomsdayOrder: 18,
    whyItMatters:
      "Introduces Earth-828, Galactus, Franklin Richards, and Doctor Doom's chilling debut in the post-credits scene.",
  },
  {
    title: "Spider-Man: Brand New Day",
    year: 2026,
    category: "Essential MCU Movies",
    importance: "Highly Recommended",
    chronoOrder: 19,
    doomsdayOrder: 19,
    whyItMatters:
      "Re-establishes solo street-level Peter Parker; its December 2026 extended stinger reveals Strange & Wong uncovering Doom's hero abductions.",
  },
  {
    title: "X-Men / X2 / Days of Future Past",
    year: 2014,
    category: "Fox X-Men Movies",
    importance: "Highly Recommended",
    chronoOrder: 20,
    doomsdayOrder: 20,
    whyItMatters:
      "Essential backstory for Patrick Stewart, Ian McKellen, James Marsden, Alan Cumming, and Rebecca Romijn returning in Doomsday.",
  },
  {
    title: "Spider-Man: Into & Across the Spider-Verse",
    year: 2023,
    category: "Sony Spider-Man Movies",
    importance: "Optional",
    chronoOrder: 21,
    doomsdayOrder: 21,
    whyItMatters:
      "Brilliant visual primer on Canon Events, anomalies, and the wider Spider-Verse web.",
  },
  {
    title: "Fantastic Four (2005) & Rise of the Silver Surfer (2007)",
    year: 2005,
    category: "Previous Fantastic Four",
    importance: "Optional",
    chronoOrder: 22,
    doomsdayOrder: 22,
    whyItMatters:
      "Fun nostalgic comparison (and Chris Evans's Johnny Storm already cameoed in Deadpool & Wolverine).",
  },
  {
    title: "X-Men '97 & What If...?",
    year: 2024,
    category: "Animated Marvel Series",
    importance: "Highly Recommended",
    chronoOrder: 23,
    doomsdayOrder: 23,
    whyItMatters:
      "X-Men '97 is the purest showcase of mutant lore; What If...? explores the Watcher and infinite multiversal variants.",
  },
  {
    title: "All Hail the King / Werewolf by Night",
    year: 2022,
    category: "One-Shots & Specials",
    importance: "Optional",
    chronoOrder: 24,
    doomsdayOrder: 24,
    whyItMatters:
      "Deepens the Ten Rings lore and expands the MCU's supernatural horror corner.",
  },
];

export const COMIC_READING_ORDER: ComicReadingEntry[] = [
  {
    order: 1,
    title: "Books of Doom",
    issues: "Books of Doom #1–#6 (2005–2006) by Ed Brubaker",
    era: "Origin Classic",
    whyRead:
      "The definitive, emotionally devastating origin of Victor von Doom from Romani outcast to ruler of Latveria.",
  },
  {
    order: 2,
    title: "Doctor Strange & Doctor Doom: Triumph and Torment",
    issues: "Marvel Graphic Novel #49 (1989) by Roger Stern & Mike Mignola",
    era: "Mystic Masterpiece",
    whyRead:
      "Shows Doom's mastery of sorcery and his heartbreaking quest with Doctor Strange to free his mother's soul from Mephisto.",
  },
  {
    order: 3,
    title: "Fantastic Four & FF by Jonathan Hickman",
    issues: "Fantastic Four #570–#588, #600–#611 & FF #1–#23 (2009–2012)",
    era: "Multiverse Foundation",
    whyRead:
      "Introduces the Council of Reeds, Future Foundation, adult Franklin Richards's cosmic destiny, and Doom's complex bond with Reed's kids.",
  },
  {
    order: 4,
    title: "Avengers & New Avengers by Jonathan Hickman",
    issues: "Avengers (2012) #1–#34 & New Avengers (2013) #1–#23",
    era: "Incursion Saga",
    whyRead:
      "The direct blueprint for Doomsday: the Illuminati discover Incursions, wrestle with destroying other Earths, and uncover the Ivory Kings (Beyonders).",
  },
  {
    order: 5,
    title: "Time Runs Out",
    issues: "Avengers #35–#44 & New Avengers #24–#33 (2014–2015)",
    era: "Countdown to Collapse",
    whyRead:
      "Jumps 8 months forward as only two dozen universes remain. Reveals Rabum Alal (Doctor Doom) and ends with the final collision of Earth-616 and Earth-1610.",
  },
  {
    order: 6,
    title: "Secret Wars (2015)",
    issues: "Secret Wars #1–#9 (2015–2016) by Jonathan Hickman & Esad Ribic",
    era: "Grand Climax",
    whyRead:
      "God Emperor Doom rules Battleworld with Sheriff Strange and the Thor Corps until Reed Richards, Molecule Man, and Franklin Richards rebuild reality.",
  },
  {
    order: 7,
    title: "Infamous Iron Man",
    issues: "Infamous Iron Man #1–#12 (2016–2017) by Brian Michael Bendis",
    era: "Post-Secret Wars",
    whyRead:
      "After Secret Wars heals Doom's face, Victor tries to redeem himself by taking up Tony Stark's Iron Man mantle—essential context for RDJ's casting.",
  },
  {
    order: 8,
    title: "House of X / Powers of X",
    issues: "House of X #1–#6 & Powers of X #1–#6 (2019) by Jonathan Hickman",
    era: "Modern X-Men",
    whyRead:
      "Reimagines mutant timelines, Moira MacTaggert's reincarnations, and Omega-level mutant hierarchy.",
  },
];

export const FINAL_PREP: FinalPrepData = {
  thirtyThings: [
    "Avengers: Doomsday opens in Philippine cinemas on Wednesday, December 16, 2026 (ahead of its December 18, 2026 US release), directed by Anthony & Joe Russo.",
    "Robert Downey Jr. officially returns to the MCU as Victor von Doom / Doctor Doom—not Tony Stark.",
    "Doctor Doom combines genius-level science (rivaling Reed Richards) with master-level sorcery (rivaling Doctor Strange).",
    "Incursions occur when two parallel universes collide—destroying one or both realities completely.",
    "The core MCU is designated Earth-616 (also called the Sacred Timeline).",
    "The Fantastic Four hail from a retro-futuristic 1960s universe designated Earth-828.",
    "The classic Fox X-Men universe is designated Earth-10005.",
    "Doomsday brings heroes from all three universes onto a desperate collision course.",
    "At the end of Loki Season 2, Loki became the God of Stories holding the entire branching Multiverse Tree (Yggdrasil) alive.",
    "The Time Variance Authority (TVA) no longer prunes innocent branches; it now protects the multiverse and monitors threats.",
    "In The Fantastic Four: First Steps (2025) post-credits, Doctor Doom appeared on Earth-828 kneeling beside toddler Franklin Richards.",
    "Franklin Richards is Reed and Sue's son—an omega-level reality warper capable of creating entire universes in Marvel Comics.",
    "In Thunderbolts* (2025), Valentina rebranded Yelena, Bucky, U.S. Agent, Red Guardian, Ghost, and Sentry as the 'New Avengers.'",
    "Thunderbolts*'s post-credits showed an extradimensional spacecraft with the '4' emblem entering Earth-616 space.",
    "Sam Wilson is officially Captain America and rebuilt his own Avengers team following Captain America: Brave New World (2025).",
    "Bob Reynolds / Sentry (Lewis Pullman) possesses Superman-level solar power paired with a terrifying dark alter ego, The Void.",
    "Chris Evans (Steve Rogers) and Hayley Atwell (Peggy Carter) are officially confirmed in the Avengers: Doomsday cast.",
    "Classic X-Men icons—Patrick Stewart, Ian McKellen, James Marsden, Kelsey Grammer, Alan Cumming, Rebecca Romijn, and Channing Tatum—are officially returning.",
    "Monica Rambeau has been stranded in an X-Men reality with Kelsey Grammer's Beast since The Marvels (2023).",
    "Doctor Strange departed with Clea in Multiverse of Madness to stop an incursion he caused.",
    "Spider-Man: Brand New Day (July 2026) re-established Peter Parker solo after everyone forgot him; its Dec 2026 extended stinger teased Strange & Wong uncovering Doom's abductions.",
    "Anchor Beings (from Deadpool & Wolverine) are vital individuals whose death causes their home universe to slowly decay.",
    "The Void at the End of Time is a multiversal wasteland where pruned remnants accumulate—a visual precursor to Battleworld.",
    "In Jonathan Hickman's Secret Wars (2015), Doom salvages fragments of dying worlds into a patchwork planet called Battleworld.",
    "God Emperor Doom rules Battleworld with Doctor Strange as his Sheriff and an army of multiversal Thors as his police force.",
    "Reed Richards is Doom's ultimate intellectual rival—every grand plan Doom builds is haunted by his need to outdo Reed.",
    "The Six Infinity Stones only function inside their home universe (as proven when they were paperweights in the TVA).",
    "Wanda Maximoff's fate remains ambiguous since Mount Wundagore, while her son Billy (Wiccan) has already returned.",
    "Doomsday is Part 1 of the Multiverse Saga finale, leading directly into Avengers: Secret Wars (2027).",
    "After Secret Wars, expect a unified single-Earth MCU where Avengers, Fantastic Four, and mutants finally share one world.",
  ],
  twentyCharacters: [
    { name: "Victor von Doom / Doctor Doom", role: "Central antagonist & aspiring savior-tyrant" },
    { name: "Reed Richards / Mister Fantastic", role: "Intellectual foil & Earth-828 leader" },
    { name: "Franklin Richards", role: "Omega-level child targeted by Doom" },
    { name: "Sue Storm / Invisible Woman", role: "Heart & protector of the Fantastic Four" },
    { name: "Loki (God of Stories)", role: "Living throne sustaining the Multiverse Tree" },
    { name: "Sam Wilson / Captain America", role: "Field leader of Earth-616's Avengers" },
    { name: "Thor Odinson", role: "Cosmic powerhouse & Loki's brother" },
    { name: "Steve Rogers", role: "Returning original Avenger & moral compass" },
    { name: "Charles Xavier / Professor X", role: "Leader of the returning X-Men reality" },
    { name: "Erik Lehnsherr / Magneto", role: "Omega-level mutant master of magnetism" },
    { name: "Yelena Belova", role: "Co-leader of the New Avengers (Thunderbolts*)" },
    { name: "Bucky Barnes", role: "Veteran soldier bridging old and new teams" },
    { name: "Bob Reynolds / Sentry", role: "Wildcard powerhouse of the New Avengers" },
    { name: "Doctor Stephen Strange", role: "Mystic expert on incursions & Doom" },
    { name: "Scott Summers / Cyclops", role: "Tactical field leader of the X-Men" },
    { name: "Shuri / Black Panther", role: "Wakandan monarch & scientific ally" },
    { name: "Shang-Chi", role: "Wielder of the mysterious cosmic Ten Rings" },
    { name: "Scott Lang / Ant-Man", role: "Quantum Realm veteran" },
    { name: "Mobius M. Mobius", role: "TVA liaison & Loki's closest friend" },
    { name: "Peter Parker / Spider-Man", role: "Key player poised for Secret Wars" },
  ],
  fifteenProductions: [
    { title: "Iron Man (2008)", reason: "Origin of Tony Stark's legacy" },
    { title: "The Avengers (2012)", reason: "Original team & 2012 Loki branch" },
    { title: "Captain America: Civil War (2016)", reason: "Russo Brothers blueprint & team fractures" },
    { title: "Avengers: Infinity War (2018)", reason: "Villain-centric epic structure" },
    { title: "Avengers: Endgame (2019)", reason: "Time Heist, Stark's sacrifice, Steve's past" },
    { title: "WandaVision (2021)", reason: "Scarlet Witch & Monica Rambeau" },
    { title: "Loki Seasons 1 & 2 (2021–2023)", reason: "TVA, Sacred Timeline, Yggdrasil Multiverse" },
    { title: "Spider-Man: No Way Home (2021)", reason: "Multiverse crossover rules & Peter's reset" },
    { title: "Multiverse of Madness (2022)", reason: "Incursions, Earth-838, Strange & Clea" },
    { title: "The Marvels (2023)", reason: "Monica Rambeau enters X-Men universe" },
    { title: "Deadpool & Wolverine (2024)", reason: "Fox X-Men Earth-10005, Anchor Beings, Gambit" },
    { title: "Captain America: Brave New World (2025)", reason: "Sam Wilson's official Avengers era" },
    { title: "Thunderbolts* (2025)", reason: "New Avengers, Sentry, Fantastic Four ship tease" },
    { title: "The Fantastic Four: First Steps (2025)", reason: "Earth-828, Franklin Richards, Doctor Doom debut" },
    { title: "Spider-Man: Brand New Day (2026)", reason: "2026 status quo & Strange/Doom stinger" },
  ],
  tenComics: [
    { title: "Books of Doom (2005)", focus: "Victor von Doom's definitive tragic origin" },
    { title: "Triumph and Torment (1989)", focus: "Doom & Strange descend into Hell" },
    { title: "Secret Wars (1984)", focus: "First Battleworld & Doom stealing Beyonder power" },
    { title: "Hickman's Fantastic Four (2009)", focus: "Council of Reeds & Franklin Richards" },
    { title: "Hickman's Avengers & New Avengers (2012)", focus: "The Illuminati & Incursions" },
    { title: "Time Runs Out (2014)", focus: "Final countdown before the multiverse dies" },
    { title: "Secret Wars (2015)", focus: "God Emperor Doom & Battleworld" },
    { title: "Infamous Iron Man (2016)", focus: "Doom wears Tony Stark's armor" },
    { title: "Avengers: Children's Crusade (2010)", focus: "Scarlet Witch, Wiccan, and Doctor Doom" },
    { title: "House of X / Powers of X (2019)", focus: "Modern mutant cosmology & timelines" },
  ],
  unansweredQuestions: [
    "Why does Victor von Doom share the exact face of Earth-616's Tony Stark?",
    "What did Doctor Doom whisper or do to young Franklin Richards on Earth-828?",
    "How do Earth-616, Earth-828 (Fantastic Four), and Earth-10005 (X-Men) avoid mutual annihilation?",
    "Will Doctor Doom dethrone God Loki at the center of the Multiverse Tree?",
    "Which heroes will survive on a multiversal 'Life Raft' into Secret Wars?",
    "How does Steve Rogers's return with Peggy Carter tie into the branching timeline crisis?",
    "What happened to the Council of Kangs—did the TVA neutralize them, or did Doom?",
  ],
  strongestTheories: [
    "Doom seeks Franklin Richards (and/or Loki's throne) to forge Battleworld before incursions erase all existence.",
    "Avengers: Doomsday ends with the death of the multiverse and the birth of Battleworld—mirroring Infinity War's Snap.",
    "Earth-616 Avengers, the New Avengers, the Fantastic Four, and the Fox X-Men clash over survival before uniting against Doom.",
    "Secret Wars (2027) concludes with Franklin & Reed rebuilding one unified MCU Earth where mutants and the Fantastic Four have always existed.",
  ],
  secretWarsExpectations: [
    "A sprawling patchwork planet called Battleworld ruled by God Emperor Doom, where distinct domains blend MCU, Fox X-Men, Sony Spider-Verse, and alternate realities.",
    "The return of legacy icons (including Tom Holland's Spider-Man and potentially Tobey Maguire / Andrew Garfield / Hugh Jackman) rallying to restore true free will.",
    "A mythic final intellectual and ideological showdown between Reed Richards and Victor von Doom.",
    "A clean emotional send-off to the Multiverse Saga that launches the Mutant Saga on a freshly unified Earth.",
  ],
  multiverseShortSummary:
    "The Infinity Saga proved heroes could save one universe—but their Time Heist cracked open time itself. After Loki freed the Sacred Timeline from He Who Remains and sacrificed himself to hold the infinite Multiverse Tree alive, careless multiversal crossings triggered deadly Incursions. Now, as Earth-616 (Avengers & New Avengers), Earth-828 (The Fantastic Four & cosmic child Franklin Richards), and the classic X-Men universe barrel toward collision, Victor von Doom—a master of both science and sorcery wearing the face of Earth's fallen savior—steps forward to remake collapsing reality under his iron will.",
};
