// Shared content for Ivo Gomes' personal site
const IVO_DATA = {
  name: "Ivo Gomes",
  role: "Director of Product Design",
  company: "Dashlane",
  location: "Lisbon, Portugal",

  work: [
    {
      id: "dashlane",
      company: "Dashlane",
      years: "2023 — Present",
      role: "Director of Product Design",
      summary: "Leading the entire Product Design team, covering both B2C and B2B across every domain of the product, with seven direct reports across Portugal and France. Part of the product-engineering-design triad setting vision, direction, and roadmap for Dashlane.",
      highlights: [
        "Driving end-to-end design strategy to protect millions of users from phishing, cyber threats, and data breaches — balancing complex security requirements with seamless, security-first experiences.",
        "Spearheading the AI transformation across Product & Design — redefining how we work, accelerating design workflows, and integrating AI into the core of the product development cycle. Led a shared skills repository, with a collaboration system, used across product, research, design, marketing, and CX.",
        "Brought B2C and B2B under one design team, aligning two audiences, two roadmaps, and four platforms around a single product experience — mostly through the Design System and the UX Architecture Working Group rather than by mandate.",
        "Scaled the Design System from 5 low-adoption components to a multi-platform library covering 95%+ of product needs — across Figma, Web, iOS, and Android.",
        "Shifted the team from silo'd designers into a shared practice: regular critiques, design studio hours, and cross-triad pair designing — plus horizontal initiatives across accessibility, localisation, and automation."
      ]
    },
    {
      id: "fido",
      company: "FIDO Alliance",
      years: "2025 — Present",
      role: "UX Working Group · Member",
      summary: "Representing Dashlane in the FIDO Alliance's UX Working Group and helping drive the global user experience strategy for passkeys and passwordless authentication.",
      highlights: [
        "The group brings together 128 people from 32 companies, including Apple, Google, Microsoft, Meta, PayPal and 1Password, to establish universal UX/UI standards that make secure, passwordless authentication frictionless and intuitive for consumers and enterprises alike.",
        "Every year the group runs rounds of usability research with Blink UX, which Dashlane helps underwrite, and turns the results into the <a href='https://www.passkeycentral.org/design-user-journeys' target='_blank' rel='noopener noreferrer'>FIDO Design Guidelines</a> on Passkey Central: principles, required and optional patterns, communications and messaging, accessibility, and Figma kits for teams rolling out passkeys.",
        "The aim is to reduce reliance on passwords and smooth the transition to passwordless authentication, building on the Alliance's 2023 <a href='https://fidoalliance.org/wp-content/uploads/2023/05/FIDO-Alliance-UX-Guidelines-for-Passkey-Creation-and-Sign-ins.pdf' target='_blank' rel='noopener noreferrer'>UX guidelines for passkey creation and sign-ins</a>."
      ]
    },
    {
      id: "talkdesk",
      company: "Talkdesk",
      years: "2017 — 2022",
      role: "Senior Product Designer → Lead → Associate Director → Director of Product Design",
      summary: "Led the CCaaS (Contact Center as a Service) design team with 11 direct reports. Helped grow the wider design org from 4 to nearly 70 designers across multiple locations around the world.",
      highlights: [
        "Lead designer on Talkdesk's agent experience — the web/desktop app used daily by contact-center agents for calls, voicemails, and activity — and later led the UX/UI architecture of Talkdesk Workspace across the Agent cluster.",
        "Partnered with Product and Engineering directors to align design with the wider CCaaS strategy, scaling team capabilities, design ops, and design standards.",
        "Built Cobalt, Talkdesk's design system, from scratch — wrote early HTML/CSS for components to get accessibility right from the start.",
        "Extensive field research: shadowing agents in contact centers to understand their real workflows and pain points."
      ]
    },
    {
      id: "brpx",
      company: "Bright Pixel / Graf.ly",
      years: "2016 — 2017",
      role: "UX Lead · Co-founder & CEO",
      summary: "Led a team of 5 on media projects with <a href='https://publico.pt' target='_blank' rel='noopener noreferrer'>Público</a> and the <a href='https://newsinitiative.withgoogle.com/' target='_blank' rel='noopener noreferrer'>Google Digital News Initiative</a>, spinning one project into Graf.ly — a content-creation tool built for journalists.",
      highlights: [
        "Advised early-stage start-ups at Bright Pixel, a Lisbon-based innovation studio, on UX and product direction.",
        "As Graf.ly's CEO, owned product, UX, design, frontend — and pitched to investors and clients.",
        "Won the <a href='https://startupportugal.com/programs/road-2-web-summit/'>Road2WebSummit</a> and participated as an incubated startup in the <a href='https://www.lisbon-challenge.com/'>Lisbon Challenge</a>. Exhibited at the <a href='https://websummit.com/'>Web Summit</a> as an Alpha start-up."
      ]
    },
    {
      id: "sapo",
      company: "SAPO / Portugal Telecom",
      years: "2009 — 2016",
      role: "UX Designer → Head of UX & QA",
      summary: "Led the UX and QA team at Portugal's most-visited website. Worked across web, mobile, and IPTV (MEO TV) on both B2C and B2B products for Portugal Telecom.",
      highlights: [
        "Owned UX and accessibility for SAPO.PT and all its subportals (sports, news, videos, blogs) from 2009 to 2015.",
        "Led the overhaul of MEO.PT, MEO Empresas, and the customer self-service portal — from specs and wireframes through user testing and card sorting.",
        "Wrote <a href='https://ux.sapo.pt' target='_blank' rel='noopener noreferrer'>ux.sapo.pt</a> — internal usability guidelines later adopted as a reference for the <a href='https://ama.gov.pt' target='_blank' rel='noopener noreferrer'>Portuguese government's public-sector</a> guidelines."
      ]
    },
    {
      id: "earlier",
      company: "Earlier",
      years: "2002 — 2009",
      role: "Log, Ergolab, IconMedialab, Volkswagen Autoeuropa",
      summary: "Usability consultant and interaction designer across agencies and clients — web, ergonomics, and HCI. Designed the <a href='https://antt.dglab.gov.pt/' target='_blank' rel='noopener noreferrer'>Portuguese National Archives</a> site (still live 20 years later!) and ran an ergonomic study of Volkswagen's paint line.",
      highlights: [
        "Check my <a href='https://www.linkedin.com/in/ivogomes/' target='_blank' rel='noopener noreferrer'>LinkedIn</a> for more details."
      ]
    }
  ],

  // Portfolio projects — with sub-pages
  // tileColor = warm OKLCH tones, all with consistent low chroma
  projects: [
    {
      id: "dashlane-ds",
      workId: "dashlane",
      company: "Dashlane",
      title: "Dashlane Design System",
      year: "2023 — Present",
      role: "Director of Product Design",
      tag: "Design System · Multi-platform",
      blurb: "From 5 components with low adoption, to a multi-platform system covering 95%+ of every page across Figma, Web, iOS and Android — and now being adapted for AI agents alongside humans.",
      tileColor: "#E8553D",  // terracotta
      tileInk: "#FFF8E8",
      initials: "DS",
      tileImg: "assets/projects/dashlane-ds.webp",  // 1600x1000
      tileImgThumb: "assets/projects/dashlane-ds-thumb.webp",  // 600x375
      sections: [
        { h: "Where it started", p: [
          "I'm a huge fan of Design Systems and love building them. Dashlane's is the second multi-platform system I've built, after Cobalt at Talkdesk. When I joined, it was in its early stages: 5 components, very low adoption from designers and engineers, and a slow development process that required each component to ship on all 4 platforms (Figma, Web, iOS, Android) before it could be released.",
          "That rule meant nothing reached designers until every platform had caught up, so the system couldn't keep pace with the product it was supposed to support."
        ] },
        { h: "Treating it as a product", p: [
          "Shortly after taking over, I set up a strategy to build the base components needed for 80+% of all pages in the product, and changed how we delivered them. The shift that made the difference was treating the Design System as a product with its own users, instead of building it in isolation.",
          "We started publishing components to designers in Figma as soon as they were ready, which boosted adoption and design consistency straight away. On the engineering side, the teams that use the system contribute the components they need, and the UX Architecture Working Group validates them so the whole stays coherent.",
          "After just 9 months, 100% of new designs in Figma used only DS components, with very few detachments. Since designers usually work a few sprints ahead of engineering, this created pull for the other platforms to catch up, or for teams to contribute components themselves. After 15 months we passed the original goal: 95%+ coverage for every page across all platforms.",
          "The system also did a lot of the work of bringing B2C and B2B under one design team. Aligning two audiences, two roadmaps and four platforms around a single product experience happened mostly through the Design System and the UX Architecture Working Group, rather than by mandate."
        ] },
        { h: "Built for agents too", p: [
          "The focus now is making the Design System work for AI agents as well as humans. As designers and engineers increasingly build with AI, the system has to be something an agent can read and apply correctly, not just something a person can browse.",
          "That means making components, tokens and usage guidelines explicit and machine-readable, and capturing UX architecture and patterns (bulk actions, filtering, navigation) as pre-built recipes that both people and agents can follow."
        ] }
      ],
      shots: [
        { label: "Component library", note: "Figma · core set", img: "assets/projects/dashlane-ds.webp", imgThumb: "assets/projects/dashlane-ds-thumb.webp" },
        { label: "Design tokens", note: "color · spacing · type", img: "assets/projects/dashlane-ds-colors.webp", imgThumb: "assets/projects/dashlane-ds-colors-thumb.webp" },
        { label: "Patterns", note: "recipes · interactions", img: "assets/projects/dashlane-ds-patterns.webp", imgThumb: "assets/projects/dashlane-ds-patterns-thumb.webp" }
      ]
    },
    {
      id: "dashlane-efficiency",
      workId: "dashlane",
      company: "Dashlane",
      title: "Design Craft & Efficiency",
      year: "2023 — Present",
      role: "Director of Product Design",
      tag: "Leadership · Efficiency",
      blurb: "How levelling up the team's Figma skills, shipping a Design System, and building a culture of shared knowledge cut the cost of building new features.",
      tileColor: "#F0A830",  // amber
      tileInk: "#2A1A08",
      initials: "Craft",
      tileImg: "assets/projects/dashlane-efficiency.svg",  // abstract, 1600x1000
      tileImgThumb: "assets/projects/dashlane-efficiency.svg",
      sections: [
        { h: "The problem", p: [
          "Designers were spending too much time reinventing UI and not enough time solving problems. Without shared components or a common craft baseline, every feature started from scratch. Inconsistency crept in, velocity suffered, and designers mostly worked in silos inside their own teams."
        ] },
        { h: "Three levers", p: [
          "I focused on three things: raising the technical floor, making consistent UI the path of least resistance, and creating spaces where the team could teach each other.",
          "The first was hands-on Figma coaching. I ran workshops to close skill gaps across the team, so everyone could work with the same tools at the same level.",
          "The second was the Design System. I led the rollout, from component architecture to documentation and adoption strategy, so that production-ready UI was the easiest thing to reach for.",
          "The third was rituals. Round Tables became a weekly space for sharing patterns, critiquing work and surfacing knowledge that would otherwise stay siloed. Alongside them we set up regular critiques, design studio hours and pair-design sessions across the triads, plus horizontal initiatives on accessibility, localisation and automation that every designer could contribute to."
        ] },
        { h: "What changed", p: [
          "Designers moved faster, output became more consistent, and new features needed far less rework. Just as importantly, the team went from individual designers in silos to one shared practice, where people know what the others are working on and help each other improve."
        ] }
      ]
    },
    {
      id: "dashlane-ai",
      workId: "dashlane",
      company: "Dashlane",
      title: "AI Transformation",
      year: "2023 — Present",
      role: "Director of Product Design",
      tag: "AI · Design process",
      blurb: "How Product & Design works now: AI across discovery and prototyping, designs built in code, and Figma kept for the craft.",
      tileColor: "#1F7A8C",  // teal
      tileInk: "#E6F7FA",
      initials: "AI",
      tileImg: "assets/projects/dashlane-ai.svg",  // abstract, 1600x1000
      tileImgThumb: "assets/projects/dashlane-ai.svg",
      sections: [
        { h: "Context", p: [
          "I'm leading the AI transformation across Dashlane's Product & Design organization. We're past the experimenting stage: this is how the team works every day. The goal was never to add AI for its own sake, but to change how we work where it makes a real difference.",
          "We didn't bet on a single tool or workflow up front. Designers tried several setups on real work, we compared what held up in practice, and what stuck became the way the team designs, tests and ships."
        ] },
        { h: "How we work now", p: [
          "It starts with discovery. AI helps us plan research and, above all, aggregate and digest the results, turning a pile of notes, transcripts and feedback into something we can act on in a fraction of the time it used to take.",
          "From there, designers work directly in code. AI clones the product repository into a local copy, with branches, that designers can change freely. Prototypes are built on the real product and the real Design System components, so what we test is close to what we ship. The Design System itself has been adapted to be used by AI agents alongside humans.",
          "We kept Figma, on purpose. It's where we fine-tune visual details, alignment and consistency. Comparing what the code produced with what we intended shows us how to improve our prompts and raises the quality of the final result. Just as importantly, it keeps designers hands-on with the craft at every stage of the design process, instead of only reviewing what AI generates.",
          "Because prototypes are this close to the product, they're much faster to put in front of users. We test with both real and synthetic users, but we still prefer the real ones. Throughout, judgment stays with people: designers review and refine what AI produces before it becomes code, and every change keeps a design owner."
        ] },
        { h: "What changed", p: [
          "We now build new features and improve the UX, including paying down UX debt, extremely fast. Improvements that had been sitting in the drawer since 2023 ship in a matter of weeks, especially the ones that only involve the front-end.",
          "The change goes beyond design. I also led the creation and distribution of AI skills across the whole product area: a shared repository of skills for product, research, design, marketing and CX, with a collaboration system so anyone can create new skills and share them with the rest of the team."
        ] }
      ]
    },
    {
      id: "talkdesk-agent",
      workId: "talkdesk",
      company: "Talkdesk",
      title: "Agent Experience",
      year: "2017 — 2022",
      role: "Senior Product Designer",
      tag: "Core product · Framework",
      blurb: "The web/desktop app contact-center agents use every day. Designed as a framework that extends with first-party or third-party add-ons.",
      tileColor: "#C8361A",  // rust
      tileInk: "#FFF4E2",
      initials: "AX",
      tileImg: "assets/projects/talkdesk-ax-call.jpg",  // 1600x1000
      tileImgThumb: "assets/projects/talkdesk-ax-call-thumb.jpg",  // 600x375
      sections: [
        { h: "The product", p: [
          "I was the lead product designer for the new agent experience at Talkdesk, starting with the voice channel. This is the web/desktop app contact-center agents use every day to make and receive calls, manage contacts, listen to voicemails and check their activity. The focus was always the productivity and well-being of the agents using it, often for an entire shift.",
          "It's a responsive web app that runs in a browser or as a desktop app. Agents usually juggle many tools at once, so they prefer running it in a tiny desktop window, which meant every pixel had to earn its place.",
          "I stayed close to this product as my role grew, from Senior Product Designer to leading the UX/UI architecture of Talkdesk Workspace across the whole Agent cluster."
        ] },
        { h: "Research", p: [
          "We did a lot of user research: agent shadowing and customer discovery, visiting contact centers around the world to observe how agents really work and to get their feedback. Design sprints helped turn what we learned into the shape of the product."
        ] },
        { h: "Designed as a framework", p: [
          "The experience was designed as a framework that could be extended by internal features or third-party add-ons. That way the agent experience could differ for inbound vs. outbound, or sales vs. tech support, and customers could build their own custom cards.",
          "That decision paid off when we added digital channels on top of voice: SMS, live chat, FB Messenger and WhatsApp all came in through the same framework architecture we'd built from day one.",
          "I also like to put my hands in the code sometimes. It helps me convey the experience I want, like the <a href='https://codepen.io/ivogomes/pen/vMLvVW' target='_blank' rel='noopener noreferrer'>ringing-avatar animation</a> I prototyped on CodePen."
        ] }
      ],
      shots: [
        { label: "Call in progress", note: "voice · conversations · customer details", img: "assets/projects/talkdesk-ax-call.jpg", imgThumb: "assets/projects/talkdesk-ax-call-thumb.jpg" },
        { label: "Digital channels", note: "SMS · chat · email · WhatsApp", img: "assets/projects/talkdesk-ax-channels.jpg", imgThumb: "assets/projects/talkdesk-ax-channels-thumb.jpg" },
        { label: "AI answers", note: "today · built on the same framework", img: "assets/projects/talkdesk-ax-ai-answer.jpg", imgThumb: "assets/projects/talkdesk-ax-ai-answer-thumb.jpg" },
        { label: "Copilot", note: "today · summary · knowledge base", img: "assets/projects/talkdesk-ax-copilot.jpg", imgThumb: "assets/projects/talkdesk-ax-copilot-thumb.jpg" }
      ]
    },
    {
      id: "talkdesk-ds",
      workId: "talkdesk",
      company: "Talkdesk",
      title: "Cobalt — Talkdesk Design System",
      year: "2017 — 2022",
      role: "Senior Product Designer",
      tag: "Design System · Framework",
      blurb: "Built Talkdesk's design system from the ground up. In the early days, also hand-wrote HTML/CSS for the components to nail accessibility.",
      tileColor: "#2E6F5E",  // walnut
      tileInk: "#E6F5EC",
      initials: "Co",
      tileImg: "assets/projects/talkdesk-ds-app.webp",  // 1600x1000
      tileImgThumb: "assets/projects/talkdesk-ds-app-thumb.webp",  // 600x375
      sections: [
        { h: "Starting from scratch", p: [
          "I helped build <a href='https://designsystem.talkdesk.com' target='_blank' rel='noopener noreferrer'>Talkdesk's Design System</a> from scratch. Talkdesk started as a hackathon project, and years of ad-hoc development had left the product fragmented: inconsistent components, mismatched styles and no shared language between design and engineering. The goal was to let designers spend their time on experiences instead of pushing pixels.",
          "In the early days I also worked on the front-end (HTML/CSS) of the components, to build accessibility in from the start and make sure the result matched what we had imagined in the design style guide. That ran in parallel with the Sketch (later Figma) component library."
        ] },
        { h: "Adoption", p: [
          "Cobalt became the foundation for the entire product's UI/UX revamp. New features were built on top of it from day one, and legacy screens were gradually migrated across. As Talkdesk grew to six business units, the Design System and styleguide became the single source of truth for all of them."
        ] },
        { h: "Handing it over", p: [
          "By the time I left the company, there was a dedicated team of developers and designers working on the design system, but about 80% of the Figma components were still using my original assets.",
          "It has kept growing since. The <a href='https://designsystem.talkdesk.com/51aaf6147' target='_blank' rel='noopener noreferrer'>Cobalt documentation</a> now covers more than 40 components, design tokens for colour, typography, spacing, shadows, borders and opacity, layout rules including right-to-left support, and patterns like bulk actions, filtering, forms, errors and empty states. It also has content guidelines on voice and tone, word choice and localization, and a section on accessibility.",
          "I wrote a <a href='https://medium.com/talkdesk-design/building-our-design-system-533b29102cd2' target='_blank' rel='noopener noreferrer'>blog post</a> about how we built it in 2020. It covers the decisions, the gotchas and the team shape."
        ] }
      ],
      shots: [
        { label: "Desktop app", note: "small-window UI", img: "assets/projects/talkdesk-ds-app.webp", imgThumb: "assets/projects/talkdesk-ds-app-thumb.webp" },
        { label: "Bulk actions", note: "selection · batch ops", img: "assets/projects/talkdesk-ds-bulkactions.webp", imgThumb: "assets/projects/talkdesk-ds-bulkactions-thumb.webp" },
        { label: "Filters", note: "query · refine", img: "assets/projects/talkdesk-ds-filters.webp", imgThumb: "assets/projects/talkdesk-ds-filters-thumb.webp" },
        { label: "Forms", note: "inputs · validation", img: "assets/projects/talkdesk-ds-forms.webp", imgThumb: "assets/projects/talkdesk-ds-forms-thumb.webp" }
      ]
    },
    {
      id: "talkdesk-hyergrowth",
      workId: "talkdesk",
      company: "Talkdesk",
      title: "From startup to decacorn",
      year: "2017 — 2022",
      role: "Director of Product Design",
      tag: "Leadership · Hypergrowth",
      blurb: "Talkdesk went from scrappy startup to $10B company in under five years. I helped build the design org that scaled alongside it — from 4 designers to almost 70, across multiple cities on three continents.",
      tileColor: "#2E6F5E",  // walnut
      tileInk: "#E6F5EC",
      initials: "Growth",
      tileImg: "assets/projects/talkdesk-hg.webp",  // 1600x1000
      tileImgThumb: "assets/projects/talkdesk-hg-thumb.webp",  // 600x375
      sections: [
        { h: "Context", p: [
          "In 2017, Talkdesk had a handful of designers and serious product ambitions. By 2022 it was a decacorn with six business units and nearly 70 designers spread across Lisbon 🇵🇹, San Francisco 🇺🇸, Yerevan 🇦🇲 and Wuhan 🇨🇳 (and a few remote in Brazil 🇧🇷). I was part of the leadership team that made that growth possible, and responsible for making sure design didn't fall apart in the process."
        ] },
        { h: "Growing with the company", p: [
          "I joined as a Senior Product Designer and grew with the company: Lead Product Designer in 2020, managing the CCaaS product design team; Associate Director in 2021; and Director of Product Design for the CCaaS business unit in 2022. That team designed the experience of contact-center agents, supervisors and administrators, and I partnered with Product and Engineering directors to align design with the CCaaS strategy.",
          "At its largest I managed 11 designers across Lisbon, San Francisco and Wuhan, fully remote. The timezone spread alone, up to 8 hours between offices, made everyday coordination genuinely hard. Getting alignment on direction, keeping a feedback loop alive, and making designers feel part of one team rather than three separate ones was a constant challenge."
        ] },
        { h: "Making 70 designers feel like one", p: [
          "The bigger organisational challenge was coherence at scale. With designers embedded in different scrum teams across six business units, it was easy for the product to fragment.",
          "We invested heavily in shared infrastructure: a Design System and Talkdesk styleguide that became the single source of truth across all units, cross-team design critiques, weekly knowledge-sharing sessions, and pair-design rituals that kept patterns and decisions from staying siloed. Behind that was a lot of work on design ops and design standards, so the team's capabilities could scale with the hiring. The goal was for any designer, anywhere, to be able to pick up another team's work and feel at home."
        ] }
      ]
    },
    {
      id: "grafly",
      workId: "brpx",
      company: "Bright Pixel",
      title: "Graf.ly",
      year: "2016 — 2017",
      role: "Co-founder & CEO",
      tag: "Startup · Newsroom tools",
      blurb: "The best content creation experience for journalists and editors — a simple workflow and immersive writing over a Content API that could publish anywhere.",
      tileColor: "#E28A2B",  // camel
      tileInk: "#2A1A08",
      initials: "Gr",
      tileImg: "assets/projects/grafly-hero.jpg",  // 1600x1000
      tileImgThumb: "assets/projects/grafly-hero-thumb.jpg",  // 600x375
      sections: [
        { h: "Why", p: [
          "Newsroom tools are hard to use and inefficient. Journalists have to wrestle complicated content-management systems when they should be focused on creating great content.",
          "At Bright Pixel, a Lisbon-based innovation studio, I led a team of 5 on media projects with Público and the Google Digital News Initiative, building content creation tools alongside journalists and editors. Graf.ly was the project we spun out of that work."
        ] },
        { h: "What we built", p: [
          "Graf.ly was made in collaboration with journalists, and the pitch was simple: power to the newsroom. It gave them a simple workflow and an immersive writing experience. Under the hood it was a Content API that could publish anywhere: web, mobile and print.",
          "Writing happened in a distraction-free editor that also worked offline, so a poor connection never cost anyone their work; it synced the next time they were online. Journalists and editors could write a story together, with real-time discussion inside the article through an internal messaging system, and every version was kept, so anyone could see who changed what and go back to a previous version with a click.",
          "Newsrooms could shape the tool to their content with custom post types: drag and drop the elements each type needs, from headline, lead text and byline to polls, ratings, event dates or social embeds. Content from news agencies could be ingested and published directly.",
          "And instead of relying only on visits and pageviews, Graf.ly showed how each piece was actually read. Reading heatmaps showed whether people really read an article, a timeline of events gave a 360° view of each story, and A/B testing told editors which headline worked best.",
          "I was responsible for the entire product: specs, features, UX, design and most of the HTML/CSS. And I also played the CEO role, leading the team and pitching to investors and clients."
        ] },
        { h: "How it ended", p: [
          "We won Road2WebSummit, were incubated at the Lisbon Challenge, and exhibited at Web Summit as an Alpha start-up. In the end we didn't move forward because of a conflict of interests between our first customer (Público) and our main investor (Sonae)."
        ] }
      ],
      shots: [
        { label: "Writing", note: "distraction-free editor · works offline", img: "assets/projects/grafly-ex-writing.jpg", imgThumb: "assets/projects/grafly-ex-writing-thumb.jpg" },
        { label: "Collaboration", note: "comments · internal messaging", img: "assets/projects/grafly-ex-collab.jpg", imgThumb: "assets/projects/grafly-ex-collab-thumb.jpg" },
        { label: "KPIs", note: "reading heatmaps", img: "assets/projects/grafly-ex-kpis.jpg", imgThumb: "assets/projects/grafly-ex-kpis-thumb.jpg" },
        { label: "Post types", note: "drag-and-drop elements", img: "assets/projects/grafly-ex-post-types.jpg", imgThumb: "assets/projects/grafly-ex-post-types-thumb.jpg" }
      ]
    },
    {
      id: "sapo-homepage",
      workId: "sapo",
      company: "SAPO",
      title: "SAPO.PT Homepage",
      year: "2009 — 2015",
      role: "Head of UX & QA",
      tag: "Portal · Web & mobile",
      blurb: "At the time, the most visited webpage in Portugal. I owned usability, accessibility, and overall UX for six years.",
      tileColor: "#6A4AA8",  // tan
      tileInk: "#F6ECFF",
      initials: "PT",
      tileImg: "assets/projects/sapo-homepage-2015.jpg",  // 1600x1000
      tileImgThumb: "assets/projects/sapo-homepage-2015-thumb.jpg",  // 600x375
      sections: [
        { h: "Scope", p: [
          "<a href='https://www.sapo.pt'>SAPO.PT</a> was what we used to call the Portuguese Yahoo! At the time, it was the most visited webpage in Portugal. I was responsible for the usability, accessibility and overall user experience of the homepage from 2009 to 2015, first as a UX Designer and then as Head of UX & QA, leading the team I built there.",
          "The work covered the whole toolkit: specifications, sketches, wireframes, user testing, eye-tracking, card sorting, interviews, questionnaires, heuristic reviews and accessibility validation, plus some HTML/CSS."
        ] },
        { h: "Beyond the homepage", p: [
          "I worked across most SAPO sub-products: SAPO Desporto (sports), SAPO Jornais (a news aggregator that is still one of the most visited sites in Portugal), SAPO Biz (an e-commerce backoffice), and SAPO Mag / SAPO Lifestyle (magazine-style content aimed at younger audiences).",
          "As part of Portugal Telecom, we also worked on MEO products: MEO Interativo (the IPTV apps marketplace, and one of the first TV UI projects I worked on, before SmartTVs were a thing), MEO Kanal (a platform for MEO clients to create and broadcast their own TV channel), and MEO Music (a Spotify alternative for Portugal before Spotify launched here)."
        ] }
      ],
      shots: [
        { label: "Homepage", note: "SAPO.PT · 2015", img: "assets/projects/sapo-homepage-2015.jpg", imgThumb: "assets/projects/sapo-homepage-2015-thumb.jpg" },
        { label: "Homepage today", note: "SAPO.PT · same structure, new look", img: "assets/projects/sapo-live-home.jpg", imgThumb: "assets/projects/sapo-live-home-thumb.jpg" }
      ]
    },
    {
      id: "meo-pt",
      workId: "sapo",
      company: "Portugal Telecom",
      title: "MEO.PT & MEO Empresas",
      year: "2012 — 2015",
      role: "Head of UX",
      tag: "Telco · Web",
      blurb: "Overall UX for MEO's website — the main 3P (TV / Internet / Voice / Mobile) player in Portugal — then reused for the enterprise site.",
      tileColor: "#1E4E8C",  // olive-brown
      tileInk: "#E6F0FF",
      initials: "MO",
      tileImg: "assets/projects/meo-live-home.jpg",  // 1600x1000
      tileImgThumb: "assets/projects/meo-live-home-thumb.jpg",  // 600x375
      sections: [
        { h: "The project", p: [
          "From 2012 to 2015 I was responsible for the overall user experience of <a href='https://www.meo.pt'>MEO's website</a>. MEO was the main 3P (TV, Internet, Voice/Mobile) player in Portugal, so the site had to explain and sell a wide range of products and plans to a very broad audience.",
          "When it was time to revamp the enterprise website, <a href='https://www.meo.pt/empresas'>MEO Empresas</a>, we reused the same specifications and wireframes we had designed for MEO, with adaptations for business customers."
        ] },
        { h: "What I did", p: [
          "Specifications for both websites, sketches, wireframes, user testing and card sorting. It was also part of a bigger effort to bring UX practice into the wider Portugal Telecom group, from B2C to enterprise."
        ] }
      ],
      shots: [
        { label: "MEO.PT", note: "today · packages · mobile · TV", img: "assets/projects/meo-live-home.jpg", imgThumb: "assets/projects/meo-live-home-thumb.jpg" },
        { label: "MEO Empresas", note: "today · same structure, for business", img: "assets/projects/meo-empresas-live-home.jpg", imgThumb: "assets/projects/meo-empresas-live-home-thumb.jpg" }
      ]
    },
    {
      id: "meo-selfservice",
      workId: "sapo",
      company: "Portugal Telecom",
      title: "MEO Customer Self-Service",
      year: "2013 — 2015",
      role: "Head of UX",
      tag: "Telco · Self-Service UX",
      blurb: "Overhauled the client self-service website so customers could do simple tasks or changes without calling support.",
      tileColor: "#D9504A",  // toffee
      tileInk: "#FFF4E8",
      initials: "SS",
      tileImg: "",
      tileImgThumb: "",
      sections: [
        { h: "Goal", p: [
          "Give MEO customers an easy way to do simple tasks or change their products and subscriptions without having to call support."
        ] },
        { h: "Process", p: [
          "One of the biggest challenges was dealing with old and legacy services, and merging them into a single, consistent website where users could do the most common tasks.",
          "We used personas and ran multiple usability tests with users throughout the process before the final version. My part was the specifications, sketches, wireframes, user testing and card sorting."
        ] }
      ]
    },
    {
      id: "sapo-ux",
      workId: "sapo",
      company: "SAPO",
      title: "SAPO UX — Guidelines",
      year: "2009 — ongoing",
      role: "Writer & maintainer",
      tag: "Guidelines · Content",
      blurb: "Internal usability guidelines I wrote in 2009 — later adopted as a source for the Portuguese Government's public-sector usability guidelines.",
      tileColor: "#D4B026",  // mustard-brown
      tileInk: "#2A200A",
      initials: "UX",
      tileImg: "assets/projects/sapo-ux-live-home.jpg",  // 1600x1000
      tileImgThumb: "assets/projects/sapo-ux-live-home-thumb.jpg",  // 600x375
      sections: [
        { h: "Why", p: [
          "The <a href='https://ux.sapo.pt'>SAPO UX website</a> was created to help designers and developers build more usable and accessible websites and applications. I wrote the first draft in 2009, and the guidelines were used internally at SAPO from then on.",
          "We decided to share them publicly to try to make the (Portuguese) web a better one: free advice on usability, accessibility and SEO. I did the content, specifications, wireframes, UI design, HTML/CSS and WordPress integration."
        ] },
        { h: "Impact", p: [
          "I later found out they are being used as a source for the <a href='https://ama.gov.pt'>Portuguese Government Administrative Modernization Agency's</a> usability guidelines for all public-administration websites. So, the plan is still working."
        ] }
      ],
      shots: [
        { label: "Guidelines", note: "ux.sapo.pt · usability · a11y · SEO", img: "assets/projects/sapo-ux-live-home.jpg", imgThumb: "assets/projects/sapo-ux-live-home-thumb.jpg" },
        { label: "Usability", note: "websites · mobile apps · TV apps", img: "assets/projects/sapo-ux-live-usability.jpg", imgThumb: "assets/projects/sapo-ux-live-usability-thumb.jpg" },
        { label: "Rules", note: "usability for websites · introduction", img: "assets/projects/sapo-ux-live-rules.jpg", imgThumb: "assets/projects/sapo-ux-live-rules-thumb.jpg" },
        { label: "Checklist", note: "28 checkpoints · scored as you go", img: "assets/projects/sapo-ux-live-checklist.jpg", imgThumb: "assets/projects/sapo-ux-live-checklist-thumb.jpg" },
        { label: "UX SAPO blog", note: "MEO Kanal design process · 2012", img: "assets/projects/sapo-ux-2014.jpg", imgThumb: "assets/projects/sapo-ux-2014-thumb.jpg" }
      ]
    },
    {
      id: "mytvshows",
      workId: "earlier",
      company: "Personal",
      title: "MyTVShows",
      year: "2007 — 2016",
      role: "Founder / Everything",
      tag: "Pet project · Full-stack",
      blurb: "A place to track the TV shows you were watching, years before Trakt.tv. Built the whole thing solo: UI, UX, PHP, HTML/CSS, JS.",
      tileColor: "#385AA8",  // mocha
      tileInk: "#E6ECFF",
      initials: "TV",
      tileImg: "assets/projects/mytvshows-shows.jpg",  // 1600x1000
      tileImgThumb: "assets/projects/mytvshows-shows-thumb.jpg",  // 600x375
      sections: [
        { h: "What", p: [
          "In 2007 I was following House, Lost, Heroes, Prison Break, Grey's Anatomy and a few more at the same time, and keeping track of which episodes I'd watched was a pain. The only alternative I found was a spreadsheet, so I built my own tool. I knew HTML and CSS, but very little back-end beyond WordPress templates, so it was also my way to learn PHP and MySQL, with Google as my tutor.",
          "The first version, simply called TV Shows, had to be installed locally and looked a lot like iTunes. Friends wanted it too, but less technical people couldn't install it, so in January 2008 I relaunched it as MyTVShows, a web app anyone could sign up for. It imported show data automatically, and 37 people signed up in the first few days, before I had even announced it.",
          "I developed the whole thing by myself: UI, UX, PHP, HTML/CSS and JavaScript. New features shipped almost every week, many of them requested by users: adding whole seasons at once, checking for new episodes, archiving old shows, and an iPhone/iPod Touch version in 2008. Volunteers translated it into Portuguese, Spanish, French, Czech, Slovenian and Bulgarian. Today most media centers tell you which episodes you've watched, but back then there was no alternative."
        ] },
        { h: "Growing pains", p: [
          "Success was also the problem. The database I had taught myself to build didn't cope well with the load. In August 2010, while I was on holiday, a well-known Spanish blog wrote about MyTVShows, signups exploded, and the site became slow and crashed often. Even a maxed-out server only held for a few days.",
          "I tried to rebuild it three times. The first two were with friends, on evenings and weekends: I did the UX and front-end, they did the back-end. Both attempts stalled when life got in the way, which taught me that a side project with an unpaid team rarely gets finished.",
          "For the third attempt I ran a crowdfunding campaign on IndieGoGo, raised €1,813, and hired a development firm with detailed specs and ready-made HTML pages. The simple pages came back fine, but the complex ones didn't match the specs, the show import created duplicates of every show, and the money ran out before it was done. We launched a beta, and then the firm stopped answering."
        ] },
        { h: "The end", p: [
          "After three failed rewrites, and with good alternatives like Trakt.tv around, reviving it wasn't worth the effort anymore. I helped users export their data and shut MyTVShows down after almost 9 years online. I still think it was the best tracker out there.",
          "I wrote a <a href='https://ivogomes.medium.com/mytvshows-is-dead-long-live-mytvshows-18907bbc4a47' target='_blank' rel='noopener noreferrer'>blog post</a> about the whole story."
        ] }
      ],
      shots: [
        { label: "Unseen episodes", note: "MyTVShows 2 · what to watch next", img: "assets/projects/mytvshows-unseen.jpg", imgThumb: "assets/projects/mytvshows-unseen-thumb.jpg" },
        { label: "All shows", note: "browse · follow", img: "assets/projects/mytvshows-shows.jpg", imgThumb: "assets/projects/mytvshows-shows-thumb.jpg" },
        { label: "Show page", note: "seasons · rating · info", img: "assets/projects/mytvshows-show.jpg", imgThumb: "assets/projects/mytvshows-show-thumb.jpg" },
        { label: "Episodes", note: "watch state · details", img: "assets/projects/mytvshows-episodes.jpg", imgThumb: "assets/projects/mytvshows-episodes-thumb.jpg" }
      ]
    }
  ]
};

export default IVO_DATA;
