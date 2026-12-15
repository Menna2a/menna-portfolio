// All of the portfolio's words live here, so updating the site means editing one file.

const DR = "https://dribbble.com/shots/";

export const profile = {
  name: "Menna Mohamed",
  role: "UI/UX designer & frontend developer",
  location: "based in Cairo and Sharjah",
  cv: "/Menna-Mohamed-CV.pdf",
};

export const stats = [
  ["270+", "Students taught"],
  ["25+", "Screens shipped in Dubai"],
  ["5", "Responsive apps designed"],
  ["2", "Reading directions"],
];

export const contacts = [
  ["Email", "mailto:Mennarehan3@outlook.com", "Mennarehan3@outlook.com"],
  ["Phone · UAE", "tel:+971566977300", "+971 56 697 7300"],
  ["Phone · Egypt", "tel:+201277347134", "+20 127 734 7134"],
  ["LinkedIn", "https://www.linkedin.com/in/menna-mohamed-4814ba211/", "menna-mohamed"],
  ["GitHub", "https://github.com/Menna2a", "Menna2a"],
  ["Dribbble", "https://dribbble.com/menna2a/shots", "menna2a"],
  ["CV", "/Menna-Mohamed-CV.pdf", "Download PDF"],
];

export const steps = [
  ["Discover", "Interviews, personas and journey maps to find the real problem."],
  ["Design", "Wireframes, then high-fidelity Figma prototypes on a design system."],
  ["Build", "Responsive, accessible front-end code in React and Next.js."],
  ["Test", "Usability and comparative tests, then iterate until it works."],
];

export const projects = [
  {
    tag: "UX · Industry · Dubai", year: "2024–25", title: "Remote Battery Monitoring",
    short: "Led UX for 5 responsive apps that let construction teams monitor and control large battery systems from their phones and tablets.",
    problem: "Construction teams depend on large on-site batteries for power. Workers needed to check battery status, power flow and alerts remotely, quickly, on a phone or tablet out in the field.",
    role: "UI/UX Designer on a 3-month contract at Enercap Power Industries, working with developers and product stakeholders.",
    process: ["User research and interviews tailored to field conditions", "High-fidelity prototypes on a reusable Figma component system", "Comparative testing and repeated rounds of user feedback", "Mobile-first, WCAG-accessible design that works across phones and tablets"],
    result: "25+ screens across 5 responsive apps for phones and tablets, delivered developer-ready. Screens are confidential, so this describes the work without client data.",
    links: [],
  },
  {
    tag: "UI · Dashboard · Redesign", year: "Figma", title: "VoltEdge", img: "voltedge", more: ["voltedge-2"],
    short: "A solar and battery dashboard, redesigned so the important numbers are clear in seconds.",
    problem: "My first version looked rich but was hard to read: mixed or wrong units, no clear focus, and charts without axes. People need to see where their power is going right now and whether the battery is healthy.",
    role: "UI/UX Designer: concept project, then my own redesign in Figma.",
    process: ["Fixed units everywhere: kW for power, kWh for energy, V, A and °C for battery health", "Made the live energy flow the main card, with the battery charge right next to it", "One colour per source (solar, grid, battery, home), matched across flow, cards and chart", "A 24-hour chart with axes, a 'now' marker and lines you can switch on and off", "Grouped battery stats into one health card with a clear status and alerts"],
    result: "A calmer dashboard that answers 'what is happening now?' at a glance. The before and after is below.",
    links: [["Redesign on Dribbble", DR + "27974254-VoltEdge-Solar-Battery-Dashboard-Redesign"], ["Original on Dribbble", DR + "27510564-VoltEdge-Solar-Battery-Monitoring-Dashboard"]],
  },
  {
    tag: "UI · Fintech · Front-end", year: "Figma + Code", title: "PAUSE", img: "pause", more: ["pause-2", "pause-3"],
    short: "An investment dashboard, redesigned and built as a live, interactive web page.",
    problem: "My first version had the right sections but the numbers didn't add up: the allocation totalled $50K against a $124K portfolio, the chart axis stopped at $3K, and gains and losses contradicted each other. In fintech, numbers people can't trust break the whole product.",
    role: "UI/UX Designer and front-end developer: my own concept, redesigned and coded in HTML, CSS and JavaScript.",
    process: ["Made every number consistent: value, deposits, return, realized + unrealized gains and allocation all add up", "A performance chart with 1W–All ranges, hover details, and a dashed line for money deposited", "One segmented control and calm colours instead of outlined buttons and coloured borders", "Interactive allocation donut, filterable activity with dates, and a live-updating watchlist", "A working demo deposit flow that updates every number on the page"],
    result: "A trustworthy, animated dashboard that works on desktop and mobile. The before and after is below.",
    links: [["Live demo", "/pause/index.html"], ["Dribbble", DR + "27974281-PAUSE-Investment-Dashboard-Redesign"]],
  },
  {
    tag: "UI · Web · Real estate", year: "Figma + Code", title: "EliteEstate", img: "eliteestate", more: ["eliteestate-2", "eliteestate-3", "eliteestate-4", "eliteestate-5"],
    short: "An elegant real-estate platform for property buyers and investors, designed and built as a live website.",
    problem: "Buyers and investors need to explore high-end listings and trust the platform before they get in touch.",
    role: "UI/UX Designer and front-end developer: designed in Figma and built as a live website.",
    process: ["Clean, modern visual style", "Intuitive navigation for exploring listings", "Testimonials section that builds trust", "Clear calls to action for lead generation"],
    result: "A live, sophisticated real-estate site, from listings to enquiry.",
    links: [["Live site", "https://elite-estates-xi.vercel.app/"]],
  },
  {
    tag: "UI · Mobile & Web", year: "2024", title: "Glam Grove", img: "glamgrove", more: ["glamgrove-2", "glamgrove-3"],
    short: "A beauty e-commerce app and website: 10+ mobile screens plus desktop, on one design system.",
    problem: "Make shopping on a phone fast and easy, with a desktop version that feels like the same product.",
    role: "UI/UX Designer.",
    process: ["Mapped the journey from browsing to checkout", "Designed 10+ mobile screens plus desktop views", "Built reusable components with auto-layout"],
    result: "A complete mobile and desktop UI and a design system that scales to new screens.",
    links: [["Figma file", "https://www.figma.com/design/r7wguasqshQuVhcB6NSBh9/MennaAhmed_Wireframe?node-id=25-198&t=1wi27mby3Yi8Q6BV-1"], ["App on Dribbble", DR + "24902806-GlamGrove-Beauty-Cosmetics-E-commerce-App-Design"], ["Website on Dribbble", DR + "24901564-Glam-Grove-Skincare-E-commerce-Website-Design"]],
  },
  {
    tag: "UI · Mobile app", year: "Figma", title: "Smart Home App", img: "smarthome", more: ["smarthome-2", "smarthome-3"],
    short: "A dark-theme app to set up and control smart lights, thermostats and more.",
    problem: "Smart-home apps often feel technical. Setting up and controlling devices should be quick and obvious.",
    role: "UI/UX Designer — concept project designed in Figma.",
    process: ["Quick device setup by QR code or serial number", "Smart lighting and thermostat controls", "Devices organised by room"],
    result: "A mobile UI for effortless everyday control of a connected home.",
    links: [["Dribbble", DR + "25639979-Smart-Home-App-UI-Effortless-Control"]],
  },
  {
    tag: "UI · Web app", year: "Figma", title: "SkillSwap", img: "skillswap",
    short: "A platform where people swap skills — no money, just knowledge.",
    problem: "Help strangers find each other and trade skills, from creating a profile to a match.",
    role: "UI/UX Designer — concept project designed in Figma.",
    process: ["Bold typography and a sleek dark UI for readability", "Icons that explain each skill swap", "Green and orange accents for a modern feel", "Smooth flow from profile creation to skill matching"],
    result: "A complete web UI from sign-up to skill matching.",
    links: [["Dribbble", DR + "25640143-SkillSwap-Learn-Teach-No-Cost-Involved-UI-design"]],
  },
  {
    tag: "UI · Web · User flow", year: "Figma", title: "Fit-Track", img: "fittrack",
    short: "A pricing page with sign-up and login, designed as one smooth user flow.",
    problem: "Help people pick the right fitness plan quickly and sign up without friction.",
    role: "UI/UX Designer — concept project designed in Figma.",
    process: ["Three plans — Basic, Pro and Premium — for different fitness levels", "Monthly / annual billing toggle", "Login and sign-up pages that continue the same flow"],
    result: "A complete pricing-to-sign-up flow.",
    links: [["Dribbble", DR + "25148274-Fit-Track-Pricing-User-Flow"]],
  },
  {
    tag: "UI · Landing page", year: "Figma", title: "Gardenia", img: "gardenia", more: ["gardenia-2", "gardenia-3", "gardenia-4"],
    short: "A fresh, nature-inspired landing page for a cafe & restaurant.",
    problem: "Show a café's calm, green atmosphere online and invite people to order or visit.",
    role: "UI/UX Designer — concept project designed in Figma.",
    process: ["Lush greenery and calming tones", "Elegant script typography", "Clear 'Order now' and 'Visit us' actions"],
    result: "A peaceful, inviting landing page.",
    links: [["Dribbble", DR + "25020372-Gardenia-Cafe-Restaurant"]],
  },
  {
    tag: "Frontend · Web", year: "2024", title: "Beauty Cove", img: "beautycove",
    short: "A responsive online store with sign-up, login and a cart saved in local storage.",
    problem: "Build a complete, responsive shopping experience from scratch, including accounts and a cart that keeps its items.",
    role: "Designer and developer, end to end.",
    process: ["Designed homepage, best-sellers, login/signup and cart pages", "Built a responsive layout with Bootstrap", "Added authentication and a local-storage cart", "Tested across browsers"],
    result: "A live, responsive store on GitHub Pages with full source on GitHub.",
    links: [["Live site", "https://menna2a.github.io/E-commerce-Website/"], ["GitHub", "https://github.com/Menna2a/E-commerce-Website"], ["Dribbble", DR + "26133663-Beauty-Cove-E-Commerce-Website"]],
  },
];

// Toolkit: skills in the order I work. Each skill shows where I've used it on hover.
export const flow = [
  { name: "Research", note: "Find the real problem", skills: [["User research", "Interviews at Enercap"], ["Usability & A/B testing", "Enercap, with the R&D director"], ["User flows", "Enercap · Glam Grove"], ["WCAG accessibility", "Enercap"]] },
  { name: "Design", note: "Shape how it looks and works", skills: [["Figma", "Enercap · Glam Grove · VoltEdge · PAUSE"], ["Illustrator", "Glam Grove visuals"], ["Photoshop", "Glam Grove visuals"], ["Design systems", "Enercap · Glam Grove"], ["Prototyping", "Enercap · Glam Grove"], ["Wireframing", "Enercap"]] },
  { name: "Build", note: "Turn it into real code", skills: [["HTML", "Beauty Cove · passed LinkedIn's HTML assessment"], ["CSS", "Beauty Cove"], ["JavaScript", "Beauty Cove · Sololearn certified"], ["React", "Udemy course · this portfolio"], ["Responsive design", "Beauty Cove · Enercap"], ["RTL / bilingual", "This portfolio"], ["Git & GitHub", "All code projects"]] },
  { name: "Automate", note: "Work faster with AI", skills: [["Claude", "AI-assisted coding · this portfolio"], ["Workflow automation", "Weekly grade sync for 270+ students"]] },
];

export const people = [["Cross-functional collaboration", "Developers, QA/QC and engineers at Enercap"], ["Presenting & teaching", "270+ students at Ain Shams"], ["Creative problem solving", "University and client projects"], ["Attention to detail", "Developer-ready handoff files"], ["Time management", "Teaching while building projects"], ["Documentation", "Ain Shams University"]];
export const learning = [["Next.js", "Learning now"], ["Node.js", "Learning now"], ["Express", "Learning now"], ["MongoDB", "Learning now"]];

export const certificates = [
  { kind: "Degree", issuer: "Ain Shams University × University of East London", title: "B.Sc. Computer & Information Sciences", desc: "Digital Multimedia · Dual degree · Graduated with honors", meta: "Oct 2020 – Jul 2024", tone: "dk" },
  { kind: "Course · 120 hours", issuer: "Information Technology Institute (ITI)", title: "UI/UX Design", desc: "Visual design for web & mobile, user research, wireframing & prototyping, Photoshop & Illustrator", meta: "Jul – Aug 2024", tone: "hl" },
  { kind: "Certificate", issuer: "Sololearn", title: "JavaScript", desc: "Core JavaScript language and programming fundamentals", meta: "Issued Sep 2022 · ID CT-DHX3VBNJ", url: "https://www.sololearn.com/certificates/CT-DHX3VBNJ" },
  { kind: "Skill assessment", issuer: "LinkedIn", title: "HTML", desc: "Passed LinkedIn's HTML skill assessment", meta: "Shown on my LinkedIn profile", url: "https://www.linkedin.com/in/menna-mohamed-4814ba211/details/skills/", tone: "hl", label: "See on LinkedIn ↗" },
  { kind: "Certificate", issuer: "Coursera · UST", title: "Create Your First Python Program", desc: "Programming foundations in Python", meta: "Issued Jul 2022 · ID 3QME3XGFJLJ5", url: "https://www.coursera.org/account/accomplishments/certificate/3QME3XGFJLJ5", tone: "dk" },
  { kind: "Course · in progress", issuer: "Udemy · Jonas Schmedtmann", title: "The Ultimate React Course", desc: "Hooks, state management, performance and modern React patterns", meta: "2026", status: "In progress" },
];

// Interface text. In `[text, em, text]` arrays, every second piece is highlighted.
export const ui = {
  lang: "en",
  skip: "Skip to work",
  nav: {
    work: "Work", skills: "Skills", certs: "Certificates", cv: "CV ↓", hire: "Hire me",
    light: "Light", dark: "Dark", theme: "Theme",
    toLight: "Switch to light mode", toDark: "Switch to dark mode", toTheme: "Switch theme",
    // The language toggle points to the other version of the site.
    other: { label: "عربي", href: "/ar", lang: "ar", aria: "اقرأ الموقع بالعربية" },
  },
  intro: {
    lines: [["I design", ""], ["in two", "o"], ["directions.", ""]],
    alt: { text: "أصمّم في اتجاهين.", lang: "ar" },
    bio: [`${profile.name} — ${profile.role} ${profile.location}. I make interfaces that feel native in English `, "and", " Arabic, then build them in React."],
    hint: "Scroll to mirror",
  },
  mirror: { aria: "The same app card in English and Arabic", caps: ["English · LTR", "العربية · RTL"] },
  about: {
    label: "( About )",
    lines: [
      ["I'm a designer who codes."],
      ["I research, sketch and prototype in ", "Figma", ","],
      ["then ship it in ", "React", " — and make sure"],
      ["it reads just as well right-to-left."],
    ],
  },
  work: { title: ["Selected", "work"], open: "Open case study →", live: "Live ↗", skip: "Skip to skills ↓", preview: "design preview" },
  caseStudy: { close: "Close", problem: "The problem", role: "My role", process: "Process", result: "Result", more: "More screens", design: "design", screen: "screen" },
  toolkit: { title: ["Tool", "kit"], intro: "What I use to go from a blank page to a shipped product. Hover or tap a skill to see where I've used it.", people: "Working with others", learning: "Learning next" },
  certs: { title: ["Education &", "certificates"], intro: "Degrees, courses and credentials — scroll to deal the cards, hover one to pull it out, and verify the credentials directly.", verify: "Verify credential ↗" },
  process: { label: "( How I work )", step: "Step" },
  contact: {
    marquee: [["Let's talk —", "لنتحدث —"], ["Work together —", "لنعمل معاً —"]],
    based: "Based in Cairo & Sharjah · Open to UI/UX and frontend roles, on-site or remote",
    footer: ["© 2026 Menna Mohamed", "Designed in Figma · Built with Next.js"],
  },
};
