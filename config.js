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

  // Services in three tiers. Every item title is also an option in the enquiry form's
  // "Service required" list (grouped by tier), and every "Discuss" link preselects it.
  // Only list work STB actually delivers.
  serviceTiers: [
    { id: "quick", name: "Quick Digital Services", kind: "One-time", note: "Fixed-scope jobs with a clear finish line, often done within days.",
      items: [
        { t: "SEO Audit & Optimisation", d: "Find what holds your site back in search, then fix the essentials." },
        { t: "Google Business Profile Setup & Optimisation", d: "A complete, accurate listing so local customers can find and contact you." },
        { t: "Website Speed Optimisation", d: "Measure load times and fix the slow parts: images, scripts and settings." },
        { t: "Website Security Checks", d: "HTTPS, headers, forms and outdated components, with a clear fix list." },
        { t: "Business Email Setup", d: "Email on your own domain, with the DNS records set up correctly." },
        { t: "Google Analytics & Search Console Setup", d: "See where visitors come from and how Google shows your site." },
        { t: "Landing Page Optimisation", d: "A clearer message, faster load and stronger call to action on a key page." },
        { t: "Website Maintenance (one-off)", d: "A single round of updates, content changes or fixes." },
        { t: "Technical Website Support", d: "Help with one specific problem: a broken form, domain issue or error." }
      ] },
    { id: "core", name: "Core Technology Solutions", kind: "Project", note: "Scoped builds, designed around how your business actually runs.",
      items: [
        { t: "Business Website Development", d: "Fast, responsive websites that explain your business and bring in enquiries." },
        { t: "E-commerce Development", d: "Product catalogues, carts, ordering and payment integrations." },
        { t: "Custom Business Applications", d: "Software for daily operations: records, workflows, approvals and reports." },
        { t: "Admin Dashboards & Portals", d: "Private areas where your team or customers manage their own data." },
        { t: "Workflow Automation", d: "Replace repetitive manual steps with reliable, scheduled automation." },
        { t: "API & Third-Party Integrations", d: "Connect payments, WhatsApp, Telegram and the tools you already use." },
        { t: "MIS & Business Intelligence", d: "Dashboards and MIS reports that turn records into decisions." },
        { t: "Custom Mobile Applications", d: "Android apps for your team or your customers." },
        { t: "AI Integrations & Chatbots", d: "Chatbots and assistants, added only where they save real time." }
      ] },
    { id: "ongoing", name: "Ongoing Technology Services", kind: "Monthly", note: "A monthly plan that keeps what you already have running well.",
      items: [
        { t: "Website Maintenance (monthly)", d: "Regular updates, content changes and fixes, every month." },
        { t: "SEO Monitoring", d: "Track rankings, indexing and search errors, and act on what changes." },
        { t: "Performance Monitoring", d: "Uptime and speed checks, so problems are caught before customers notice." },
        { t: "Backup Management", d: "Scheduled backups of your site and data, with tested restores." },
        { t: "Security Maintenance", d: "Updates, certificate renewals and security checks on a schedule." },
        { t: "Technical Support", d: "A direct line for questions and fixes, within agreed response times." },
        { t: "Continuous Improvements", d: "Small, planned improvements as your business and customers change." }
      ] }
  ],
  // Old form values and links → current service names (keeps older links, bookmarks and case-study links working).
  serviceAliases: {
    "Websites & Web Applications": "Business Website Development", "Web Development": "Business Website Development", "Web Application": "Business Website Development",
    "Android Applications": "Custom Mobile Applications", "Android Application": "Custom Mobile Applications",
    "Business Dashboards & MIS": "MIS & Business Intelligence", "Dashboards & Data Analytics": "MIS & Business Intelligence",
    "Business Process Automation": "Workflow Automation", "Excel Automation": "Workflow Automation",
    "API Integrations": "API & Third-Party Integrations", "API Integration": "API & Third-Party Integrations",
    "AI-Powered Solutions": "AI Integrations & Chatbots", "AI-powered Tool": "AI Integrations & Chatbots",
    "Custom Software Development": "Custom Business Applications", "Business Automation & Custom Software": "Custom Business Applications",
    "Business Application Development": "Custom Business Applications",
    "Local SEO & Digital Business Setup": "Google Business Profile Setup & Optimisation",
    "Website Maintenance": "Website Maintenance (monthly)"
  },

  // Section 2 — the four business outcomes STB works on.
  challenges: [
    { t: "Customer acquisition", q: "Customers can't find you online, or can't easily reach you when they do.",
      a: "Websites, digital catalogues, Google Business Profile and enquiry flows that make the next step obvious.",
      ex: { label: "S. Ameer Ali case study", href: "/projects/ameer-ali/" } },
    { t: "Operational efficiency", q: "Daily work lives in notebooks, spreadsheets and people's memory.",
      a: "Business applications that keep records, tasks, payments and people in one place.",
      ex: { label: "See CentreFlow", href: "#flag-cf" } },
    { t: "Workflow automation", q: "The same manual steps, repeated every day or every week.",
      a: "Automated reports, reminders and data hand-offs between the tools you already use.",
      ex: { label: "Automation services", href: "#svc-core" } },
    { t: "Business intelligence & reporting", q: "The data exists, but getting a clear answer takes days.",
      a: "Dashboards and MIS reports built on the files and systems you already have.",
      ex: { label: "See OpsPulse MIS", href: "#flag-op" } }
  ],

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

  // Project status labels (one vocabulary everywhere): Live Demo, Completed, In Development, Concept, Archived.
  // A concept or unfinished project is never shown as a completed product.
  statuses: { "Live Demo": "live", "Live": "live", "Completed": "done", "In Development": "dev", "Concept": "proto", "Archived": "off",
    "Completed — Release verification pending": "done" },

  // Case-study slug → name shown when a visitor arrives from a case study (/?project=<slug>#contact).
  projectContext: { "ameer-ali": "S. Ameer Ali" },

  // Signature projects: the three flagship STB products, in display order. The first is the featured card (16:9),
  // the other two are secondary cards (5:4). "theme" picks each product's own preview design in script.js.
  // Feature lists are the products' real scope (verified on the live demos).
  featured: [
    { key: "op", page: "/services/business-dashboard-development/", pageLabel: "Business dashboards & MIS", theme: "ops", status: "Live Demo", name: "OpsPulse MIS", category: "Business Intelligence & Operational Reporting",
      purpose: "Management insights, analytics, KPI tracking and reporting from the operational data you already have.",
      tagline: "Transform operational data into actionable business insights.",
      url: "https://opspulsemis.netlify.app/",
      desc: "An operations analytics and MIS reporting application that imports existing records, validates the data, analyses performance and generates reports.",
      problem: "Operational data sits in CSV and Excel files that are slow to clean, easy to get wrong and hard to turn into a management report.",
      solution: "Import the file you already have, map columns, catch bad and duplicate rows before they count, then read performance in dashboards and export reports.",
      highlights: ["SLA & aging analytics with at-risk alerts", "CSV and Excel imports with validation", "Monthly MIS pack: PDF, Excel and CSV"],
      features: ["Operational KPI overview with period comparison", "Period, department and priority scope", "SLA targets by priority", "SLA heatmap, trend and breach tracking", "At-risk and aging analysis", "Department scorecards and team performance", "CSV and Excel imports", "Import preview and column mapping", "Data validation and duplicate detection", "Rejected-row reports", "Operational records management", "Monthly MIS pack (PDF, Excel, CSV)", "Backup and restore"],
      tech: ["React", "Vite", "TypeScript"] },
    { key: "cf", page: "/services/student-management-software/", pageLabel: "Student management software", theme: "edu", status: "Live Demo", name: "CentreFlow", category: "Education Management",
      purpose: "Admissions, students, fees, attendance and day-to-day institute operations in one place.",
      tagline: "Everything an education centre needs to manage its daily operations.",
      url: "https://centreflow.netlify.app/",
      desc: "A student and education centre management application that brings enquiries, admissions, student records, fees, attendance and reporting together.",
      problem: "Education centres often track enquiries, admissions, fees and attendance in separate notebooks and spreadsheets, so follow-ups slip and balances are hard to see.",
      solution: "One application where an enquiry becomes an admission, the student profile keeps its history, and fees, attendance and reports are all in the same place.",
      highlights: ["Daily follow-up queue with WhatsApp and call shortcuts", "Fees with partial payments and receipts", "Batch-wise attendance and register"],
      features: ["Today screen for the front desk", "Student enquiry management and pipeline board", "Follow-up queue (overdue, today, upcoming)", "Enquiry-to-admission conversion", "Student profiles and activity timeline", "Fee collection and partial payments", "Outstanding balance tracking and reminders", "Printable fee receipts", "Batch-wise attendance and two-week register", "Admission funnel and lead-source insights", "Course and batch manager", "Monthly summary report and CSV exports"],
      tech: ["React", "Vite", "TypeScript", "localStorage"] },
    { key: "sp", page: "/services/inventory-management-software/", pageLabel: "Inventory management software", theme: "retail", status: "Live Demo", name: "SalesStockPilot", category: "Retail, Sales & Inventory Management",
      purpose: "Product catalogue, stock, sales and invoicing for shops and small distributors.",
      tagline: "Smarter inventory control. Simpler sales management.",
      url: "https://salesstockpilot.netlify.app/",
      desc: "A business inventory and sales application for managing products, suppliers, customers, stock movements, invoices and sales performance.",
      problem: "Small businesses lose track of stock, miss low-stock items and struggle to connect what was sold with what is left and what it earned.",
      solution: "Products, stock movements, suppliers, customers and invoices live together, so every sale updates stock and the reports show sales, inventory and profit.",
      highlights: ["Counter billing with barcode and SKU lookup", "Reorder planner with supplier purchase orders", "Profit, margin and best-seller insights"],
      features: ["Counter (POS) billing screen", "Barcode and SKU lookup", "Business dashboard with period comparison", "Product and SKU management", "Stock-in, stock-out and adjustments", "Inventory movement history", "Low-stock alerts and reorder planner", "Printable and WhatsApp purchase orders", "Supplier and customer management", "Multi-item invoices and payment tracking", "Sales, inventory and profit reports", "Backup and restore"],
      tech: ["React", "Vite", "TypeScript", "localStorage"] }
  ],

  // Client case studies (S. Ameer Ali, Project 001) live in projects/registry.js and are shown in
  // the "Client work" section. Do not duplicate them here.

  // STB Labs — experiments, concepts and internal tools. "home: true" puts a project in the homepage preview
  // (keep it to 4–6). Statuses use the vocabulary above; "Concept" for anything not finished.
  labsCategories: ["Analytics & Dashboards", "Business Tools", "SaaS & Platforms", "Media & Streaming", "Real-time & Games"],
  projects: [
    { key: "ops-tracker", home: true, name: "Ops Performance Tracker", cat: "Analytics & Dashboards", status: "Live Demo", preview: "dash",
      tags: ["React Context", "Recharts", "IndexedDB"],
      desc: "Operations analytics dashboard that reads large daily spreadsheet logs to flag SLA breaches and track turnaround time (TAT).",
      links: [{ type: "live", label: "Open Live Demo", url: "https://ituamdashboard.netlify.app/" }] },
    { key: "pospro", home: true, name: "Multi-Tenant Restaurant SaaS", cat: "SaaS & Platforms", status: "Live Demo", preview: "dash",
      tags: ["Django", "React", "PostgreSQL"],
      desc: "POS and restaurant management system with multiple tenants, staff tracking, session ledgers, menu management and table billing.",
      links: [{ type: "live", label: "Open Live Demo", url: "https://posprosystem.netlify.app/" }] },
    { key: "uam-insightx", name: "UAM InsightX", cat: "Analytics & Dashboards", status: "Concept", preview: "dash",
      tags: ["Flask", "React"],
      desc: "Excel reporting and analytics dashboard concept for UAM operational reporting and visual insights.",
      stats: [["53,880", "Total records"], ["40,343", "Completed"], ["13,537", "Pending"]],
      links: [] },
    { key: "bizflow", name: "BizFlow", cat: "Business Tools", status: "Concept", preview: "flow",
      tags: ["React", "Vite", "Supabase"],
      desc: "Business workflow application concept for organising and managing day-to-day operations.",
      links: [] },
    { key: "moviezhub", home: true, name: "MoviezHub", cat: "Media & Streaming", status: "Live Demo", preview: "stream",
      tags: ["Django", "HLS", "Cloudinary", "Bunny"],
      desc: "Movie streaming web application using Cloudinary and Bunny for media storage and streaming, with adaptive HLS playback.",
      links: [{ type: "live", label: "Open Live Demo", url: "https://moviezhub14.up.railway.app/" }] },
    { key: "minigames", home: true, name: "Multiplayer Mini-Games Platform", cat: "Real-time & Games", status: "Live Demo", preview: "grid",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      desc: "Real-time multiplayer gaming platform with live game rooms, leaderboards and an admin panel.",
      links: [{ type: "live", label: "Open Live Demo", url: "https://minigames-fawn-theta.vercel.app/" }] },
    { key: "uam-connect", name: "UAM Connect", cat: "Business Tools", status: "Concept", preview: "mobile",
      tags: ["Progressive Web App", "React", "Supabase"],
      desc: "Private, mobile-first team coordination app concept focused on operational roles and internal communication.",
      links: [] },
    { key: "tubegrab", name: "TubeGrab", cat: "Media & Streaming", status: "Live Demo", preview: "stream",
      tags: ["React", "Node.js", "yt-dlp"],
      desc: "Web interface for downloading videos in multiple formats, with an Express, yt-dlp and ffmpeg backend.",
      links: [{ type: "live", label: "Open Live Demo", url: "https://yttubegrab.netlify.app/" }] }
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
    { title: "Business Discovery", text: "We learn how your business runs today: your people, tools, customers and where time is lost." },
    { title: "Process Analysis", text: "We map the workflow step by step and find what to simplify, connect or automate." },
    { title: "Solution Blueprint", text: "A written scope with features, screens, integrations, timeline and price, agreed before we build." },
    { title: "Design & Development", text: "We design and build in stages and share working versions, so you can give feedback early." },
    { title: "Deployment & Training", text: "We launch on your own accounts, move data where needed and show your team how to use it." },
    { title: "Continuous Support", text: "Agreed support after launch, plus improvements as your business changes." }
  ],

  // Pricing. Starting prices are the verified figures; everything larger is quoted per project.
  pricing: {
    // Quick services: starting prices for small, fixed-scope jobs.
    quick: {
      title: "Quick services",
      sub: "Starting prices",
      items: [
        { name: "Basic SEO Audit", detail: "Technical and on-page review with a prioritised fix list", price: "From ₹999", service: "SEO Audit & Optimisation" },
        { name: "Google Business Profile Setup", detail: "New or existing listing: details, categories, photos and hours", price: "From ₹999", service: "Google Business Profile Setup & Optimisation" },
        { name: "Website Speed Audit", detail: "Load-time report with the changes that matter most", price: "From ₹799", service: "Website Speed Optimisation" },
        { name: "Website Maintenance", detail: "Monthly updates, fixes and checks for an existing website", price: "From ₹999/month", service: "Website Maintenance (monthly)" }
      ],
      note: "Audits report what to fix; carrying out fixes beyond the agreed scope is quoted separately. We do not guarantee search rankings, traffic or leads."
    },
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
        service: "Business Website Development", cta: "Get this started" },
      { tag: "Category 2", name: "Business Applications & E-commerce", price: "Custom quotation", sub: "Based on project requirements",
        includes: ["E-commerce websites", "Inventory management", "Customer management", "Business dashboards", "Booking and ordering systems", "API integrations"],
        service: "Custom Business Applications", cta: "Request a proposal" },
      { tag: "Category 3", name: "Enterprise & Custom Platforms", price: "Requirement-based quotation", sub: "Scoped around your platform",
        includes: ["Custom B2B/B2C platforms", "Advanced e-commerce ecosystems", "Multi-role business applications", "Payment gateway integrations", "Custom automation", "Advanced administration systems", "Third-party integrations"],
        service: "Custom Business Applications", cta: "Discuss your platform" }
    ],
    // Smaller standalone jobs with verified starting prices, plus how dashboard work scales.
    starters: {
      title: "Dashboards & automation",
      groups: [
        { label: "Standalone starting prices", items: [
          { name: "Excel Dashboard / MIS", detail: "Data cleaning, summary dashboard, charts and filters on your Excel data", price: "From ₹2,999", service: "MIS & Business Intelligence" },
          { name: "Workflow Automation", detail: "Automates a repetitive manual process, with reports or notifications", price: "From ₹4,999", service: "Workflow Automation" }
        ] },
        { label: "Dashboards by scope", items: [
          { name: "Standalone Business Dashboard", detail: "A web-based dashboard on its own, built around your data, reports and KPIs", price: "From ₹5,999", service: "MIS & Business Intelligence" },
          { name: "Advanced Business Applications with integrated dashboards", detail: "Dashboards built into a larger system, such as inventory, ordering or customer management", price: "Custom quotation", service: "Custom Business Applications" },
          { name: "Enterprise Analytics & Reporting Platforms", detail: "Analytics and reporting across multiple teams, data sources and user roles", price: "Requirement-based quotation", service: "MIS & Business Intelligence" }
        ] }
      ]
    },
    note: "Every project is different. Your quotation depends on functionality, technical complexity, integrations, design requirements and infrastructure. All projects receive a clearly defined scope and deliverables before development begins.",
    // Shown under the plans. Charged separately where applicable.
    excludes: ["Domain", "Hosting", "Third-party subscriptions", "Payment gateway charges", "Paid APIs", "Ongoing maintenance"]
  },

  faq: [
    ["What services does STB provide?", "Three kinds of work: quick digital services such as SEO audits, Google Business Profile setup and speed fixes; core technology solutions such as websites, e-commerce, business applications, dashboards and automation; and ongoing services such as maintenance, monitoring and support."],
    ["Can STB build custom applications?", "Yes. We build business applications around how you already work: records, workflows, dashboards, portals and reports. OpsPulse MIS, CentreFlow and SalesStockPilot are examples you can try live."],
    ["Do you provide website maintenance?", "Yes, in two ways: a one-off maintenance job for a specific update or fix, or a monthly plan that covers regular updates, checks and support. What is included is agreed in writing."],
    ["Can you improve an existing website?", "Yes. We can review your current site and fix speed, mobile layout, SEO basics, content or design, or rebuild it if that is the better option. We will tell you which makes sense and why."],
    ["Do you provide SEO services?", "Yes: SEO audits, on-page optimisation, Google Business Profile, Search Console setup and monthly SEO monitoring. We do not guarantee rankings, traffic or leads."],
    ["Can you integrate existing business software?", "Usually, yes. If the software has an API or can export its data, we can connect it to your website, apps or reports. We check what is possible before quoting."],
    ["Do you offer ongoing support?", "Yes. After launch you can choose a support plan covering maintenance, monitoring, backups, security updates and improvements. Support terms are confirmed in your quote."],
    ["How does project pricing work?", "Smaller services have published starting prices. Custom projects get a written proposal based on features, design, integrations, infrastructure and support. Domain, hosting, third-party subscriptions and payment gateway charges are separate."],
    ["Do you only offer affordable websites?", "No. Sam Tech Builds provides solutions for different business requirements and budgets, from affordable business websites to advanced custom applications, e-commerce platforms and enterprise solutions. Every project is quoted according to its scope and complexity."],
    ["Can you build a complete e-commerce platform?", "Yes. We develop e-commerce solutions with product catalogues, customer accounts, inventory, ordering, payment integrations and custom business workflows."],
    ["How long does a project take?", "It depends on scope. We give an estimated timeline in the blueprint before work starts, and tell you if anything changes."],
    ["Do you work with remote clients?", "Yes. We are based in Chennai and work with clients across India remotely, using chat, calls and shared files."]
  ]
};
