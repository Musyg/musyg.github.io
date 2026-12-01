export type Locale = "en" | "fr";

export type Practice = "software" | "ai" | "security";

export type ProjectStatus =
  | "public-alpha"
  | "public-mvp"
  | "stable-release"
  | "public-testnet"
  | "published-research"
  | "store-and-integrations";

export type ProjectFilter = "all" | Practice | "web" | "blockchain";

export type SectionKey =
  | "summary"
  | "role"
  | "problem"
  | "architecture"
  | "decisions"
  | "security"
  | "testing"
  | "results"
  | "evidence"
  | "limitations";

export interface Bilingual {
  en: string;
  fr: string;
}

export interface PublicLink {
  label: Bilingual;
  url: string;
  urlFr?: string;
}

export function publicLinkUrl(link: PublicLink, locale: Locale): string {
  return locale === "fr" ? (link.urlFr ?? link.url) : link.url;
}

export interface Project {
  id: string;
  slug: Bilingual;
  title: string;
  seoTitle?: Bilingual;
  summary: Bilingual;
  role: Bilingual;
  status?: ProjectStatus;
  practice: Practice;
  filters: ProjectFilter[];
  evidenceCheckedAt: string;
  projectStart?: Bilingual;
  stack: string[];
  cardStack?: string[];
  brandImage?: string;
  sections: Record<SectionKey, { en: string[]; fr: string[] }>;
  links: PublicLink[];
}

export const sectionOrder: SectionKey[] = [
  "summary",
  "role",
  "problem",
  "architecture",
  "decisions",
  "security",
  "testing",
  "results",
  "evidence",
  "limitations",
];

export const sectionLabels: Record<SectionKey, Bilingual> = {
  summary: { en: "Summary", fr: "Présentation" },
  role: { en: "Role and scope", fr: "Rôle et périmètre" },
  problem: { en: "Problem and constraints", fr: "Problème et contraintes" },
  architecture: { en: "Architecture", fr: "Architecture" },
  decisions: { en: "Decisions and trade-offs", fr: "Choix et compromis" },
  security: { en: "Security context", fr: "Contexte de sécurité" },
  testing: { en: "Testing and verification", fr: "Tests et vérification" },
  results: { en: "Public results", fr: "Résultats publics" },
  evidence: { en: "Resources and links", fr: "Ressources et liens" },
  limitations: {
    en: "Scope and current status",
    fr: "Périmètre et état actuel",
  },
};

export const statusLabels: Record<ProjectStatus, Bilingual> = {
  "public-alpha": { en: "Public alpha", fr: "Version alpha publique" },
  "public-mvp": {
    en: "Public MVP, in development",
    fr: "MVP public, en développement",
  },
  "stable-release": { en: "Stable release", fr: "Version stable" },
  "store-and-integrations": {
    en: "Online store",
    fr: "Boutique en ligne",
  },
  "public-testnet": {
    en: "Testnet deployment",
    fr: "Déploiement testnet",
  },
  "published-research": {
    en: "Published research",
    fr: "Recherche publiée",
  },
};

export const practiceLabels: Record<Practice, Bilingual> = {
  software: { en: "Software engineering", fr: "Ingénierie logicielle" },
  ai: { en: "Agentic AI engineering", fr: "Ingénierie IA agentique" },
  security: { en: "Security research", fr: "Recherche en sécurité" },
};

export const filterLabels: Record<ProjectFilter, Bilingual> = {
  all: { en: "All work", fr: "Toutes les réalisations" },
  software: { en: "Software", fr: "Logiciel" },
  ai: { en: "AI systems", fr: "Systèmes IA" },
  security: { en: "Security", fr: "Sécurité" },
  web: { en: "Web", fr: "Web" },
  blockchain: { en: "Blockchain", fr: "Blockchain" },
};

export const projects: Project[] = [
  {
    id: "persistent-memory",
    slug: {
      en: "persistent-memory",
      fr: "persistent-memory",
    },
    title: "Persistent Memory",
    seoTitle: {
      en: "Persistent Memory for AI Agents",
      fr: "Mémoire persistante pour agents IA",
    },
    summary: {
      en: "Persistent memory for AI agents, installable from PyPI, with versioned evidence, withdrawal checks, an MCP server and an optional policy registry.",
      fr: "Mémoire persistante pour agents IA, installable depuis PyPI, avec preuves versionnées, contrôle des retraits, serveur MCP et registre de politiques facultatif.",
    },
    role: {
      en: "Memory architecture, Python libraries and reproducible validation",
      fr: "Architecture mémoire, bibliothèques Python et validation reproductible",
    },
    status: "public-alpha",
    practice: "ai",
    filters: ["software", "ai"],
    evidenceCheckedAt: "2026-11-17",
    stack: [
      "Python",
      "SQLite",
      "FTS5",
      "HTTP",
      "MCP",
      "PyPI",
      "GitHub Actions",
    ],
    cardStack: ["Python", "SQLite", "FTS5", "MCP"],
    sections: {
      summary: {
        en: [
          "Persistent Memory gives AI agents a memory that stays true over time. It stores what an agent learns, records the exact source versions behind every summary, rule or lesson, and stops serving anything built on a source that was corrected or withdrawn. Every session that was shown such an entry is told once. Python code imports the library; other tools and frameworks connect to its MCP server.",
          "Version 0.4.0a4 is published on PyPI as persistent-memory-mcp, under the MIT license, for Linux, macOS and Windows. The base install depends only on the Python standard library and SQLite. The server flags near-duplicate entries, and options add a review mode and search by meaning with a local model. A separate policy registry is available alongside.",
        ],
        fr: [
          "Persistent Memory donne aux agents IA une mémoire qui reste juste dans la durée. Elle garde ce qu’un agent apprend, note les versions exactes des sources derrière chaque résumé, règle ou leçon, et cesse de servir tout ce qui repose sur une source corrigée ou retirée. Chaque session qui a vu une telle entrée en est avertie une fois. Du code Python importe la bibliothèque ; les autres outils et frameworks passent par son serveur MCP.",
          "La version 0.4.0a4 est publiée sur PyPI sous le nom persistent-memory-mcp, sous licence MIT, pour Linux, macOS et Windows. L’installation de base ne dépend que de la bibliothèque standard Python et de SQLite. Le serveur signale les quasi-doublons, et des options ajoutent un mode de relecture et une recherche par le sens avec un modèle local. Un registre de politiques indépendant est disponible à côté.",
        ],
      },
      role: {
        en: [
          "I design and develop the storage, retrieval and recovery mechanisms, the Python interfaces, the MCP server and the setup command for client tools. I also maintain the packages for Linux, macOS and Windows, the PyPI release workflow, bilingual documentation, standalone examples and tests for failures, concurrent access and evidence withdrawal.",
        ],
        fr: [
          "Je conçois et développe les mécanismes de stockage, de recherche et de reprise, les interfaces Python, le serveur MCP et la commande de configuration des outils clients. Je maintiens aussi les paquets pour Linux, macOS et Windows, la chaîne de publication sur PyPI, la documentation bilingue, les exemples autonomes et les tests de panne, d’accès concurrents et de retrait des informations.",
        ],
      },
      problem: {
        en: [
          "Agents build on what they remember: facts, summaries, procedures and lessons from earlier tasks. When a source turns out to be wrong and is corrected, everything derived from it keeps being served, and nothing tells the agent. A search index or a restored backup can even bring back evidence that was already withdrawn. Memory has to know which versions are still valid before it returns any context.",
        ],
        fr: [
          "Les agents s’appuient sur ce qu’ils ont retenu : faits, résumés, procédures et leçons de tâches précédentes. Quand une source se révèle fausse et qu’on la corrige, tout ce qui en découle continue d’être servi, et rien ne prévient l’agent. Un index de recherche ou une sauvegarde restaurée peut même faire revenir une information déjà retirée. La mémoire doit savoir quelles versions restent valides avant de fournir le moindre contexte.",
        ],
      },
      architecture: {
        en: [
          "Exact provenance. Every entry is an immutable version. A summary, procedure, lesson or index entry names the exact parent versions it was made from, and explain shows that chain. Corrections are compare-and-swap on the expected version, so two agents cannot silently overwrite each other’s work.",
          "Cascade. Withdrawing or correcting a source makes everything derived from it unreadable, through every level of derivation. A withdrawal plan lists what would be blocked before anything is applied. A citation keeps a link without propagating, and nothing is physically erased.",
          "Notices to sessions. A ledger records which versions each session was shown. When one of them stops being valid, that session receives a notice once, with its next tool result, so an agent learns that what it read earlier no longer holds.",
          "Authority apart from content. A separate authority database and a freshness witness decide what is still valid. The full-text index, local vectors and the Qdrant projection only propose candidates; each one is read again through the authority, so a stale index cannot bring back a withdrawn entry. A restored backup starts in quarantine and is reconciled with the current authority.",
          "Lessons with their sources. learn stores a task trace and its feedback as sources and derives the lesson from both. Only the lesson is searchable, and withdrawing the trace or the feedback blocks the lesson too.",
          "One operations surface gives every entry point the same memory. The MCP server exposes it as ten tools over stdio or Streamable HTTP. The setup command writes the configuration of Claude Code, Claude Desktop, Cursor, VS Code, Windsurf and Codex, and all of them share one store by default.",
          "The server also keeps memory clean. A new entry that nearly repeats an existing one comes back with a warning naming the close entries. An optional review mode holds an agent’s writes until a person approves them. Optional search by meaning runs a multilingual model on the CPU, in the server process; its vectors hold references, never text, and every candidate is checked again by the authority like a keyword result.",
          "Typed records distinguish documents, observations, hypotheses, procedures, tasks and feedback. An optional renderer turns reviewed facts into French text that keeps its source versions and passages, and an admission module checks the final output and reports unknown, conflicting or withdrawn evidence.",
        ],
        fr: [
          "Provenance exacte. Chaque entrée est une version immuable. Un résumé, une procédure, une leçon ou une entrée d’index nomme les versions parentes exactes dont il est issu, et explain affiche cette chaîne. Les corrections sont des compare-and-swap sur la version attendue : deux agents ne peuvent pas écraser leur travail en silence.",
          "Cascade. Retirer ou corriger une source rend illisible tout ce qui en dérive, à tous les niveaux de dérivation. Un plan de retrait liste ce qui serait bloqué avant toute application. Une citation garde un lien sans propagation, et rien n’est effacé physiquement.",
          "Avis aux sessions. Un registre note les versions montrées à chaque session. Quand l’une d’elles cesse d’être valide, la session reçoit un avis une seule fois, avec le résultat de son prochain outil : l’agent apprend que ce qu’il a lu plus tôt ne tient plus.",
          "Autorité séparée du contenu. Une base d’autorité distincte et un témoin de fraîcheur décident de ce qui reste valide. L’index plein texte, les vecteurs locaux et la projection Qdrant ne font que proposer des candidats ; chacun est relu par l’autorité, si bien qu’un index périmé ne peut pas faire revenir une entrée retirée. Une sauvegarde restaurée commence en quarantaine puis est réconciliée avec l’autorité actuelle.",
          "Des leçons avec leurs sources. learn enregistre la trace d’une tâche et son retour comme sources, puis en dérive la leçon. Seule la leçon est cherchable, et retirer la trace ou le retour bloque aussi la leçon.",
          "Une surface d’opérations unique donne la même mémoire à chaque point d’entrée. Le serveur MCP l’expose en dix outils, en stdio ou en Streamable HTTP. La commande setup écrit la configuration de Claude Code, Claude Desktop, Cursor, VS Code, Windsurf et Codex, qui partagent par défaut la même mémoire.",
          "Le serveur aide aussi à garder la mémoire propre. Une nouvelle entrée qui répète presque une entrée existante revient avec un avertissement qui nomme les entrées proches. Un mode de relecture facultatif retient les écritures d’un agent jusqu’à l’approbation d’une personne. La recherche par le sens, facultative, fait tourner un modèle multilingue sur le processeur, dans le processus du serveur ; ses vecteurs contiennent des références, jamais de texte, et chaque candidat est vérifié à nouveau par l’autorité, comme un résultat par mots-clés.",
          "Les enregistrements typés distinguent documents, observations, hypothèses, procédures, tâches et retours d’expérience. Un module de rendu facultatif transforme des faits revus en texte français qui conserve ses versions et passages sources, et un module d’admission contrôle le contenu final et signale les informations inconnues, contradictoires ou retirées.",
        ],
      },
      decisions: {
        en: [
          "The authority validates evidence; the index supplies retrieval candidates. Writes use compare-and-swap, and recovery checks old content snapshots against retained current authority, starting in quarantine. The optional registry separates policy proposal, evidence, admission and rollback. The host controls policy activation and permissions.",
        ],
        fr: [
          "L’autorité valide les preuves ; l’index propose les résultats de recherche. Les écritures utilisent un contrôle compare-and-swap. Une ancienne sauvegarde de contenu est d’abord placée en quarantaine, puis contrôlée par rapport à l’autorité actuelle conservée séparément. Le registre facultatif distingue proposition de politique, preuves, admission et retour arrière. L’hôte contrôle l’activation des politiques et l’attribution des droits.",
        ],
      },
      security: {
        en: [],
        fr: [],
      },
      testing: {
        en: [
          "Version 0.4.0a4 has 404 public test methods; the separate policy registry, version 0.2.0a2, has 51. Continuous integration runs them from the installed package on Linux, macOS and Windows, with Python 3.11 to 3.15. The release workflow builds the archives once, tests them on the three systems, publishes them to TestPyPI, reinstalls them from there on Linux and Windows, then waits for my approval before PyPI. Separate synthetic studies cover corrections, withdrawals, process failures, execution time and learning between tasks.",
        ],
        fr: [
          "La version 0.4.0a4 compte 404 méthodes de test publiques ; le registre de politiques, en version 0.2.0a2, en compte 51. L’intégration continue les exécute depuis le paquet installé sous Linux, macOS et Windows, avec Python 3.11 à 3.15. La chaîne de publication construit les archives une fois, les teste sur les trois systèmes, les publie sur TestPyPI, les réinstalle depuis cet index sous Linux et Windows, puis attend mon approbation avant PyPI. Des études synthétiques distinctes portent sur les corrections, les retraits, les pannes de processus, le temps d’exécution et l’apprentissage entre tâches.",
        ],
      },
      results: {
        en: [
          "Version 0.4.0a2, the first PyPI release, was published on 15 November 2026 and 0.4.0a4 followed on 17 November, both through GitHub trusted publishing, with an attestation for each file and published checksums. After the first release, installation was checked from PyPI with pip and uvx, and on Windows 10 Claude Desktop started the memory server from the configuration written by setup and found a stored entry again.",
          "Eight agent frameworks loaded the ten tools through their own MCP integration: LangChain and LangGraph, OpenAI Agents SDK, Pydantic AI, CrewAI, LlamaIndex, AutoGen, smolagents and the official MCP SDK. Each ran the same sequence: remember a fact, find it, withdraw it, search again. The withdrawn entry was no longer returned. Each study publishes its code, synthetic data, protocol and offline calculations.",
          "Across 100 fixed lifecycle scenarios, all 751 valid reads were preserved and all 389 forbidden reads were blocked, matching a SQLite reference with retained current authority. After the core change, four SIGKILL interruption scenarios passed on each Linux host, with observed recovery times of 0.227 to 0.383 seconds.",
          "Across eight synthetic development histories retained between sessions, memory achieves 77 successes out of 96, compared with 29 for a lexical baseline with validity checks. The campaign used 192 generations without retries; two Codex readers assessed the answers blind to the configuration.",
          "Targeted core optimizations reduced instrumented workload time by 28.01% and 27.68% on two hosts at 1,000 sources and 50 searches, then by a median 6.79%, with CPU time down 6.77%, at 1,500 sources, with the same checked outcomes and storage sizes.",
          "In a learning study, a model completed task A, received feedback on its actual output and extracted a lesson before a different task B in a fresh session. Across 48 episodes, Luna succeeded in 22 of 24 B tasks with a lesson, 13 with the complete trace and seven without experience; Sol scored 24 of 24 with either, and 12 without. The files produced by all 192 B tasks were reopened and checked independently.",
          "Two sessions of a real agent each passed seven tests on the same thirteen scenarios, with stored lessons delivered automatically. A second agent retrieved that experience and produced code that passed the same tests unchanged, in one task.",
        ],
        fr: [
          "La version 0.4.0a2, première publication sur PyPI, est sortie le 15 novembre 2026 et la 0.4.0a4 a suivi le 17 novembre, toutes deux par publication de confiance depuis GitHub, avec une attestation pour chaque fichier et des sommes de contrôle publiées. Après la première publication, l’installation a été vérifiée depuis PyPI avec pip et uvx, et sous Windows 10 Claude Desktop a lancé le serveur à partir de la configuration écrite par setup puis retrouvé une entrée enregistrée.",
          "Huit frameworks d’agents ont chargé les dix outils par leur propre intégration MCP : LangChain et LangGraph, OpenAI Agents SDK, Pydantic AI, CrewAI, LlamaIndex, AutoGen, smolagents et le SDK MCP officiel. Chacun a exécuté la même séquence : enregistrer un fait, le retrouver, le retirer, chercher à nouveau. L’entrée retirée n’était plus renvoyée. Chaque étude publie son code, ses données synthétiques, son protocole et ses calculs hors ligne.",
          "Sur 100 scénarios de cycle de vie définis à l’avance, les 751 lectures valides sont conservées et les 389 lectures interdites sont bloquées, à égalité avec une référence SQLite conservant une autorité actuelle. Après la modification du noyau, quatre scénarios d’interruption par SIGKILL passent sur chacun des deux hôtes Linux, avec une reprise observée entre 0,227 et 0,383 seconde.",
          "Sur huit historiques synthétiques de développement conservés entre sessions, la mémoire obtient 77 réussites sur 96, contre 29 pour une référence lexicale avec contrôle de validité. La campagne comprend 192 générations sans relance ; deux lecteurs Codex ont évalué les réponses à l’aveugle, sans connaître la configuration.",
          "Des optimisations ciblées du noyau réduisent la durée de la charge instrumentée de 28,01 % et 27,68 % sur deux hôtes à 1 000 sources et 50 recherches, puis de 6,79 % en médiane, avec un temps CPU en baisse de 6,77 %, à 1 500 sources, avec les mêmes résultats vérifiés et les mêmes tailles de stockage.",
          "Dans une étude d’apprentissage, un modèle exécute une tâche A, reçoit un retour sur le fichier réellement produit et en extrait une leçon avant une tâche B différente, dans une nouvelle session. Sur 48 épisodes, Luna réussit 22 tâches B sur 24 avec la leçon, 13 avec la trace complète et sept sans expérience ; Sol en réussit 24 sur 24 avec la leçon comme avec la trace, et 12 sans expérience. Les fichiers des 192 tâches B ont été rouverts et vérifiés indépendamment.",
          "Deux sessions d’un agent réel réussissent chacune sept tests sur les mêmes treize scénarios, avec transmission automatique des leçons enregistrées. Un second agent retrouve cette expérience et produit, sur une mission, un code qui réussit les mêmes tests sans retouche.",
        ],
      },
      evidence: {
        en: [],
        fr: [],
      },
      limitations: {
        en: [
          "Install with pip install persistent-memory-mcp, then run persistent-memory setup with the name of the client. The command keeps the other entries of each configuration file, saves a backup first and changes nothing when run twice. Python code imports persistent_memory directly.",
          "Agent frameworks connect through their own MCP integration, without an adapter to maintain. Over Streamable HTTP with a token, agents on several machines can share one store.",
          "Search by meaning is turned on with --semantic: the model runs in the server process, or an OpenAI-compatible embeddings endpoint such as Ollama provides the vectors. Review mode is turned on with --review.",
        ],
        fr: [
          "L’installation se fait avec pip install persistent-memory-mcp, puis persistent-memory setup suivi du nom du client. La commande conserve les autres entrées de chaque fichier de configuration, enregistre d’abord une sauvegarde et ne change rien si on la relance. Du code Python importe directement persistent_memory.",
          "Les frameworks d’agents se connectent par leur propre intégration MCP, sans adaptateur à maintenir. En Streamable HTTP avec un jeton, des agents répartis sur plusieurs machines peuvent partager la même mémoire.",
          "La recherche par le sens s’active avec --semantic : le modèle tourne dans le processus du serveur, ou un service d’embeddings compatible OpenAI comme Ollama fournit les vecteurs. Le mode de relecture s’active avec --review.",
        ],
      },
    },
    links: [
      {
        label: {
          en: "Try the demo",
          fr: "Voir la démo",
        },
        url: "/demos/persistent-memory/?lang=en",
        urlFr: "/demos/persistent-memory/?lang=fr",
      },
      {
        label: {
          en: "Answer quality: protocol, results and data",
          fr: "Qualité des réponses : protocole, résultats et données",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/answer-quality-20261029/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/answer-quality-20261029/README.fr.md",
      },
      {
        label: {
          en: "Learning from a previous task: study and data",
          fr: "Apprendre d’une tâche précédente : étude et données",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/action-20261023/experience/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/action-20261023/experience/README.fr.md",
      },
      {
        label: {
          en: "Corrections and withdrawals: comparative study",
          fr: "Corrections et retraits : étude comparative",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/lifecycle-20261022/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/lifecycle-20261022/README.fr.md",
      },
      {
        label: {
          en: "Core performance and crash recovery: measurements",
          fr: "Performance du noyau et reprise après panne : mesures",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/efficiency-20261023/core-optimization-20261023/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/efficiency-20261023/core-optimization-20261023/README.fr.md",
      },
      {
        label: {
          en: "Memory cycle after initial loading: paired measurements",
          fr: "Cycle mémoire après chargement : mesures appariées",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/efficiency-20261025/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/efficiency-20261025/README.fr.md",
      },
      {
        label: {
          en: "Identifier validation: three paired measurements",
          fr: "Validation des identifiants : trois mesures appariées",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/efficiency-20261026/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/benchmarks/efficiency-20261026/README.fr.md",
      },
      {
        label: {
          en: "Experience transfer across real tasks and agents",
          fr: "Réutiliser une expérience entre missions et agents réels",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/evidence/experience-transfer-20261026/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/docs/evidence/experience-transfer-20261026/README.fr.md",
      },
      {
        label: {
          en: "Experience transfer comparison with ECC",
          fr: "Comparaison du transfert d’expérience avec ECC",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/evidence/agentic-transfer-20261104/README.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/docs/evidence/agentic-transfer-20261104/README.fr.md",
      },
      {
        label: {
          en: "Earlier eight-task trial: results and original answers",
          fr: "Premier essai sur huit tâches : résultats et réponses originales",
        },
        url: "/demos/persistent-memory/?lang=en#memory-on-off",
        urlFr: "/demos/persistent-memory/?lang=fr#memory-on-off",
      },
      {
        label: {
          en: "Public repository and documentation",
          fr: "Dépôt public et documentation",
        },
        url: "https://github.com/Musyg/persistent-memory",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/README.fr.md",
      },
      {
        label: {
          en: "Package on PyPI",
          fr: "Paquet sur PyPI",
        },
        url: "https://pypi.org/project/persistent-memory-mcp/",
      },
      {
        label: {
          en: "Release 0.4.0a4 and checksums",
          fr: "Version 0.4.0a4 et sommes de contrôle",
        },
        url: "https://github.com/Musyg/persistent-memory/releases/tag/v0.4.0a4",
      },
      {
        label: {
          en: "Recorded terminal demo",
          fr: "Démo enregistrée en terminal",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/demo/README.md",
      },
      {
        label: {
          en: "Connect your tools",
          fr: "Connecter vos outils",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/SETUP.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/docs/SETUP.fr.md",
      },
      {
        label: {
          en: "Agent frameworks checked",
          fr: "Frameworks d’agents vérifiés",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/FRAMEWORKS.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/docs/FRAMEWORKS.fr.md",
      },
      {
        label: {
          en: "Recovery contract",
          fr: "Contrat de reprise",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/RECOVERY.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/docs/RECOVERY.fr.md",
      },
      {
        label: {
          en: "Structured output and admission",
          fr: "Rendu structuré et admission",
        },
        url: "https://github.com/Musyg/persistent-memory/blob/main/docs/ADMISSION.md",
        urlFr:
          "https://github.com/Musyg/persistent-memory/blob/main/docs/ADMISSION.fr.md",
      },
    ],
  },
  {
    id: "bifrost-vpn",
    slug: { en: "bifrost-vpn", fr: "bifrost-vpn" },
    title: "Bifrost",
    brandImage: "/brands/bifrost/bifrost-fond-sombre.png",
    summary: {
      en: "Self-hosted VPN in Rust for Windows and Linux, with WireGuard, a kill switch, and leak-prevention checks.",
      fr: "VPN auto-hébergé en Rust pour Windows et Linux, avec WireGuard, kill switch et contrôles anti-fuite.",
    },
    role: {
      en: "Systems and network design and development",
      fr: "Conception et développement système et réseau",
    },
    status: "public-mvp",
    practice: "software",
    filters: ["software"],
    evidenceCheckedAt: "2026-09-16",
    stack: [
      "Rust",
      "WireGuard",
      "Windows Filtering Platform",
      "nftables",
      "Tokio",
      "Linux",
      "Windows",
    ],
    cardStack: ["Rust", "WireGuard", "WFP", "nftables"],
    sections: {
      summary: {
        en: [
          "Bifrost is a self-hosted VPN for Windows 11 and Linux, written in Rust. Its public MVP provides a background service and command-line client, focused on the tunnel lifecycle and preventing traffic from escaping outside it.",
        ],
        fr: [
          "Bifrost est un VPN auto-hébergé pour Windows 11 et Linux, développé en Rust. Son MVP public comprend un service système et un client en ligne de commande, centrés sur le cycle de vie du tunnel et la prévention des sorties de trafic hors de celui-ci.",
        ],
      },
      role: {
        en: [
          "I design and develop Bifrost: tunnel orchestration, traffic filtering, DNS handling, system integration, and test tooling.",
        ],
        fr: [
          "Je conçois et développe Bifrost : orchestration du tunnel, filtrage réseau, gestion DNS, intégration système et outils de test.",
        ],
      },
      problem: {
        en: [
          "A tunnel can stop, reconnect, or encounter a DNS failure. The system must coordinate these transitions with traffic filtering, rather than treating a successful connection as sufficient protection.",
        ],
        fr: [
          "Un tunnel peut s’interrompre, se reconnecter ou rencontrer une panne DNS. Le système doit coordonner ces transitions avec le filtrage du trafic, plutôt que de considérer une connexion réussie comme une protection suffisante.",
        ],
      },
      architecture: {
        en: [
          "The Rust workspace separates the state machine, privileged daemon, CLI, authenticated IPC, firewall, DNS, and secret storage. WireGuard integrates with the Linux kernel and WireGuardNT on Windows; filtering uses nftables and Windows Filtering Platform respectively.",
        ],
        fr: [
          "L’espace de travail Rust sépare la machine à états, le daemon privilégié, la CLI, les communications IPC authentifiées, le pare-feu, le DNS et le stockage des secrets. WireGuard s’intègre au noyau Linux et à WireGuardNT sous Windows ; le filtrage repose respectivement sur nftables et Windows Filtering Platform.",
        ],
      },
      decisions: {
        en: [
          "The state machine produces actions without making system calls. Firewall policies are represented as data, allowing their behavior to be tested separately from privileged execution. The kill switch is designed to remain armed across connection failures and reconnects.",
        ],
        fr: [
          "La machine à états produit des actions sans effectuer d’appels système. Les politiques de pare-feu sont représentées sous forme de données, ce qui permet de les tester séparément de leur exécution privilégiée. Le kill switch est conçu pour rester armé lors des échecs de connexion et des reconnexions.",
        ],
      },
      security: { en: [], fr: [] },
      testing: {
        en: [
          "The public repository includes leak-test benches and automated Linux and Windows checks. The CI run linked below passed its Linux and Windows jobs, leak suite, dependency audit, and software-component inventory generation. Tests that cannot run in a given environment are tracked separately.",
        ],
        fr: [
          "Le dépôt public comprend des bancs anti-fuite et des contrôles automatisés Linux et Windows. L’exécution CI liée ci-dessous a réussi ses contrôles Linux et Windows, sa suite anti-fuite, son audit des dépendances et la génération de l’inventaire des composants logiciels. Les tests qui ne peuvent pas tourner dans un environnement donné sont suivis séparément.",
        ],
      },
      results: { en: [], fr: [] },
      evidence: { en: [], fr: [] },
      limitations: {
        en: [
          "The project remains in development. The public version provides a daemon and CLI; the graphical interface is not yet published, and no GitHub release is available. Anti-censorship transports and OS telemetry reduction are ongoing work: DNS filtering is implemented, while some Windows layers remain unfinished. This MVP does not guarantee leak-free operation or anonymity in every environment.",
        ],
        fr: [
          "Le projet reste en développement. La version publique fournit un daemon et une CLI ; l’interface graphique n’est pas encore publiée et aucune release GitHub n’est disponible. Les transports anti-censure et la réduction de la télémétrie de l’OS sont en cours : le filtrage DNS est implémenté, tandis que certaines couches Windows restent à terminer. Ce MVP ne constitue pas une garantie universelle d’absence de fuite ou d’anonymat.",
        ],
      },
    },
    links: [
      {
        label: { en: "Public repository", fr: "Dépôt public" },
        url: "https://github.com/Musyg/bifrost-vpn",
      },
      {
        label: {
          en: "Documented project status",
          fr: "État documenté du projet",
        },
        url: "https://github.com/Musyg/bifrost-vpn/blob/2f3a995842a44dd8b4476b11e42354acff4399d2/ETAT.md",
      },
      {
        label: { en: "Linux and Windows CI", fr: "CI Linux et Windows" },
        url: "https://github.com/Musyg/bifrost-vpn/actions/runs/34884823744",
      },
    ],
  },
  {
    id: "celo-credentials",
    slug: { en: "celo-credentials", fr: "celo-credentials" },
    title: "Celo Credentials",
    summary: {
      en: "Explore a Celo Sepolia testnet app for issuing, verifying and revoking education credentials. A relayer pays the issuance fees for recipients.",
      fr: "Attestations de formation non transférables, sans frais pour le bénéficiaire, avec vérification et révocation publiques sur la blockchain.",
    },
    role: {
      en: "Full-stack architecture and implementation",
      fr: "Architecture et réalisation full-stack",
    },
    status: "public-testnet",
    practice: "software",
    filters: ["software", "blockchain"],
    evidenceCheckedAt: "2026-08-16",
    projectStart: { en: "June 2026", fr: "Juin 2026" },
    stack: [
      "Solidity",
      "Foundry",
      "Express",
      "PostgreSQL",
      "Next.js",
      "wagmi",
      "viem",
      "TypeScript",
    ],
    sections: {
      summary: {
        en: [
          "Celo Credentials is a full-stack reference application for gasless, non-transferable education credentials. Institutions sign EIP-712 vouchers off-chain, a relayer pays the gas, and credentials remain publicly verifiable and revocable on Celo.",
        ],
        fr: [
          "Celo Credentials est une application de référence full-stack pour des attestations de formation non transférables et sans frais pour leur bénéficiaire. Les établissements signent des autorisations EIP-712 hors chaîne, un relais paie les frais et les attestations restent vérifiables et révocables publiquement sur Celo.",
        ],
      },
      role: {
        en: [
          "I designed and implemented the smart contract, deployment workflow, relayer backend, frontend integration, and tests.",
        ],
        fr: [
          "J’ai conçu et réalisé le smart contract, le parcours de déploiement, le backend de relais, l’intégration frontend et les tests.",
        ],
      },
      problem: {
        en: [
          "A recipient should receive a verifiable credential without holding funds, while the system still enforces issuer authorization, replay protection, expiry, non-transferability, and revocation.",
        ],
        fr: [
          "Un bénéficiaire doit pouvoir recevoir une attestation vérifiable sans détenir de fonds, tout en conservant l’autorisation des émetteurs, la protection contre le rejeu et l’expiration, la non-transférabilité et la révocation.",
        ],
      },
      architecture: {
        en: [
          "A Foundry-tested Solidity contract validates EIP-712 vouchers. An Express and viem relayer submits transactions, PostgreSQL supports indexing, and a Next.js interface provides connection, issuance, listing, and verification flows.",
        ],
        fr: [
          "Un contrat Solidity testé avec Foundry valide les autorisations EIP-712. Un relais Express et viem soumet les transactions, PostgreSQL prend en charge l’indexation et une interface Next.js fournit les parcours de connexion, d’émission, de liste et de vérification.",
        ],
      },
      decisions: {
        en: [
          "Gas sponsorship stays in a separate relayer, credentials cannot be transferred, nonces are single use, vouchers have a validity period, and revocation is limited to the contract owner or the still-authorized original issuer.",
        ],
        fr: [
          "La prise en charge des frais reste dans un relais séparé, les attestations ne peuvent pas être transférées, les nonces sont à usage unique, les autorisations ont une durée de validité et la révocation est limitée au propriétaire du contrat ou à l’émetteur d’origine encore autorisé.",
        ],
      },
      security: {
        en: [],
        fr: [],
      },
      testing: {
        en: [
          "The public repository reports 11/11 Foundry tests covering minting, soulbound behavior, replay and expiry rejection, unauthorized signers, issuer-bound revocation paths, and fuzzing. CI also validates backend dependencies and the production frontend build.",
        ],
        fr: [
          "Le dépôt public présente 11 tests Foundry réussis sur 11 pour l’émission, la non-transférabilité, le rejet du rejeu et de l’expiration, les signataires non autorisés, les parcours de révocation liés à l’émetteur et le fuzzing. La CI contrôle aussi les dépendances backend et la construction frontend de production.",
        ],
      },
      results: {
        en: [
          "The source-verified Celo Sepolia deployment demonstrates issuer authorization, credential issuance, active read-back, and final revocation through public transactions and chain state.",
        ],
        fr: [
          "Le déploiement Celo Sepolia au code source vérifié démontre l’autorisation d’un émetteur, l’émission d’une attestation, sa lecture à l’état actif et sa révocation finale au moyen de transactions et d’un état publics.",
        ],
      },
      evidence: {
        en: [],
        fr: [],
      },
      limitations: {
        en: [
          "This is a public testnet reference implementation. It has not been externally audited for production use.",
        ],
        fr: [
          "Il s’agit d’une implémentation de référence publique sur testnet. Elle n’a pas fait l’objet d’un audit externe pour un usage en production.",
        ],
      },
    },
    links: [
      {
        label: { en: "Public repository", fr: "Dépôt public" },
        url: "https://github.com/Musyg/celo-credentials-dapp",
      },
      {
        label: { en: "Verified contract", fr: "Contrat vérifié" },
        url: "https://celo-sepolia.blockscout.com/address/0xCE6A729c96C6c5f61d90E0139bCF929A777CCAC7",
      },
    ],
  },
  {
    id: "security-reviews",
    slug: { en: "security-reviews", fr: "security-reviews" },
    title: "Security Reviews",
    summary: {
      en: "Cybersecurity research across the web, applications, smart contracts and AI agents.",
      fr: "Recherche en cybersécurité sur le Web, les applications, les smart contracts et les agents IA.",
    },
    role: {
      en: "Cybersecurity research, red teaming, code reviews and reports",
      fr: "Recherche en cybersécurité, red teaming, revues de code et rapports",
    },
    status: "published-research",
    practice: "security",
    filters: ["security", "web", "blockchain"],
    evidenceCheckedAt: "2026-08-24",
    cardStack: ["Web / API", "Solidity", "LLM / agents", "IPI"],
    stack: [
      "Web / API",
      "LLM / agents",
      "IPI",
      "Solidity",
      "Vyper",
      "Foundry",
      "Circom",
      "Groth16",
      "Halmos",
      "GitHub Actions",
    ],
    sections: {
      summary: {
        en: [
          "This page brings together published code reviews, an AI red teaming case study on Gray Swan, and my research profiles on HackerOne, Cantina and Code4rena.",
          "The Security Reviews GitHub catalogue groups reproducible research by vulnerability class. Each review links a vulnerable target, an exploit proof of concept, a remediated branch, a report, and automated checks.",
        ],
        fr: [
          "Cette page réunit les revues de code publiées, une étude de cas de red teaming IA menée sur Gray Swan et mes profils de recherche sur HackerOne, Cantina et Code4rena.",
          "Le catalogue GitHub Security Reviews regroupe des recherches reproductibles par classe de vulnérabilité. Chaque revue relie une cible vulnérable, une preuve de concept d’exploitation, une branche corrigée, un rapport et des contrôles automatisés.",
        ],
      },
      role: {
        en: [
          "I reproduce the vulnerable behavior, document impact and assumptions, implement or explain remediation, and keep the evidence runnable in CI.",
        ],
        fr: [
          "Je reproduis le comportement vulnérable, documente l’impact et les hypothèses, mets en œuvre ou explique la correction et maintiens les preuves exécutables en CI.",
        ],
      },
      problem: {
        en: [
          "A written finding is difficult to evaluate when the vulnerable state, exploit path, fixed behavior, and assumptions cannot be reproduced independently.",
        ],
        fr: [
          "Un constat écrit reste difficile à évaluer lorsque l’état vulnérable, le parcours d’exploitation, le comportement corrigé et les hypothèses ne peuvent pas être reproduits.",
        ],
      },
      architecture: {
        en: [
          "The catalogue uses one public repository per vulnerability class. Reports, source, exploit tests, fixed branches, and CI remain close enough to compare without hiding the technical path behind a summary page.",
        ],
        fr: [
          "Le catalogue utilise un dépôt public par classe de vulnérabilité. Les rapports, le code source, les tests d’exploitation, les branches corrigées et la CI restent suffisamment proches pour être comparés sans masquer le parcours technique derrière une page de synthèse.",
        ],
      },
      decisions: {
        en: [],
        fr: [],
      },
      security: {
        en: [
          "The research covers Web and application security, Solidity and Vyper contracts, ZK circuits, formal verification, and indirect prompt injection. My public profiles document contributions involving the Treasury Board of Canada Secretariat, Reserve Protocol, Revert Finance, Chainlink Payment Abstraction V2, and K2.",
        ],
        fr: [
          "Les recherches couvrent la sécurité Web et applicative, les contrats Solidity et Vyper, les circuits ZK, la vérification formelle et l’injection indirecte de prompts. Mes profils publics documentent des contributions concernant le Secrétariat du Conseil du Trésor du Canada, Reserve Protocol, Revert Finance, Chainlink Payment Abstraction V2 et K2.",
        ],
      },
      testing: {
        en: [
          "Public repositories include executable exploit and remediation checks using the tool appropriate to each target, including Foundry, Halmos, Circom, and GitHub Actions.",
        ],
        fr: [
          "Les dépôts publics comprennent des contrôles exécutables de l’exploitation et de la correction avec l’outil adapté à chaque cible, notamment Foundry, Halmos, Circom et GitHub Actions.",
        ],
      },
      results: {
        en: [
          "Published examples cover share inflation, signature replay, reward accounting drift, oracle freshness, reentrancy, fee rounding, access control, under-constrained circuits, and arithmetic verification.",
        ],
        fr: [
          "Les exemples publiés couvrent l’inflation de parts, le rejeu de signatures, la dérive de comptabilisation des récompenses, la fraîcheur des oracles, la réentrance, l’arrondi des frais, le contrôle d’accès, les circuits sous-contraints et la vérification arithmétique.",
        ],
      },
      evidence: {
        en: [],
        fr: [],
      },
      limitations: {
        en: ["Confidential submissions are not included in this catalogue."],
        fr: [
          "Les signalements confidentiels ne figurent pas dans ce catalogue.",
        ],
      },
    },
    links: [
      {
        label: {
          en: "Security Reviews catalogue",
          fr: "Catalogue Security Reviews",
        },
        url: "https://github.com/Musyg/security-reviews",
      },
      {
        label: {
          en: "Profiles and contributions",
          fr: "Profils et contributions",
        },
        url: "#security-profiles-title",
      },
    ],
  },
  {
    id: "agent-resilience",
    slug: { en: "agent-resilience", fr: "agent-resilience" },
    title: "Agent Resilience",
    summary: {
      en: "Agent Resilience is a Python package for distributed agents. It includes a circuit breaker, a Redis dead-letter queue and an MQTT buffer for outages.",
      fr: "Composants réutilisables de gestion des pannes pour les systèmes d’agents distribués.",
    },
    role: {
      en: "Python package design, implementation, tests, and release",
      fr: "Conception du package Python, réalisation, tests et publication",
    },
    status: "stable-release",
    practice: "ai",
    filters: ["ai", "software"],
    evidenceCheckedAt: "2026-08-13",
    stack: ["Python", "Redis", "MQTT", "pytest", "GitHub Actions"],
    sections: {
      summary: {
        en: [
          "Agent Resilience packages a circuit breaker, a Redis-backed dead-letter queue, and an offline MQTT buffer for agent and service workloads that cannot assume every dependency is available.",
        ],
        fr: [
          "Agent Resilience regroupe un circuit breaker, une file de messages en échec adossée à Redis et un tampon MQTT hors ligne pour des agents et services qui ne peuvent pas supposer que chaque dépendance reste disponible.",
        ],
      },
      role: {
        en: [
          "I designed the package interfaces, implemented the failure modes, wrote the tests and usage examples, configured packaging and CI, and published v0.1.0.",
        ],
        fr: [
          "J’ai conçu les interfaces du package, réalisé les modes de panne, écrit les tests et exemples d’utilisation, configuré le packaging et la CI, puis publié la version v0.1.0.",
        ],
      },
      problem: {
        en: [
          "Distributed agents need predictable behavior when an API fails repeatedly, a broker is offline, or a message cannot be processed immediately.",
        ],
        fr: [
          "Les agents distribués ont besoin d’un comportement prévisible lorsqu’une API échoue à répétition, qu’un broker est hors ligne ou qu’un message ne peut pas être traité immédiatement.",
        ],
      },
      architecture: {
        en: [
          "The components remain independent and composable. The circuit breaker controls repeated calls, the dead-letter queue retains failed work in Redis, and the MQTT buffer stores outbound messages until connectivity returns.",
        ],
        fr: [
          "Les composants restent indépendants et composables. Le circuit breaker contrôle les appels répétés, la file de messages en échec conserve le travail dans Redis et le tampon MQTT stocke les messages sortants jusqu’au retour de la connexion.",
        ],
      },
      decisions: {
        en: [
          "The package favors explicit state and small integration surfaces. It provides building blocks rather than imposing an agent framework or hiding recovery behind global process state.",
        ],
        fr: [
          "Le package privilégie des états explicites et de petites surfaces d’intégration. Il fournit des composants plutôt que d’imposer un framework d’agents ou de masquer la reprise derrière un état global du processus.",
        ],
      },
      security: {
        en: [],
        fr: [],
      },
      testing: {
        en: [
          "The public release includes automated tests, package builds, and CI across the supported Python versions.",
        ],
        fr: [
          "La version publique comprend des tests automatisés, la construction du package et une CI couvrant les versions de Python prises en charge.",
        ],
      },
      results: {
        en: [
          "Version v0.1.0 is publicly released with documented installation and examples for each resilience component.",
          "The circuit breaker demo follows a dependency outage, blocked requests and recovery: three failures open the circuit, two requests are rejected without calling upstream, then a successful probe restores normal flow. Two recorded executions of the same scenario compare the calls reaching the dependency with and without protection.",
          "Two more scenarios follow a failed task through the DLQ and a successful replay, and MQTT messages buffered during an outage then transmitted after reconnection.",
        ],
        fr: [
          "La version v0.1.0 est publiée avec une installation documentée et des exemples pour chaque composant de résilience.",
          "La démo du circuit breaker suit une panne, le blocage des appels et la reprise : trois échecs ouvrent le circuit, deux demandes sont rejetées sans appeler la dépendance, puis une sonde réussie rétablit le flux normal. Deux exécutions enregistrées du même scénario comparent les appels qui atteignent la dépendance, avec et sans protection.",
          "Deux autres parcours suivent une tâche en échec jusqu’à la DLQ puis à sa relance réussie, et des messages MQTT conservés pendant une coupure puis transmis à la reconnexion.",
        ],
      },
      evidence: {
        en: [],
        fr: [],
      },
      limitations: {
        en: [
          "These are integration components, not a complete agent platform. Production users must select persistence, retry, monitoring, and operational policies for their own environment.",
        ],
        fr: [
          "Il s’agit de composants d’intégration, pas d’une plateforme d’agents complète. Les utilisateurs en production doivent choisir les politiques de persistance, de nouvelle tentative, de supervision et d’exploitation adaptées à leur environnement.",
        ],
      },
    },
    links: [
      {
        label: { en: "Try the demo", fr: "Voir la démo" },
        url: "/demos/agent-resilience/?lang=en",
        urlFr: "/demos/agent-resilience/?lang=fr",
      },
      {
        label: { en: "Public repository", fr: "Dépôt public" },
        url: "https://github.com/Musyg/agent-resilience",
      },
      {
        label: { en: "Release v0.1.0", fr: "Release v0.1.0" },
        url: "https://github.com/Musyg/agent-resilience/releases/tag/v0.1.0",
      },
    ],
  },
  {
    id: "inaricom",
    slug: { en: "inaricom", fr: "inaricom" },
    title: "Inaricom",
    summary: {
      en: "WordPress/WooCommerce and React website, supplier integration, commerce and sales agents, quote and invoicing workflows, and event analytics.",
      fr: "Site WordPress/WooCommerce et React, intégration fournisseur, agents e-commerce et commerciaux, parcours devis et facturation, analyse des événements.",
    },
    role: {
      en: "Website, backend and business-agent development",
      fr: "Développement du site, du backend et des agents métier",
    },
    practice: "software",
    filters: ["software", "web", "ai"],
    evidenceCheckedAt: "2026-10-11",
    projectStart: { en: "2023", fr: "2023" },
    cardStack: [
      "WordPress",
      "WooCommerce",
      "React 19",
      "TypeScript",
      "Vite",
      "PHP",
      "REST",
      "Python",
    ],
    stack: [
      "WordPress",
      "WooCommerce",
      "PHP",
      "REST",
      "React 19",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "Qdrant",
      "FAISS",
      "MQTT",
      "TimescaleDB",
    ],
    sections: {
      summary: {
        en: [
          "Inaricom brings together services, technical publishing and commerce. I develop its WordPress/WooCommerce backend and React interfaces, alongside agents for ecommerce operations, customer support and sales workflows.",
        ],
        fr: [
          "Inaricom réunit services, publication technique et commerce. Je développe son backend WordPress/WooCommerce et ses interfaces React, ainsi que les agents destinés aux opérations e-commerce, au SAV et aux parcours commerciaux.",
        ],
      },
      role: {
        en: [
          "I develop the website and backend: WordPress content models, custom PHP plugins and REST endpoints, React interfaces, contact flows and deployment tooling. I also built a DigiKey integration to search and import product references into WooCommerce, enrich product information and update prices and availability.",
          "I also develop Inaricom’s business services: ecommerce tools, document-grounded support and a sales-agent chain for prospecting, qualification, negotiation, closing and follow-up. The work includes quote and contract preparation, client acceptance and PDF invoicing modules linked to WooCommerce orders. I built a WooCommerce tracking pixel and the event-to-KPI pipeline feeding Analytics Hub.",
        ],
        fr: [
          "Je développe le site et son backend : modèles de contenu WordPress, extensions PHP et points d’accès REST dédiés, interfaces React, parcours de contact et outils de déploiement. J’ai également créé une intégration DigiKey pour rechercher et importer des références dans WooCommerce, enrichir les fiches produits et mettre à jour les prix et disponibilités.",
          "Je développe aussi les services métier d’Inaricom : outils e-commerce, assistance fondée sur les documents et chaîne d’agents commerciaux pour la prospection, la qualification, la négociation, le closing et le suivi. Le travail comprend la préparation des devis et contrats, l’acceptation client et les modules de facturation PDF reliés aux commandes WooCommerce. J’ai créé un pixel de suivi WooCommerce et la chaîne d’événements et de KPI destinée à l’Analytics Hub.",
        ],
      },
      problem: {
        en: [
          "The goal is to combine service content, technical publishing, contact and quote paths, and e-commerce while retaining the established content and commerce backend.",
        ],
        fr: [
          "L’objectif est de réunir les contenus de services, la publication technique, les parcours de contact et de devis ainsi que l’e-commerce en conservant le backend éditorial et commercial existant.",
        ],
      },
      architecture: {
        en: [
          "A custom PHP plugin defines content models, taxonomies, structured data, REST endpoints, and conditional React mount points. Vite builds page-specific React 19 and TypeScript interfaces while WooCommerce retains catalogue and purchase flows.",
          "A separate supplier integration connects the DigiKey API to WooCommerce products. It maps descriptions, images and technical attributes, with manual updates and a scheduled price and stock synchronisation mechanism. A custom contact endpoint connects the website form to WordPress mail handling.",
          "Python/FastAPI services connect the ecommerce agent to WooCommerce catalogue, stock and order information. Catalogue retrieval uses FAISS; Qdrant provides ecommerce knowledge and store-specific support documents. These sources inform the support workflow and response preparation.",
          "The sales-agent chain connects prospecting, qualification, negotiation and closing. The commercial case retains the quote, contract, operator approval and client acceptance. Dedicated PHP modules link PDF invoice generation and archiving to the accepted quote, WooCommerce order and payment receipt.",
          "The tracking pixel collects storefront events; analytics services aggregate and attribute them before publishing KPI snapshots to Analytics Hub over MQTT. Business-agent events provide a second input to the analysis pipeline.",
        ],
        fr: [
          "Une extension PHP dédiée définit les modèles de contenu, les taxonomies, les données structurées, les points d’accès REST et les points de montage conditionnels de React. Vite construit des interfaces React 19 et TypeScript propres à chaque page, tandis que WooCommerce conserve le catalogue et les parcours d’achat.",
          "Une intégration fournisseur distincte relie l’API DigiKey aux produits WooCommerce. Elle associe descriptions, images et caractéristiques techniques, avec des mises à jour manuelles et un mécanisme de synchronisation programmé des prix et stocks. Un point d’accès dédié relie le formulaire de contact à l’envoi de courriels WordPress.",
          "Des services Python/FastAPI relient l’agent e-commerce aux informations de catalogue, de stock et de commande de WooCommerce. La recherche dans le catalogue utilise FAISS ; Qdrant apporte les connaissances e-commerce et les documents SAV du site. Ces sources alimentent le parcours d’assistance et la préparation des réponses.",
          "La chaîne d’agents commerciaux relie prospection, qualification, négociation et closing. Le dossier commercial conserve le devis, le contrat, la validation opérateur et l’acceptation du client. Des modules PHP dédiés relient la génération et l’archivage des factures PDF au devis accepté, à la commande WooCommerce et au reçu de paiement.",
          "Le pixel collecte les événements du site ; les services d’analyse les agrègent et leur attribuent des canaux avant de transmettre les KPI à l’Analytics Hub via MQTT. Les événements des agents métier constituent une seconde entrée de la chaîne d’analyse.",
        ],
      },
      decisions: {
        en: [
          "React is loaded only where an interface needs it. Classic WordPress and WooCommerce pages remain available, and the custom layer focuses on services, content, structured data, and interactions rather than reimplementing commerce.",
          "I separate catalogue retrieval, store documents and sales context so each workflow uses the appropriate source. Qualification and document preparation are distinct from approval, signature and payment.",
        ],
        fr: [
          "React n’est chargé que lorsqu’une interface en a besoin. Les pages WordPress et WooCommerce classiques restent disponibles et la couche dédiée se concentre sur les services, les contenus, les données structurées et les interactions plutôt que de réimplémenter le commerce.",
          "Je distingue recherche catalogue, documents du site et contexte commercial pour fournir les bonnes sources à chaque parcours. La qualification et la préparation documentaire restent des étapes distinctes de la validation, de la signature et du paiement.",
        ],
      },
      security: {
        en: [],
        fr: [],
      },
      testing: {
        en: [],
        fr: [],
      },
      results: {
        en: [],
        fr: [],
      },
      evidence: {
        en: [
          "Project documentation is available through the resources below. Integration source code is private.",
        ],
        fr: [
          "La documentation du projet est disponible dans les ressources ci-dessous. Le code des intégrations est privé.",
        ],
      },
      limitations: {
        en: [
          "The supplier and contact-backend integrations are developed. The sales-agent chain and its quote-to-invoice workflow are being integrated.",
        ],
        fr: [
          "Les intégrations fournisseur et backend de contact sont développées. La chaîne d’agents commerciaux et son parcours devis-facturation sont en cours d’intégration.",
        ],
      },
    },
    links: [
      {
        label: { en: "Visit Inaricom", fr: "Voir Inaricom" },
        url: "https://inaricom.com",
      },
      {
        label: { en: "Public case study", fr: "Étude de cas publique" },
        url: "https://github.com/Musyg/Musyg/blob/main/case-studies/en/inaricom.md",
        urlFr:
          "https://github.com/Musyg/Musyg/blob/main/case-studies/fr/inaricom.md",
      },
    ],
  },
  {
    id: "mikasshop",
    slug: { en: "mikasshop", fr: "mikasshop" },
    title: "Mika's Shop",
    summary: {
      en: "Shopify storefront, AI store assistant, customer-support agents, content workflows and custom event analytics.",
      fr: "Boutique Shopify, assistant conversationnel IA, agents SAV, parcours éditoriaux et analyse des événements sur mesure.",
    },
    role: {
      en: "Storefront design, AI agents and ecommerce analytics",
      fr: "Conception de la boutique, agents IA et analyse e-commerce",
    },
    status: "store-and-integrations",
    practice: "software",
    filters: ["software", "web", "ai"],
    evidenceCheckedAt: "2026-10-11",
    projectStart: { en: "2024", fr: "2024" },
    cardStack: [
      "Shopify",
      "Python",
      "FastAPI",
      "Shopify APIs",
      "Qdrant",
      "SSE",
      "MQTT",
    ],
    stack: [
      "Shopify",
      "Liquid theme configuration",
      "Shopify Markets",
      "Multilingual content",
      "Python",
      "FastAPI",
      "Shopify APIs",
      "SSE",
      "MQTT",
      "Qdrant",
      "FAISS",
      "TimescaleDB",
    ],
    sections: {
      summary: {
        en: [
          "Mika is the real cat at the heart of the Mika's Shop brand. Behind the Shopify storefront, I developed an AI store assistant, ecommerce and support agents, customer-relationship workflows and event analytics. Visitors can browse by cat profile or product category; the assistant guides them using catalogue and site information.",
        ],
        fr: [
          "Mika est le vrai chat qui incarne la marque Mika's Shop. Derrière la boutique Shopify, j’ai développé un assistant conversationnel IA, des agents e-commerce et SAV, des parcours de relation client et l’analyse des événements. La navigation propose des entrées par profil de chat ou catégorie de produits ; l’assistant guide les visiteurs à partir du catalogue et des contenus du site.",
        ],
      },
      role: {
        en: [
          "I designed and built the storefront, from the theme, navigation and collections to localization, editorial content and launch. I also developed the store’s AI assistant interface and backend, its catalogue and site-content tools, and its customer-support agent integration.",
          "The work also includes branded customer-relationship workflows, a custom tracking pixel, KPI delivery to Analytics Hub and an editorial workflow that prepares French and English product-based drafts for review.",
        ],
        fr: [
          "J’ai conçu et réalisé la boutique, du thème, de la navigation et des collections à la localisation, aux contenus éditoriaux et à la mise en ligne. J’ai aussi développé l’interface et le backend de l’assistant conversationnel, ses outils d’accès au catalogue et aux contenus du site, ainsi que l’intégration de l’agent SAV de la boutique.",
          "Le travail comprend aussi les parcours de relation client aux couleurs de la marque, un pixel de suivi maison, la transmission de KPI à l’Analytics Hub et un parcours éditorial qui prépare des brouillons français et anglais à partir des produits, à relire avant publication.",
        ],
      },
      problem: {
        en: [
          "The store needed a clear way to match products to different cat behaviors while still preserving a familiar, localized e-commerce journey.",
        ],
        fr: [
          "La boutique devait proposer une manière claire d’associer les produits à différents comportements de chats tout en conservant un parcours e-commerce familier et localisé.",
        ],
      },
      architecture: {
        en: [
          "Shopify provides hosted commerce, catalogue, localization, cart, and checkout. The storefront theme organizes collections by product type and cat profile, multilingual content, editorial pages, and customer information.",
          "The store’s AI assistant uses a Python/FastAPI service with tool calls for product advice, catalogue search, stock, store policies and navigation links. A browser widget displays responses over SSE. A separate customer-support service handles support requests, response drafts, operator approval and escalation pathways, with MQTT connecting the approval workflow.",
          "The ecommerce backend supplies catalogue retrieval through FAISS and business knowledge and store policies through Qdrant. Product prices and availability come from dedicated Shopify-reading tools. The content workflow prepares product-based drafts; content and SEO skills document task-specific instructions and editorial methods.",
          "The custom pixel collects storefront events such as product views, cart additions and purchase steps. The analytics pipeline stores, aggregates and attributes events, then sends KPI snapshots to Analytics Hub via MQTT. Support and ecommerce agents also emit business events for analysis.",
        ],
        fr: [
          "Shopify fournit le commerce hébergé, le catalogue, la localisation, le panier et le passage en caisse. Le thème de la vitrine organise les collections par type de produit et profil de chat, les contenus multilingues, les pages éditoriales et les informations clients.",
          "L’assistant de la boutique s’appuie sur un service Python/FastAPI et des appels d’outils pour le conseil produit, la recherche dans le catalogue, les stocks, les politiques de la boutique et les liens de navigation. Un widget affiche les réponses via SSE. Un service SAV distinct gère les demandes d’assistance, les brouillons, les validations et les transmissions à un opérateur, avec MQTT pour relier le parcours de validation.",
          "Le backend e-commerce apporte la recherche catalogue via FAISS, ainsi que les connaissances métier et les politiques de la boutique via Qdrant. Les prix et disponibilités proviennent d’outils dédiés de lecture Shopify. Le parcours éditorial prépare des brouillons à partir des produits ; des skills de contenu et de SEO décrivent les consignes propres aux tâches et les méthodes éditoriales.",
          "Le pixel maison collecte les événements de la boutique, notamment les vues produit, ajouts au panier et étapes d’achat. La chaîne d’analyse stocke, agrège et attribue ces événements, puis transmet des KPI à l’Analytics Hub via MQTT. Les agents SAV et e-commerce émettent également des événements métier destinés à l’analyse.",
        ],
      },
      decisions: {
        en: [
          "Shopify retains checkout and commerce while custom services handle guidance and support. The assistant’s tool set focuses on site information rather than order lookup or purchases. Customer support follows a separate workflow with configurable response routing and operator escalation; it is not the public shopping chat.",
        ],
        fr: [
          "Shopify conserve le paiement et le commerce, tandis que les services sur mesure prennent en charge le conseil et l’assistance. Les outils de l’assistant portent sur les informations du site, pas sur le suivi de commandes ni les achats. Le SAV suit un parcours distinct, avec un mode de réponse configurable et une transmission à un opérateur ; il ne se confond pas avec l’assistant public.",
        ],
      },
      security: {
        en: [],
        fr: [],
      },
      testing: {
        en: [],
        fr: [],
      },
      results: {
        en: [
          "The public store is live with English, French, and German content, localized regions and currencies, product collections, editorial content, and a downloadable adoption guide.",
        ],
        fr: [
          "La boutique publique est en ligne avec des contenus en anglais, français et allemand, des régions et devises localisées, des collections de produits, des contenus éditoriaux et un guide d’adoption téléchargeable.",
        ],
      },
      evidence: {
        en: [
          "Explore the storefront and its case study. The assistant and support integrations use private source code.",
        ],
        fr: [
          "Découvrez la boutique et son étude de cas. Le code de l’assistant et des intégrations SAV est privé.",
        ],
      },
      limitations: {
        en: [
          "The store is online. The AI assistant and customer-support integrations are developed.",
        ],
        fr: [
          "La boutique est en ligne. L’assistant IA et les intégrations SAV sont développés.",
        ],
      },
    },
    links: [
      {
        label: { en: "Live store", fr: "Boutique publique" },
        url: "https://mikasshop.com",
      },
      {
        label: { en: "Case study", fr: "Étude de cas" },
        url: "https://github.com/Musyg/Musyg/blob/main/case-studies/en/mikasshop.md",
        urlFr:
          "https://github.com/Musyg/Musyg/blob/main/case-studies/fr/mikasshop.md",
      },
    ],
  },
  {
    id: "pedi-sense",
    slug: { en: "pedi-sense", fr: "pedi-sense" },
    title: "Pedi-Sense",
    summary: {
      en: "Shopify storefront, customer-support agent, ecommerce agents, branded email workflows and event analytics.",
      fr: "Boutique Shopify, agent SAV, agents e-commerce, automatisations email et analyse des événements.",
    },
    role: {
      en: "Storefront design, agent development and backend integrations",
      fr: "Conception de la boutique, développement d’agents et intégrations backend",
    },
    status: "store-and-integrations",
    practice: "software",
    filters: ["software", "web", "ai"],
    evidenceCheckedAt: "2026-10-11",
    projectStart: { en: "Late 2022", fr: "Fin 2022" },
    cardStack: ["Shopify", "Python", "Shopify APIs", "MQTT", "Listmonk"],
    stack: [
      "Shopify",
      "Liquid theme configuration",
      "Shopify Markets",
      "Localized metadata",
      "Python",
      "Shopify APIs",
      "MQTT",
      "Listmonk",
      "Qdrant",
      "FAISS",
      "TimescaleDB",
    ],
    sections: {
      summary: {
        en: [
          "Pedi-Sense combines a Shopify storefront with ecommerce and support agents, branded email workflows, catalogue retrieval and event analytics. The work covers the customer-facing store and the business workflows behind it.",
        ],
        fr: [
          "Pedi-Sense associe une boutique Shopify à des agents e-commerce et SAV, des emails aux couleurs de la marque, une recherche catalogue et l’analyse des événements. Le travail couvre la boutique visible par les clients et les parcours métier qui l’accompagnent.",
        ],
      },
      role: {
        en: [
          "I designed and implemented the storefront, from theme composition and product options to localization, content and launch. I also developed Pedi-Sense’s business integrations, including customer-support workflows, branded emails and storefront event collection.",
          "I built the store’s tracking-pixel integration and the event-to-KPI path into Analytics Hub. The agent workflows also connect to semantic catalogue retrieval and ecommerce knowledge, with content and SEO workflows developed for the store.",
        ],
        fr: [
          "J’ai conçu et réalisé la boutique, de la composition du thème et des options produit à la localisation, aux contenus et à la mise en ligne. J’ai aussi développé les intégrations métier de Pedi-Sense, notamment les parcours SAV, les emails aux couleurs de la marque et la collecte des événements de la boutique.",
          "J’ai développé l’intégration du pixel de suivi et le parcours des événements jusqu’aux KPI de l’Analytics Hub. Les agents sont aussi reliés à la recherche sémantique du catalogue et aux connaissances e-commerce, avec des parcours de contenu et de SEO développés pour la boutique.",
        ],
      },
      problem: {
        en: [
          "A focused catalogue needs enough structure for product variants, bundle options, practical information, customer support, localization, and editorial content without obscuring the purchase path.",
        ],
        fr: [
          "Un catalogue ciblé a besoin d’une structure suffisante pour les variantes, les offres par lot, les informations pratiques, l’assistance, la localisation et les contenus éditoriaux sans masquer le parcours d’achat.",
        ],
      },
      architecture: {
        en: [
          "Shopify handles the catalogue, accounts, cart and checkout. Python services connect ecommerce and support agents to product, stock and order information. The support workflow prepares responses for review and escalation; branded email workflows cover order confirmations, abandoned carts and shipping through Listmonk.",
          "Catalogue retrieval uses FAISS, while Qdrant provides ecommerce knowledge and store-specific policies and FAQs. The content and SEO workflow includes task instructions documented as skills. This separates catalogue facts, support documents and editorial methods.",
          "The store’s custom pixel integration collects navigation and purchase-path events. Analytics services store, aggregate and attribute them, then publish KPI snapshots to Analytics Hub over MQTT. Events emitted by the business agents feed the analysis pipeline too.",
        ],
        fr: [
          "Shopify prend en charge le catalogue, les comptes, le panier et le paiement. Des services Python relient les agents e-commerce et SAV aux informations de produit, de stock et de commande. Le SAV prépare les réponses à valider et les transmissions à un opérateur ; les automatisations email couvrent confirmations de commande, paniers abandonnés et expéditions via Listmonk.",
          "La recherche catalogue utilise FAISS, tandis que Qdrant apporte les connaissances e-commerce, les politiques et les FAQ de la boutique. Le parcours de contenu et de SEO comprend des consignes de tâche documentées sous forme de skills. Les faits du catalogue, les documents SAV et les méthodes éditoriales restent ainsi distincts.",
          "L’intégration du pixel maison collecte les événements de navigation et du parcours d’achat. Les services d’analyse les stockent, les agrègent et leur attribuent des canaux, puis publient des KPI vers l’Analytics Hub via MQTT. Les événements émis par les agents métier alimentent aussi la chaîne d’analyse.",
        ],
      },
      decisions: {
        en: [
          "I kept checkout within Shopify while developing business workflows separately. Support includes draft responses for review and escalation to an operator. Email templates cover order confirmations, abandoned carts and shipping notifications.",
        ],
        fr: [
          "J’ai conservé le paiement dans Shopify tout en développant les parcours métier séparément. Le SAV comprend des brouillons à valider et une transmission à un opérateur. Les modèles d’emails couvrent les confirmations de commande, les paniers abandonnés et les expéditions.",
        ],
      },
      security: {
        en: [],
        fr: [],
      },
      testing: {
        en: [],
        fr: [],
      },
      results: {
        en: [
          "The live store presents a complete purchase journey in French, English, German, Italian, and Spanish, with localized regions, currencies, product choices, customer information, and editorial content.",
        ],
        fr: [
          "La boutique en ligne présente un parcours d’achat complet en français, anglais, allemand, italien et espagnol, avec des régions, devises, choix de produits, informations clients et contenus éditoriaux localisés.",
        ],
      },
      evidence: {
        en: [
          "Explore the storefront and its case study. The business integrations use private source code.",
        ],
        fr: [
          "Découvrez la boutique et son étude de cas. Le code des intégrations métier est privé.",
        ],
      },
      limitations: {
        en: [
          "The store is online. The agent services and backend integrations are developed.",
        ],
        fr: [
          "La boutique est en ligne. Les services d’agents et les intégrations backend sont développés.",
        ],
      },
    },
    links: [
      {
        label: { en: "Live store", fr: "Boutique publique" },
        url: "https://pedi-sense.com",
      },
      {
        label: { en: "Case study", fr: "Étude de cas" },
        url: "https://github.com/Musyg/Musyg/blob/main/case-studies/en/pedi-sense.md",
        urlFr:
          "https://github.com/Musyg/Musyg/blob/main/case-studies/fr/pedi-sense.md",
      },
    ],
  },
];

export type PlatformId =
  "github" | "gray-swan" | "hackerone" | "cantina" | "code4rena";

export const professionalProfiles: Array<{
  platform: PlatformId;
  name: string;
  handle: string;
  association: Bilingual;
  url: string;
}> = [
  {
    name: "GitHub",
    platform: "github",
    handle: "Musyg",
    association: {
      en: "Public repositories and releases",
      fr: "Dépôts publics et releases",
    },
    url: "https://github.com/Musyg",
  },
  {
    name: "Gray Swan Arena",
    platform: "gray-swan",
    handle: "GilMu",
    association: {
      en: "Indirect prompt injection research and adversarial AI evaluation",
      fr: "Recherche sur l’injection indirecte de prompts et évaluation adversariale de l’IA",
    },
    url: "https://app.grayswan.ai/arena/user/6a3043c8221a153764c96ab5",
  },
  {
    name: "HackerOne",
    platform: "hackerone",
    handle: "@gilmu",
    association: {
      en: "Treasury Board of Canada Secretariat",
      fr: "Secrétariat du Conseil du Trésor du Canada",
    },
    url: "https://hackerone.com/gilmu",
  },
  {
    name: "Cantina",
    platform: "cantina",
    handle: "@GilMu",
    association: {
      en: "Reserve Protocol and Revert Finance",
      fr: "Reserve Protocol et Revert Finance",
    },
    url: "https://cantina.xyz/u/GilMu",
  },
  {
    name: "Code4rena",
    platform: "code4rena",
    handle: "@GiMu84",
    association: {
      en: "Chainlink Payment Abstraction V2 and K2",
      fr: "Chainlink Payment Abstraction V2 et K2",
    },
    url: "https://code4rena.com/@GiMu84",
  },
];

export const practicePages: Record<
  Practice,
  {
    title: Bilingual;
    lead: Bilingual;
    capabilities: { en: string[]; fr: string[] };
    projectIds: string[];
    evidence: { en: string[]; fr: string[] } | PublicLink[];
  }
> = {
  software: {
    title: { en: "Software engineering", fr: "Ingénierie logicielle" },
    lead: {
      en: "Backend services, infrastructure, web applications, blockchain, and open-source tools.",
      fr: "Services backend, infrastructure, applications web, blockchain et outils open source.",
    },
    capabilities: {
      en: [
        "Backend APIs, asynchronous services, integrations, and observability",
        "Rust systems software, Windows and Linux services, and network orchestration",
        "React and TypeScript interfaces connected to existing platforms",
        "WordPress, WooCommerce, Shopify, and localized commerce paths",
        "Smart-contract applications and public testnet deployments",
        "Packaging, CI, release engineering, and operational documentation",
      ],
      fr: [
        "API backend, services asynchrones, intégrations et observabilité",
        "Logiciels système en Rust, services Windows et Linux et orchestration réseau",
        "Interfaces React et TypeScript reliées à des plateformes existantes",
        "WordPress, WooCommerce, Shopify et parcours commerciaux localisés",
        "Applications de smart contracts et déploiements publics sur testnet",
        "Packaging, CI, publication de versions et documentation d’exploitation",
      ],
    },
    projectIds: [
      "persistent-memory",
      "bifrost-vpn",
      "celo-credentials",
      "agent-resilience",
      "inaricom",
      "mikasshop",
      "pedi-sense",
    ],
    evidence: {
      en: [
        "Source-verified Celo Sepolia deployment and reproducible lifecycle",
        "Public Shopify storefronts with bilingual case studies",
        "Published Python packages, releases, tests, and CI",
        "Inaricom website with documented WordPress, WooCommerce and React architecture",
      ],
      fr: [
        "Déploiement Celo Sepolia au code source vérifié et cycle reproductible",
        "Boutiques Shopify publiques avec études de cas bilingues",
        "Packages Python, releases, tests et CI publics",
        "Site Inaricom avec architecture WordPress, WooCommerce et React documentée",
      ],
    },
  },
  ai: {
    title: {
      en: "AI engineering and multi-agent systems",
      fr: "Ingénierie IA et systèmes multi-agents",
    },
    lead: {
      en: "I design AI systems that bring together specialized agents, language models, memory and tools. I develop their orchestration and their capabilities for analysis, automation and interaction, while exploring prediction and decision support through machine learning.",
      fr: "Je conçois des systèmes d’IA qui associent agents spécialisés, modèles de langage, mémoire et outils. Je développe leur orchestration et leurs capacités d’analyse, d’automatisation et d’interaction, tout en explorant la prédiction et l’aide à la décision par l’apprentissage automatique.",
    },
    capabilities: {
      en: [
        "Distributed multi-agent orchestration, capability-based routing and tool-enabled Python workflows",
        "Local LLM routing, GGUF operations, and resource-aware model loading",
        "Graph and vector memory, event buses, and real-time interaction",
        "Predictive experimentation, forecasting and simulated decision support",
        "Voice and multimodal interaction: streaming speech, vision and document processing",
        "Observability, circuit breakers, dead-letter queues, offline buffers and recovery",
        "Applications include commerce and customer support: Python services connected to business APIs, with operator review and escalation in support workflows",
        "Pilot design, controls, evidence, and governance for AI adoption",
      ],
      fr: [
        "Orchestration multi-agent distribuée, routage fondé sur les capacités et workflows Python avec outils",
        "Routage de LLM locaux, exploitation de GGUF et chargement adapté aux ressources",
        "Mémoire graphe et vectorielle, bus d’événements et interaction en temps réel",
        "Expérimentation prédictive, prévision et aide à la décision en simulation",
        "Interaction vocale et multimodale : parole en flux continu, vision et traitement de documents",
        "Observabilité, circuit breakers, files de messages en échec, tampons hors ligne et reprise",
        "Applications au commerce et au SAV : services Python reliés aux API métier, avec validation et transmission à un opérateur dans les parcours SAV",
        "Conception de pilotes, contrôles, preuves et gouvernance pour l’adoption de l’IA",
      ],
    },
    projectIds: [
      "persistent-memory",
      "agent-resilience",
      "mikasshop",
      "pedi-sense",
      "inaricom",
    ],
    evidence: [
      {
        label: {
          en: "Talos, since December 2024: public architecture and evaluation material; implementation remains private",
          fr: "Talos, depuis décembre 2024 : architecture et éléments d’évaluation publics ; l’implémentation reste privée",
        },
        url: "https://github.com/Musyg/talos",
      },
      {
        label: {
          en: "Agent Resilience: public source, tests, packaging, and CI",
          fr: "Agent Resilience : code source, tests, packaging et CI publics",
        },
        url: "https://github.com/Musyg/agent-resilience",
      },
      {
        label: {
          en: "Production Agent Template: public repository",
          fr: "Production Agent Template : dépôt public",
        },
        url: "https://github.com/Musyg/production-agent-template",
      },
      {
        label: {
          en: "AI Adoption Playbook: public repository",
          fr: "AI Adoption Playbook : dépôt public",
        },
        url: "https://github.com/Musyg/ai-adoption-playbook",
      },
      {
        label: {
          en: "AI Adoption Playbook: interactive guide",
          fr: "AI Adoption Playbook : guide interactif",
        },
        url: "https://musyg.github.io/ai-adoption-playbook/",
        urlFr: "https://musyg.github.io/ai-adoption-playbook/fr/",
      },
    ],
  },
  security: {
    title: {
      en: "Cybersecurity and red teaming",
      fr: "Cybersécurité et red teaming",
    },
    lead: {
      en: "I research vulnerabilities and test how systems withstand adversarial scenarios: websites, applications and APIs, crypto protocols and smart contracts, and agentic AI systems.",
      fr: "Je recherche des vulnérabilités et j’évalue la résistance des systèmes à des scénarios adversariaux : sites Web, applications et API, protocoles crypto et smart contracts, systèmes d’IA agentiques.",
    },
    capabilities: {
      en: [
        "Vulnerability research and red teaming within authorized scopes",
        "Websites, applications, APIs, access control, business logic, and integrations",
        "Solidity and Vyper contracts with executable exploit proofs",
        "Circuits, verifiers, proof systems, and formal verification",
        "AI red teaming: indirect prompt injection, tool misuse, and adversarial evaluation",
        "Reports that separate public evidence from private program details",
      ],
      fr: [
        "Recherche de vulnérabilités et red teaming dans des périmètres autorisés",
        "Sites Web, applications, API, contrôle d’accès, logique métier et intégrations",
        "Contrats Solidity et Vyper avec preuves d’exploitation exécutables",
        "Circuits, vérificateurs, systèmes de preuve et vérification formelle",
        "Red teaming IA : injection indirecte de prompts, usage abusif d’outils et évaluation adversariale",
        "Rapports séparant les preuves publiques des détails privés des programmes",
      ],
    },
    projectIds: ["security-reviews"],
    evidence: {
      en: [
        "Public reproducible review repositories and CI",
        "Gray Swan Arena profile for indirect prompt injection research",
        "HackerOne association with the Treasury Board of Canada Secretariat",
        "Cantina associations with Reserve Protocol and Revert Finance",
        "Code4rena associations with Chainlink Payment Abstraction V2 and K2",
      ],
      fr: [
        "Dépôts publics de revues reproductibles et CI",
        "Profil Gray Swan Arena pour la recherche sur l’injection indirecte de prompts",
        "Association HackerOne avec le Secrétariat du Conseil du Trésor du Canada",
        "Associations Cantina avec Reserve Protocol et Revert Finance",
        "Associations Code4rena avec Chainlink Payment Abstraction V2 et K2",
      ],
    },
  },
};

export const ui = {
  en: {
    siteTitle: "Gilles Musy",
    roleLine: "Security Researcher · AI Engineer · Full-Stack Developer",
    skip: "Skip to content",
    menu: "Menu",
    closeMenu: "Close menu",
    navLabel: "Primary navigation",
    nav: {
      work: "Work",
      expertise: "Expertise",
      writing: "Writing",
      about: "About",
      contact: "Contact",
    },
    language: "Français",
    languageLabel: "View this page in French",
    viewCaseStudy: "View case study",
    viewEvidence: "Explore the resource",
    status: "Status",
    role: "Role",
    stack: "Stack",
    projectStart: "Project started",
    selected: "Selected",
    filters: "Filter work",
    noProjects: "No project matches this filter.",
    backToWork: "Back to all work",
    externalLinks: "Public links",
    nextProject: "Next case study",
    notFoundTitle: "Page not found",
    notFoundText: "This page could not be found.",
    homeAction: "Return home",
  },
  fr: {
    siteTitle: "Gilles Musy",
    roleLine: "Chercheur en sécurité · Ingénieur IA · Développeur full-stack",
    skip: "Aller au contenu",
    menu: "Menu",
    closeMenu: "Fermer le menu",
    navLabel: "Navigation principale",
    nav: {
      work: "Réalisations",
      expertise: "Expertise",
      writing: "Publications",
      about: "À propos",
      contact: "Contact",
    },
    language: "English",
    languageLabel: "View this page in English",
    viewCaseStudy: "Voir l’étude de cas",
    viewEvidence: "Consulter la ressource",
    status: "État",
    role: "Rôle",
    stack: "Technologies",
    projectStart: "Début du projet",
    selected: "Sélectionné",
    filters: "Filtrer les réalisations",
    noProjects: "Aucun projet ne correspond à ce filtre.",
    backToWork: "Retour aux réalisations",
    externalLinks: "Liens publics",
    nextProject: "Étude de cas suivante",
    notFoundTitle: "Page introuvable",
    notFoundText: "Cette page est introuvable.",
    homeAction: "Retour à l’accueil",
  },
} as const;

export function localized(value: Bilingual, locale: Locale): string {
  return value[locale];
}

export function projectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
