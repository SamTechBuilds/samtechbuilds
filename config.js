/* Sam Tech Builds — single source of truth for contact details, pricing and content.
   Edit values here; index.html and script.js read from window.SITE. */
window.SITE = {
  contact: {
    email: "samtechbuilds@gmail.com",
    // Country code + number, digits only, no "+" or spaces. If invalid, WhatsApp buttons hide automatically.
    whatsapp: "917358680064",
    whatsappMessage: "Hi Sam Tech Builds, I'd like to discuss a project.",
    github: "https://github.com/SamTechBuilds",
    // Footer "GitHub" link: the studio repository that Vercel deploys from.
    githubStudio: "https://github.com/SamTechBuilds/samtechbuilds",
    linkedin: "https://www.linkedin.com/in/samtechbuilds/",
    instagram: "https://www.instagram.com/samtechbuilds/",
    telegram: "https://t.me/SamTechBuilds",
    location: "Chennai, Tamil Nadu, India"
  },

  // Services. Each `title` is also an option in the enquiry form's "Service required"
  // list (rendered from here), and every "Discuss this" link preselects it.
  // Only list work STB actually delivers.
  services: [
    { icon: "web", title: "Websites & Web Applications", examples: "Business websites · Landing pages · Catalogues · Web apps",
      blurb: "Fast, responsive websites and web apps that present your business clearly and turn visitors into enquiries." },
    { icon: "android", title: "Android Applications", examples: "Utility apps · Business apps · Installable APKs",
      blurb: "Native-packaged Android apps built with modern web technology, for your team or your customers." },
    { icon: "chart", title: "Business Dashboards & MIS", examples: "Excel dashboards · MIS reports · Sales and inventory tracking",
      blurb: "Turn scattered spreadsheets into clear dashboards and reports you can act on." },
    { icon: "auto", title: "Business Process Automation", examples: "Automated reports · Notifications · Workflow tools",
      blurb: "Replace repetitive manual steps, like weekly reports or follow-up reminders, with reliable automation." },
    { icon: "api", title: "API Integrations", examples: "Payments · WhatsApp and Telegram · Third-party services",
      blurb: "Connect your website, app and tools so data moves between them without copy-and-paste." },
    { icon: "ai", title: "AI-Powered Solutions", examples: "AI chatbots · LLM features · Smart assistants",
      blurb: "Practical AI features, such as chatbots and assistants, added where they genuinely save time." },
    { icon: "code", title: "Custom Software Development", examples: "Admin panels · Enquiry and customer management · Business tools",
      blurb: "Software shaped around how your business already works, scoped together before we build." },
    { icon: "pin", title: "Local SEO & Digital Business Setup", examples: "Google Business Profile · Basic SEO · Domain and email setup",
      blurb: "Help local customers find you: a Google Business Profile, search basics and your online essentials set up properly." },
    { icon: "sheet", title: "Excel Automation", examples: "Automated reports · Data cleaning · Python and Excel workflows",
      blurb: "If your Excel reports repeat the same steps every week or month, those steps can usually be automated. Share a sample to see what is realistic." },
    { icon: "app", title: "Business Application Development", examples: "Education centre, inventory and operations apps",
      blurb: "Management applications for day-to-day operations, like the STB products above, built around your records, reports and team." }
  ],
  // Old form values → current service titles (keeps older links and bookmarks working).
  serviceAliases: {
    "Web Development": "Websites & Web Applications", "Web Application": "Websites & Web Applications",
    "Android Application": "Android Applications", "Dashboards & Data Analytics": "Business Dashboards & MIS",
    "Business Automation & Custom Software": "Custom Software Development", "API Integration": "API Integrations",
    "AI-powered Tool": "AI-Powered Solutions"
  },
  // STB Apps (separate site). Keep live: false until apps.samtechbuilds.com is deployed and verified;
  // until then it is shown as "Coming soon" and never linked.
  stbApps: {
    name: "STB Apps", url: "https://apps.samtechbuilds.com/", live: true,
    tagline: "Useful Apps. Built for Everyday Life.",
    intro: "Free Android apps from Sam Tech Builds: no ads, made to work offline, in English and Tamil.",
    // Mirrors the STB Apps catalogue (apps.samtechbuilds.com). Statuses change only when a signed APK
    // release is verified there; downloads live on STB Apps, never here. "slug" builds the app-page link.
    apps: [
      { name: "UnitWise", slug: "unitwise", status: "Completed — Release verification pending", tagline: "Unit-price comparison for everyday shopping.",
        desc: "Compare unit prices while you shop, keep shopping lists and stay within your budget.",
        tags: ["Offline", "No ads", "English & Tamil"] },
      { name: "BillBuddy", slug: "billbuddy", status: "Completed — Release verification pending", tagline: "Bill reminders and payment tracking.",
        desc: "Due-date reminders, paid, pending and overdue tracking, recurring bills and spending summaries for electricity, water, gas, internet, mobile and other bills.",
        tags: ["No ads", "English & Tamil"] },
      { name: "PaperLens", slug: "paperlens", status: "Completed — Release verification pending", tagline: "Offline PDF scanner and document toolkit.",
        desc: "Scan, organise, manage and annotate documents, all offline.",
        tags: ["Offline", "No ads", "English & Tamil"] },
      { name: "StashMap", slug: "stashmap", status: "In Development", tagline: "Find anything. Remember everywhere.",
        desc: "An offline-first tracker for where you keep your belongings, so you can find them later.",
        tags: ["Offline-first", "No ads", "English & Tamil"] }
    ]
  },

  // STB Industry Demo Platform (separate site, stb-demo). One showroom, 16 live interactive demos,
  // one per industry. Keep live: false until the platform is deployed; until then shown as "Coming soon".
  stbDemo: {
    name: "STB Industry Demo Platform", url: "https://stb-demo-five.vercel.app/", live: true,
    tagline: "See your industry, live, before you commit to a build.",
    intro: "16 interactive demo applications, one per industry, each with a public storefront and an admin dashboard — a fast way to see what a custom STB application could look like for your business.",
    // Mirrors src/showroom/data/demoRegistry.ts in the stb-demo repo. "route" builds the direct demo link.
    demos: [
      { name: "AutoParts Pro", route: "/auto-parts", industry: "Automotive Parts & Accessories", accent: "#e06b20" },
      { name: "MotorDealer", route: "/motor-dealer", industry: "Vehicle Sales & Dealership", accent: "#c0392b" },
      { name: "IndustryConnect", route: "/manufacturing", industry: "Manufacturing & Industrial Supply", accent: "#e8540c" },
      { name: "TradeLink B2B", route: "/wholesale", industry: "Wholesale & Distribution", accent: "#0f766e" },
      { name: "RetailSphere", route: "/retail", industry: "Retail & Consumer Goods", accent: "#7c3aed" },
      { name: "ClinicFlow", route: "/clinic", industry: "Medical Clinic & Practice", accent: "#0891b2" },
      { name: "LabConnect", route: "/lab", industry: "Diagnostic Laboratory", accent: "#059669" },
      { name: "EduManage", route: "/education", industry: "Educational Institution", accent: "#2563eb" },
      { name: "SkillBridge", route: "/training", industry: "Professional Training & Courses", accent: "#d97706" },
      { name: "PropertyHub", route: "/real-estate", industry: "Real Estate & Property", accent: "#b45309" },
      { name: "BuildCraft", route: "/construction", industry: "Construction & Project Management", accent: "#a16207" },
      { name: "FoodOrder", route: "/food", industry: "Restaurant & Food Delivery", accent: "#dc2626" },
      { name: "StayBook", route: "/hospitality", industry: "Hotels & Accommodation", accent: "#9333ea" },
      { name: "ProConnect", route: "/professional", industry: "Professional Services & Consulting", accent: "#475569" },
      { name: "ServiceTrack", route: "/operations", industry: "Field Service & Operations", accent: "#0369a1" },
      { name: "TravelMate", route: "/travel", industry: "Travel & Tourism", accent: "#0d9488" }
    ]
  },

  // Project status labels (one vocabulary everywhere): Live, Completed, In Development, Prototype, Coming Soon.
  statuses: { "Live": "live", "Completed": "done", "In Development": "dev", "Prototype": "proto", "Coming Soon": "soon",
    "Completed — Release verification pending": "done" },

  // Case-study slug → name shown when a visitor arrives from a case study (/?project=<slug>#contact).
  projectContext: { "ameer-ali": "S. Ameer Ali" },

  // Smaller add-on services, shown as "Also available" under the main services.
  additional: ["Logo and branding design", "Social media creatives", "Digital posters", "Google Business Profile setup", "Basic SEO", "Website maintenance and technical support", "AI chatbot integration", "Telegram bot integration", "Digital invitations and personalized photo frames"],

  // Featured software products (live demos). Feature lists are the intended scope: delete anything the app does not actually do.
  featured: [
    { key: "cf", label: "STB product", status: "Live", accent: "#8b5cf6", name: "CentreFlow", category: "Education Management System",
      tagline: "Everything an education centre needs to manage its daily operations.",
      url: "https://centreflow.netlify.app/",
      desc: "A student and education centre management application that brings enquiries, admissions, student records, fees, attendance and reporting together.",
      problem: "Education centres often track enquiries, admissions, fees and attendance in separate notebooks and spreadsheets, so follow-ups slip and balances are hard to see.",
      solution: "One application where an enquiry becomes an admission, the student profile keeps its history, and fees, attendance and reports are all in the same place.",
      highlights: ["Operational dashboard and KPIs", "Enquiry and follow-up tracking", "Enquiry-to-admission conversion", "Fee collection with partial payments", "Printable fee receipts", "Batch-wise attendance"],
      features: ["Operational dashboard and KPIs", "Student enquiry management", "Follow-up tracking", "Enquiry-to-admission conversion", "Student profiles and activity history", "Fee collection and partial payments", "Outstanding balance tracking", "Printable fee receipts", "Batch-wise attendance management", "Reports and CSV exports"],
      tech: ["React", "Vite", "TypeScript", "localStorage"] },
    { key: "sp", label: "STB product", status: "Live", accent: "#38d9c8", name: "StockPilot", category: "Inventory & Sales Management",
      tagline: "Smarter inventory control. Simpler sales management.",
      url: "https://salesstockpilot.netlify.app/",
      desc: "A business inventory and sales application for managing products, suppliers, customers, stock movements, invoices and sales performance.",
      problem: "Small businesses lose track of stock, miss low-stock items and struggle to connect what was sold with what is left and what it earned.",
      solution: "Products, stock movements, suppliers, customers and invoices live together, so every sale updates stock and the reports show sales, inventory and profit.",
      highlights: ["Business dashboard and KPIs", "Product and SKU management", "Stock-in, stock-out and adjustments", "Low-stock alerts", "Multi-item sales invoices", "Sales, inventory and profit reports"],
      features: ["Business dashboard and KPIs", "Product and SKU management", "Stock-in, stock-out and adjustments", "Inventory movement history", "Low-stock alerts", "Supplier management", "Customer management", "Multi-item sales invoices", "Payment tracking", "Invoice printing", "Sales, inventory and profit reports"],
      tech: ["React", "Vite", "TypeScript", "localStorage"] },
    { key: "op", label: "STB product", status: "Live", accent: "#7fb7ff", name: "OpsPulse MIS", category: "Operations Analytics & MIS Reporting",
      tagline: "Transform operational data into actionable business insights.",
      url: "https://opspulsemis.netlify.app/",
      desc: "An operations analytics and MIS reporting application that imports existing records, validates the data, analyses performance and generates reports.",
      problem: "Operational data sits in CSV and Excel files that are slow to clean, easy to get wrong and hard to turn into a management report.",
      solution: "Import the file you already have, map columns, catch bad and duplicate rows before they count, then read performance in dashboards and export reports.",
      highlights: ["Operational KPI dashboard", "CSV and Excel imports with column mapping", "Data validation and duplicate detection", "Employee and department performance", "SLA analytics", "CSV, Excel and printable exports"],
      features: ["Operational KPI dashboard", "CSV and Excel imports", "Import preview and column mapping", "Data validation", "Duplicate detection", "Rejected-row reports", "Operational records management", "Search, filtering and sorting", "Employee and department performance", "SLA analytics", "Management reports", "CSV, Excel and printable exports"],
      tech: ["React", "Vite", "TypeScript"] }
  ],
  compare: [
    { name: "CentreFlow", manages: "Education-centre operations and student information.", start: "Enquiries and admissions.", out: "Fee receipts, attendance and follow-up records." },
    { name: "StockPilot", manages: "Products, inventory movements and sales.", start: "Stock and sales entered as they happen.", out: "Invoices and sales, stock and profit reports." },
    { name: "OpsPulse MIS", manages: "Analyses existing operational records into management insights.", start: "CSV or Excel files you already have.", out: "KPI dashboards, SLA analytics and exports." }
  ],

  // Client case studies (S. Ameer Ali, Project 001) live in projects/registry.js and are
  // shown in the "Signature project" block above this list. Do not duplicate them here.
  // Status is part of "kind". Only live demo links that exist are listed. Confirm statuses before launch.
  projects: [
    { key: "uam-insightx", featured: true, name: "UAM InsightX", kind: "Personal project", status: "Prototype", preview: "dash",
      tags: ["Flask", "React"],
      desc: "Excel reporting and analytics dashboard that handles UAM operational reporting and visual insights.",
      stats: [["53,880", "Total records"], ["40,343", "Completed"], ["13,537", "Pending"]],
      links: [] },
    { key: "moviezhub", featured: true, name: "MoviezHub", kind: "Personal project", status: "Live", preview: "stream",
      tags: ["Django", "HLS", "Cloudinary", "Bunny"],
      desc: "Movie streaming web application using Cloudinary and Bunny for media storage and streaming infrastructure, with adaptive HLS playback.",
      links: [{ type: "live", label: "View Live Project", url: "https://moviezhub14.up.railway.app/" }] },
    { key: "bizflow", featured: true, name: "BizFlow", kind: "Personal project", status: "Prototype", preview: "flow",
      tags: ["React", "Vite", "Supabase"],
      desc: "Business workflow application designed to organise and manage business operations.",
      links: [] },
    { key: "uam-connect", featured: true, name: "UAM Connect", kind: "Personal project", status: "Coming Soon", preview: "mobile",
      tags: ["Progressive Web App", "React", "Supabase"],
      desc: "Private, mobile-first team coordination app focused on operational roles and internal communication.",
      links: [] },
    { key: "minigames", name: "Multiplayer Mini-Games Platform", kind: "Personal project", status: "Live", preview: "grid",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      desc: "Real-time multiplayer gaming platform with live game rooms, leaderboards, and an admin panel.",
      links: [{ type: "live", label: "View Live Project", url: "https://minigames-fawn-theta.vercel.app/" }] },
    { key: "pospro", name: "Multi-Tenant Restaurant SaaS", kind: "Personal project", status: "Live", preview: "dash",
      tags: ["Django", "React", "PostgreSQL"],
      desc: "POS and restaurant management system with multiple tenants, staff tracking, session ledgers, menu management, and table billing.",
      links: [{ type: "live", label: "View Live Project", url: "https://posprosystem.netlify.app/" }] },
    { key: "tubegrab", name: "TubeGrab — YouTube Downloader", kind: "Personal project", status: "Live", preview: "stream",
      tags: ["React", "Node.js", "yt-dlp"],
      desc: "Clean web UI for downloading YouTube videos in multiple formats, with an Express, yt-dlp and ffmpeg backend.",
      links: [{ type: "live", label: "View Live Project", url: "https://yttubegrab.netlify.app/" }] },
    { key: "ops-tracker", name: "Ops Performance Tracker", kind: "Personal project", status: "Live", preview: "dash",
      tags: ["React Context", "Recharts", "IndexedDB"],
      desc: "Operations analytics dashboard that reads large daily spreadsheet logs to flag SLA breaches and track turnaround time (TAT).",
      links: [{ type: "live", label: "View Live Project", url: "https://ituamdashboard.netlify.app/" }] }
  ],

  skills: [
    { icon: "code", title: "Frontend Development", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Vite", "Responsive Web Design", "UI/UX Implementation"] },
    { icon: "server", title: "Backend & Application Development", items: ["Python", "Flask", "Django", "Node.js Fundamentals", "REST APIs", "Authentication & Authorization", "CRUD Operations"] },
    { icon: "db", title: "Database, Cloud & Storage", items: ["Supabase", "Firebase", "SQL", "PostgreSQL", "Cloudinary", "Netlify"] },
    { icon: "chart", title: "Data Analytics & BI", items: ["Microsoft Excel", "Advanced Excel", "MIS Reporting", "Interactive Dashboards", "Data Visualization", "Business Performance Tracking", "Data Cleaning & Processing", "Automated Reporting"] },
    { icon: "auto", title: "Automation & AI Integrations", items: ["Python Automation", "Workflow Automation", "AI API Integration", "LLM Integration", "AI Chatbot Integration", "Telegram Bot Integration", "Third-Party API Integration"] },
    { icon: "tool", title: "Development & Deployment Tools", items: ["Git", "GitHub", "Visual Studio Code", "Postman", "Claude Code", "Netlify Deployment", "Application Debugging"] },
    { icon: "hex", title: "Additional Digital Capabilities", items: ["Website SEO Fundamentals", "Google Business Profile Setup", "Digital Branding", "Graphic Design", "Website Maintenance", "IT Technical Support"] }
  ],

  process: [
    { title: "Discover", text: "Understand your business, requirements and goals." },
    { title: "Plan", text: "Define the solution, scope, features and estimated timeline." },
    { title: "Build", text: "Design, develop and test the solution." },
    { title: "Deliver & Support", text: "Deploy the solution and provide agreed post-delivery support." }
  ],

  // Pricing. Starting prices are the verified figures; everything larger is quoted per project.
  pricing: {
    intro: "From focused business websites to advanced custom software platforms, our pricing is tailored to your requirements, functionality and business goals. Start small, scale confidently.",
    tagline: "Flexible solutions. Transparent pricing. Technology that scales.",
    categories: [
      { tag: "Category 1", name: "Business Websites", price: "From ₹4,499", sub: "Verified starting prices",
        prices: [
          { name: "Landing Page", detail: "One responsive page, enquiry form, one revision round", price: "From ₹4,499" },
          { name: "Portfolio Website", detail: "Up to five responsive pages, two revision rounds", price: "From ₹5,499" },
          { name: "Business Website", detail: "Up to eight pages, enquiry integration, basic SEO, two revision rounds", price: "From ₹8,999" }
        ],
        includes: ["Landing pages", "Business websites", "Portfolio websites", "Local business websites", "Basic SEO and contact integrations"],
        service: "Websites & Web Applications", cta: "Get this started" },
      { tag: "Category 2", name: "Business Applications & E-commerce", price: "Custom quotation", sub: "Based on project requirements",
        includes: ["E-commerce websites", "Inventory management", "Customer management", "Business dashboards", "Booking and ordering systems", "API integrations"],
        service: "Business Application Development", cta: "Request a quote" },
      { tag: "Category 3", name: "Enterprise & Custom Platforms", price: "Requirement-based quotation", sub: "Scoped around your platform",
        includes: ["Custom B2B/B2C platforms", "Advanced e-commerce ecosystems", "Multi-role business applications", "Payment gateway integrations", "Custom automation", "Advanced administration systems", "Third-party integrations"],
        service: "Custom Software Development", cta: "Discuss your platform" }
    ],
    // Smaller standalone jobs with verified starting prices, plus how dashboard work scales.
    starters: {
      title: "Dashboards & automation",
      groups: [
        { label: "Standalone starting prices", items: [
          { name: "Excel Dashboard / MIS", detail: "Data cleaning, summary dashboard, charts and filters on your Excel data", price: "From ₹2,999", service: "Business Dashboards & MIS" },
          { name: "Workflow Automation", detail: "Automates a repetitive manual process, with reports or notifications", price: "From ₹4,999", service: "Business Process Automation" }
        ] },
        { label: "Dashboards by scope", items: [
          { name: "Standalone Business Dashboard", detail: "A web-based dashboard on its own, built around your data, reports and KPIs", price: "From ₹5,999", service: "Business Dashboards & MIS" },
          { name: "Advanced Business Applications with integrated dashboards", detail: "Dashboards built into a larger system, such as inventory, ordering or customer management", price: "Custom quotation", service: "Business Application Development" },
          { name: "Enterprise Analytics & Reporting Platforms", detail: "Analytics and reporting across multiple teams, data sources and user roles", price: "Requirement-based quotation", service: "Custom Software Development" }
        ] }
      ]
    },
    note: "Every project is different. Your quotation depends on functionality, technical complexity, integrations, design requirements and infrastructure. All projects receive a clearly defined scope and deliverables before development begins.",
    // Shown under the plans. Charged separately where applicable.
    excludes: ["Domain", "Hosting", "Third-party subscriptions", "Payment gateway charges", "Paid APIs", "Ongoing maintenance"]
  },

  faq: [
    ["What types of websites do you build?", "Business websites, landing pages and portfolio websites, plus redesigns of existing sites. All are built to work on phones and desktops."],
    ["Do you only offer affordable websites?", "No. Sam Tech Builds provides solutions for different business requirements and budgets, from affordable business websites to advanced custom applications, e-commerce platforms and enterprise solutions. Every project is quoted according to its scope and complexity."],
    ["How is project pricing calculated?", "Pricing depends on features, design, integrations, infrastructure, development complexity and support requirements. We provide a detailed quotation before starting."],
    ["Can you build a complete e-commerce platform?", "Yes. We develop e-commerce solutions with product catalogues, customer accounts, inventory, ordering, payment integrations and custom business workflows."],
    ["Can you create a website for my small business?", "Yes. Small businesses are a good fit. We start with what you need customers to do, such as call, enquire or visit, and build around that."],
    ["Do you build custom business applications?", "Yes. These include enquiry and customer management tools, admin dashboards and workflow apps. Scope and price are agreed after a requirements discussion."],
    ["Can you automate my Excel reporting?", "In most cases, yes. If your reports repeat the same steps each week or month, those steps can usually be automated. Share a sample and we will tell you what is realistic."],
    ["Can you create dashboards for my business?", "Yes. We build Excel dashboards and web-based reporting dashboards for sales, inventory, operations and similar data."],
    ["Do you provide website maintenance?", "Yes, as agreed support after delivery. What it covers and what it costs is confirmed in your quote."],
    ["How long does a project take?", "It depends on scope. We give an estimated timeline in the plan before work starts, and tell you if anything changes."],
    ["How do I request a quotation?", "Send the enquiry form below or message us on WhatsApp with a short description. We reply with questions or a proposed scope and price."],
    ["Do you work with remote clients?", "Yes. We are based in Chennai and work with clients across India remotely, using chat, calls and shared files."],
    ["Can I request custom features?", "Yes. Describe what you need and we will say whether it fits the scope, needs a separate quote, or is better done another way."]
  ]
};
