type Gallery = {
  id: string;
  title: string;
  asset: string;
  layout?: "portraits" | "wide" | "logos";
  description?: string[];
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
      "I create living design documents that guide development across the product life cycle. They bring rules, level structures, gameplay sequences, tutorial flows, mockups, and visual references together in one place.",
      "Clear, updated documentation keeps design, development, and art aligned.",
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
      "I use Figma for UI flows, Canva for visual briefs, and Miro for detailed design documents. Office tools support calendars, balancing, and economy work, while Notion and Jira keep planning and tasks visible.",
      "I have worked with both Kanban and Scrum workflows to set priorities and coordinate production.",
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
      "I design economies for hybrid and midcore games, from currencies and reward pacing to meta progression and monetization. I developed this practice with Voodoo’s economy team on midcore games.",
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
      "I build Machinations models to explore how economy, balancing, and progression systems behave across player sessions.",
      "Monte Carlo runs help me test probabilistic systems such as gacha rewards, spot imbalances early, and assess long term outcomes before implementation.",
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
      "I use language models and generative tools to prototype game mechanics and communicate exactly how they should be implemented. My freelance work in model training, evaluation, and quality assurance (QA) sharpened that approach.",
      "For game teams, I build early prototypes and write clear specifications so developers can implement systems faster.",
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
      "Brainstorming with the team turns rough concepts into prototypes worth testing.",
      "Puzzle and midcore games have shaped how I study new launches and player expectations. I look for strong combinations of proven mechanics and original interaction ideas.",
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
      "I build parameter tables, difficulty curves, currency flows, and session models to shape progression.",
      "Retention, playtime, attempts, conversion, and churn tell me where the pacing needs another pass.",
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
      "I use data dashboards and analytics to connect design choices with player behavior. I track engagement, progression, monetization, and acquisition, then use those signals to guide balancing, tests, and live updates.",
      "Granular events such as currency flows and feature interactions help reveal friction that top level KPIs miss.",
    ],
    images: [["Analytics dashboard with time-series charts", 800, 339]],
  },
  {
    id: "ui-ux-design-mockups",
    title: "UI/UX Design & Mockups",
    asset: "mockups",
    bubbles: true,
    description: [
      "I stay close to implementation, reviewing screen states, interaction details, hierarchy, and usability until the experience feels coherent.",
      "I create detailed UI mockups and complete flows in Figma, Miro, and Canva so art and development have a clear target.",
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
      "I work with creative teams on ad concepts, store visuals, and custom gameplay scenarios that show a game’s strongest moments. I have also managed store pages, from naming and copy to assets and attribution setup.",
      "For playable ads and acquisition, I study competing creatives and use Adjust data to evaluate channel performance.",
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
      "I have worked with Rollic and Voodoo across prototyping, market testing, soft launch, live operations, and global launch.",
      "Publisher collaboration has made me comfortable working with product, marketing, user acquisition, analytics, and economy teams across different strategies and goals.",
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
      {galleries.map(({ id, title, asset, layout, description, bubbles, images }) => (
        <section className="work-gallery" id={`work-${id}`} key={id} aria-labelledby={`work-title-${id}`}>
          <h3 id={`work-title-${id}`}>{title}</h3>
          <div className="work-gallery-content" data-bubbles={bubbles ? "" : undefined}>
            {description && (
              <div className="work-gallery-description">
                {description.map((paragraph) => (
                  <p key={paragraph}>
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
                  <a href={src} key={src}>{image}</a>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </section>
  );
}
