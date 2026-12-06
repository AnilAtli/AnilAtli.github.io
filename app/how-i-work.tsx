import type { ReactNode } from "react";

type Gallery = {
  id: string;
  title: string;
  asset: string;
  layout?: "portraits" | "wide" | "logos";
  description?: ReactNode[];
  bubbles?: boolean;
  images: [alt: string, width: number, height: number, extension?: "svg" | "png"][];
};

const galleries: Gallery[] = [
  {
    id: "game-design-documentation",
    title: "Game Design Documentation",
    asset: "documentation",
    bubbles: true,
    description: [
      <>I create <strong>living design documents</strong> that guide <strong>development</strong> across the <strong>product life cycle</strong>. They bring rules, level structures, gameplay sequences, tutorial flows, mockups, and visual references together in one place.</>,
      <><strong>Clear, updated</strong> documentation keeps design, development, and art <strong>aligned</strong>.</>,
    ],
    images: [
      ["Annotated inventory and gameplay screens", 896, 501],
      ["Annotated game screens and progression flows", 804, 548],
      ["Support types and their in-game effects", 605, 384],
      ["Gameplay mockup and supporting charts", 542, 618],
    ],
  },
  {
    id: "documentation-product-tools",
    title: "Documentation & Product Tools",
    asset: "tools",
    bubbles: true,
    description: [
      <>I use <strong>Figma</strong> for UI flows, <strong>Canva</strong> for visual briefs, and <strong>Miro</strong> for detailed design documents. <strong>Office tools</strong> support calendars, balancing, and economy work, while <strong>Notion</strong> and <strong>Jira</strong> keep planning and tasks visible.</>,
      <>I have worked with both <strong>Kanban</strong> and <strong>Scrum</strong> workflows to set priorities and coordinate production.</>,
    ],
    images: [
      ["Flying boss gameplay sequence with notes", 948, 402],
      ["Character expressions and poses", 819, 357],
      ["Skill tree specification and interface", 733, 416],
    ],
  },
  {
    id: "game-economy-systems",
    title: "Game Economy & Systems Design",
    asset: "economy",
    bubbles: true,
    description: [
      <>I <strong>design economies</strong> for hybrid and midcore games, from currencies and reward pacing to meta progression and monetization. I developed this practice with <strong>Voodoo’s economy team</strong> on midcore games.</>,
    ],
    images: [
      ["Unit upgrade calculator, rarity growth, and level curves", 1529, 775, "png"],
      ["Chest rarity odds and reward quantities", 1386, 804, "png"],
      ["Economy simulation tracking gold, packs, and upgrades across 80 plays", 1862, 781, "png"],
      ["Production and resource economy spreadsheet", 839, 344],
    ],
  },
  {
    id: "machinations-modelling",
    title: "Machinations Modelling",
    asset: "machinations",
    bubbles: true,
    description: [
      <>I build <strong>Machinations</strong> models to explore how <strong>economy</strong>, <strong>balancing</strong>, and <strong>progression systems</strong> behave across player sessions.</>,
      <><strong>Monte Carlo</strong> runs help me test probabilistic systems such as <strong>gacha rewards</strong>, spot imbalances early, and assess <strong>long term outcomes</strong> before implementation.</>,
    ],
    images: [
      ["Machinations diagram of a booster purchase flow", 703, 477, "png"],
      ["Machinations diagram of item pool probabilities and branches", 997, 737, "png"],
      ["Machinations diagram of graphite flows and state changes", 837, 707, "png"],
    ],
  },
  {
    id: "ai-fluency",
    title: "AI Fluency",
    asset: "ai",
    layout: "portraits",
    bubbles: true,
    description: [
      <>I use language models and generative tools to <strong>prototype game mechanics</strong> and communicate exactly how they should be implemented. My freelance work in model training, evaluation, and quality assurance (QA) sharpened that approach.</>,
      <>For game teams, I build <strong>early prototypes</strong> and write clear specifications so developers can implement systems <strong>faster</strong>.</>,
    ],
    images: [
      ["Prototype with a hexagonal board", 239, 579],
      ["Potato Seller prototype", 357, 616],
      ["Prototype with a color-matching grid", 340, 604],
    ],
  },
  {
    id: "ideation-market-research",
    title: "Ideation & Market Research",
    asset: "research",
    bubbles: true,
    description: [
      <><strong>Brainstorming</strong> with the team turns rough concepts into <strong>prototypes</strong> worth testing.</>,
      <><strong>Puzzle and midcore games</strong> have shaped how I study new launches and player expectations. I look for strong combinations of <strong>proven mechanics</strong> and <strong>original interaction ideas</strong>.</>,
    ],
    images: [
      ["Forge Master concept brief", 517, 287],
      ["Concept VII screens and gameplay notes", 626, 285],
      ["Concept IV screens and loop sketches", 770, 300],
    ],
  },
  {
    id: "balancing-pacing-sequencing",
    title: "Balancing, Pacing & Sequencing",
    asset: "balancing",
    bubbles: true,
    description: [
      <>I build <strong>parameter tables, difficulty curves, currency flows, and session models</strong> to shape <strong>progression</strong>.</>,
      <><strong>Retention, playtime, attempts, conversion</strong>, and <strong>churn</strong> tell me where the <strong>pacing</strong> needs another pass.</>,
    ],
    images: [
      ["Summon system and difficulty tuning board", 600, 510],
      ["Pacing curves and inventory layouts", 562, 346],
      ["Progression timeline", 451, 284],
    ],
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    asset: "analysis",
    layout: "wide",
    bubbles: true,
    description: [
      <>I use <strong>data dashboards</strong> and <strong>analytics</strong> to connect design choices with <strong>player behavior</strong>. I track <strong>engagement, progression, monetization, and acquisition</strong>, then use those signals to guide <strong>balancing, tests, and live updates</strong>.</>,
      <>Granular events such as <strong>currency flows</strong> and <strong>feature interactions</strong> help reveal friction that top level KPIs miss.</>,
    ],
    images: [["Analytics dashboard with time-series charts", 800, 339]],
  },
  {
    id: "ui-ux-design-mockups",
    title: "UI/UX Design & Mockups",
    asset: "mockups",
    bubbles: true,
    description: [
      <>I stay close to implementation, reviewing screen states, interaction details, hierarchy, and usability until the <strong>experience feels coherent</strong>.</>,
      <>I create detailed UI mockups and complete flows in <strong>Figma</strong>, <strong>Miro</strong>, and <strong>Canva</strong> so art and development have a <strong>clear target</strong>.</>,
    ],
    images: [
      ["Piggy bank screens and specifications", 542, 413],
      ["Progress pass screens and specifications", 528, 424],
      ["Game interface iterations", 634, 255],
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    asset: "marketing",
    bubbles: true,
    description: [
      <>I work with creative teams on <strong>ad concepts</strong>, <strong>store visuals</strong>, and <strong>custom gameplay scenarios</strong> that show a game’s strongest moments. I have also managed <strong>store pages</strong>, from naming and copy to assets and <strong>attribution setup</strong>.</>,
      <>For <strong>playable ads</strong> and <strong>acquisition</strong>, I study competing creatives and use <strong>Adjust</strong> data to evaluate <strong>channel performance</strong>.</>,
    ],
    images: [
      ["Ad storyboard and four examples of gameplay creatives", 834, 658],
      ["Two playable ad mockups with drag and tap controls", 462, 477],
    ],
  },
  {
    id: "publisher-collaboration",
    title: "Publisher Collaboration",
    asset: "publishers",
    layout: "logos",
    bubbles: true,
    description: [
      <>I have worked with <strong>Rollic</strong> and <strong>Voodoo</strong> across prototyping, market testing, soft launch, live operations, and global launch.</>,
      <>Publisher collaboration has made me comfortable working with <strong>product, marketing, user acquisition, analytics</strong>, and <strong>economy teams</strong> across different strategies and goals.</>,
    ],
    images: [
      ["Voodoo", 320, 180, "svg"],
      ["Rollic", 320, 180, "svg"],
    ],
  },
];

export function HowIWork() {
  return (
    <section className="how-i-work" id="how-i-work" aria-labelledby="how-i-work-title">
      <h2 id="how-i-work-title">How I Work<span>.</span></h2>
      <div className="work-gallery-grid">
        {galleries.map(({ id, title, asset, layout, description, bubbles, images }) => (
          <section className="work-gallery" id={`work-${id}`} key={id} aria-labelledby={`work-title-${id}`}>
            <h3 id={`work-title-${id}`}>{title}</h3>
            <div className="work-gallery-content" data-bubbles={bubbles ? "" : undefined}>
              {description && (
                <div className="work-gallery-description">
                  {description.map((paragraph, index) => (
                    <p key={index}>
                      {bubbles && <span className="work-bubble-shape" aria-hidden="true" />}
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
              <div className="work-gallery-images" data-layout={layout ?? "collage"}>
                {images.map(([alt, width, height, extension = "webp"], index) => {
                  const src = `/how-i-work/${asset}-${index + 1}.${extension}`;
                  const image = <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
                  return layout === "logos" ? (
                    <div key={src}>{image}</div>
                  ) : (
                    <a href={src} target="_blank" rel="noopener noreferrer" key={src}>{image}</a>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
