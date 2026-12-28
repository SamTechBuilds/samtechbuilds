/* Sam Tech Builds — service landing pages (one per search intent).
   ------------------------------------------------------------------
   `node scripts/build-seo-pages.mjs` turns each entry into /services/<slug>/index.html,
   builds the /services/ hub and adds every page to sitemap.xml.

   Rules for this file:
   - Every page must say something specific and true. No invented clients, reviews,
     ratings, statistics or guarantees (no "rank #1", no "guaranteed leads").
   - Prices: only the verified starting prices from config.js. Everything else is
     "custom quotation".
   - Proof links only to real work: the S. Ameer Ali case study, the live STB product
     demos, STB Apps and STB Labs.
   - `service` must be an option in the homepage enquiry form (config.js serviceTiers),
     so "Discuss your project" opens the form with it selected.
   ------------------------------------------------------------------ */
(function (root) {
  const CS = { label: "S. Ameer Ali — Royal Enfield spare parts", href: "/projects/ameer-ali/", kind: "Client case study" };
  const OP = { label: "OpsPulse MIS", href: "https://opspulsemis.netlify.app/", kind: "Live demo" };
  const CF = { label: "CentreFlow", href: "https://centreflow.netlify.app/", kind: "Live demo" };
  const SSP = { label: "SalesStockPilot", href: "https://salesstockpilot.netlify.app/", kind: "Live demo" };
  const DEMO = { label: "STB Industry Demo Platform", href: "https://stb-demo-five.vercel.app/", kind: "16 live demos" };
  const APPS = { label: "STB Apps", href: "https://apps.samtechbuilds.com/", kind: "Android apps" };

  const pages = [
    {
      slug: "website-development-chennai",
      service: "Business Website Development",
      nav: "Website development",
      title: "Website Development Company in Chennai | Sam Tech Builds",
      desc: "Website design and development in Chennai: fast, mobile-first business websites built to bring in enquiries. Business websites from ₹8,999.",
      kicker: "Website development · Chennai",
      h1: "Website development and design for Chennai businesses.",
      lead: "We design and build fast, mobile-first websites that explain what you do and make it easy for customers to call, enquire or visit. Built and supported by a Chennai team you can talk to directly.",
      intro: [
        "Most of your customers will see your website on a phone, often after searching for you on Google. So we start with the basics that win enquiries: a clear message in the first screen, pages that load quickly, and a call, WhatsApp or enquiry button that is always one tap away.",
        "Every site is custom-designed around your business rather than a reused theme, written in plain language, and set up with the search essentials: page titles, descriptions, structured data, a sitemap and Google Search Console. You own the domain, the hosting account and the code."
      ],
      builds: [
        ["Business websites", "Up to eight pages covering your services, about, work, FAQs and contact, with an enquiry form."],
        ["Landing pages", "A single focused page for a campaign, product or service, built to convert visitors."],
        ["Portfolio websites", "For professionals, studios and freelancers who sell on the strength of their work."],
        ["Website redesigns", "Rebuild an outdated or slow website without losing the pages Google already knows."],
        ["Custom web applications", "When the site needs logins, bookings, catalogues or a private admin area."],
        ["Local SEO setup", "Titles, structured data, Google Business Profile and Search Console from day one."]
      ],
      fit: ["Local shops, clinics, institutes and service businesses in Chennai", "Businesses whose current website is slow, dated or hard to update", "Teams that want enquiries by WhatsApp, phone or a form", "Owners who want to own their domain, hosting and code"],
      proof: { ...CS, text: "A responsive digital parts catalogue for a Chennai spare-parts shop: shop-by-model navigation, availability on every part and WhatsApp enquiries, on the client's own domain." },
      pricing: { items: [["Landing page", "From ₹4,499"], ["Portfolio website", "From ₹5,499"], ["Business website", "From ₹8,999"]], note: "Starting prices for the build. Domain, hosting and paid third-party services are separate. Larger sites and web applications are quoted on scope." },
      faqs: [
        ["How much does a business website cost in Chennai?", "Our business websites start from ₹8,999, landing pages from ₹4,499 and portfolio websites from ₹5,499. The final price depends on the number of pages, features and integrations, and is agreed in writing before work starts."],
        ["How long does it take to build a website?", "A landing page usually takes days, a business website a few weeks. You get an estimated timeline in the written scope, and we tell you if anything changes."],
        ["Will my website work on phones?", "Yes. Every site is designed for phones first, then tablets and desktops, and tested at each size before launch."],
        ["Do you help with Google search?", "Yes. Every website launches with page titles, descriptions, structured data, a sitemap and Google Search Console set up. We do not guarantee rankings, because nobody honestly can, but we build sites the way search engines expect."],
        ["Can you redesign my existing website?", "Yes. We can rebuild it on a faster foundation, keep or redirect your existing page addresses so search visibility is not lost, and move your content across."]
      ],
      related: ["ecommerce-website-development-chennai", "website-maintenance-services-chennai", "google-business-profile-setup-chennai", "software-development-company-chennai"]
    },
    {
      slug: "ecommerce-website-development-chennai",
      service: "E-commerce Development",
      nav: "E-commerce websites",
      title: "E-commerce Website Development in Chennai | Sam Tech Builds",
      desc: "E-commerce website development in Chennai: product catalogues, carts, ordering, payment gateway integration and admin panels for your business.",
      kicker: "E-commerce development · Chennai",
      h1: "E-commerce websites built around how your business sells.",
      lead: "Product catalogues, carts, ordering, payments and a simple admin area, designed for the way your customers actually buy, whether that is online checkout, WhatsApp orders or enquiry-first.",
      intro: [
        "Not every business needs a full online checkout on day one. A spare-parts dealer may sell best through WhatsApp after confirming stock; a boutique may want card and UPI payments; a distributor may need wholesale pricing behind a login. We start by understanding how you sell today, then build the store that fits.",
        "You get a catalogue that is easy to search and filter, product pages with clear prices and availability, and an admin area where your team adds products, updates stock and handles orders without calling a developer."
      ],
      builds: [
        ["Product catalogues", "Categories, filters, search and product pages with photos, prices and availability."],
        ["Cart and checkout", "Online payments through a payment gateway, or orders sent to you on WhatsApp."],
        ["Payment gateway integration", "Connect a payment provider for UPI, cards and net banking (gateway fees are separate)."],
        ["Admin and stock management", "Add products, set availability, manage orders and export data yourself."],
        ["Customer accounts", "Order history, saved addresses and repeat ordering for returning customers."],
        ["B2B and wholesale features", "Customer-specific pricing, bulk enquiries and order approval flows."]
      ],
      fit: ["Retailers moving a product range online", "Spare-parts and accessories dealers selling by model or part number", "Distributors and wholesalers taking repeat orders", "Brands that want their own store instead of only marketplaces"],
      proof: { ...CS, text: "A catalogue of genuine Royal Enfield parts with model compatibility, availability states and a cart that sends the complete order to the shop on WhatsApp." },
      proof2: { ...DEMO, text: "Explore demo storefronts and admin dashboards for retail, auto parts, wholesale and food ordering before you commit to a build." },
      pricing: { note: "E-commerce projects are quoted on scope: number of products, payment and delivery options, integrations and admin features. You get a written proposal before any work starts. Payment gateway charges, hosting and domain are separate." },
      faqs: [
        ["How much does an e-commerce website cost?", "It depends on the number of products, payment and delivery options, integrations and admin features. We give a written quotation after a short requirements discussion, with no obligation."],
        ["Can customers pay online?", "Yes. We integrate a payment gateway for UPI, cards and net banking. The gateway provider charges its own fees, which are separate from our build price."],
        ["Can orders come to WhatsApp instead?", "Yes. Many businesses in Chennai prefer to confirm stock and payment personally. We can build a cart that sends the full order to your WhatsApp, and add online payments later."],
        ["Will I be able to add products myself?", "Yes. Every store includes an admin area where your team adds and edits products, prices, photos and availability."]
      ],
      related: ["website-development-chennai", "inventory-management-software", "api-integration-services", "website-maintenance-services-chennai"]
    },
    {
      slug: "software-development-company-chennai",
      service: "Custom Business Applications",
      nav: "Custom business software",
      title: "Custom Software Development Company in Chennai | STB",
      desc: "Custom business software and web application development in Chennai: management systems, portals, dashboards and workflow tools for your business.",
      kicker: "Custom software development · Chennai",
      h1: "Custom business software, built around how you work.",
      lead: "Management systems, portals and internal tools for growing businesses, designed after we understand your workflow, not before. See three of our own products working live.",
      intro: [
        "Off-the-shelf software makes you change how you work. Custom software follows your process: your records, your approval steps, your reports. We map the workflow with you first, write a blueprint with screens, features and price, and only then start building.",
        "We build web applications that run in any browser, on phones and desktops, with secure logins and role-based access. Data lives in a proper database on accounts you own, and we stay on to support and improve the system after launch."
      ],
      builds: [
        ["Business management systems", "Records, tasks, payments and reports for one business process or the whole operation."],
        ["Custom web applications", "Browser-based tools with logins, roles and permissions for your team or customers."],
        ["Client and partner portals", "Private areas where customers or partners see orders, documents and status."],
        ["Admin dashboards", "One place to manage data, approve requests and see what needs attention."],
        ["Replacing spreadsheets", "Turn the Excel files your business runs on into a reliable multi-user system."],
        ["Integrations", "Connect payments, WhatsApp, Telegram, email and the tools you already use."]
      ],
      fit: ["Businesses outgrowing spreadsheets and notebooks", "Teams with a process no off-the-shelf tool fits", "Owners who need reports without chasing staff for updates", "Companies that want to own their software and data"],
      proof: { ...SSP, text: "Inventory and sales software: products, SKUs, stock movements, low-stock alerts, invoices and profit reports in one system." },
      proof2: { ...CF, text: "Education centre management: enquiries become admissions, with fees, receipts and batch-wise attendance in the same place." },
      pricing: { note: "Custom software is quoted on scope after a requirements discussion: features, users and roles, integrations, data migration and support. You get a written blueprint and price before development starts." },
      faqs: [
        ["What kind of software do you build?", "Web-based business applications: management systems, portals, admin dashboards, inventory and sales tools, education management and workflow tools. OpsPulse MIS, CentreFlow and SalesStockPilot are examples you can try live."],
        ["Do I own the software?", "Yes. We deploy on accounts you own (hosting, database and code repository), so the system and your data stay yours."],
        ["How do you price custom software?", "After a requirements discussion we write a blueprint with features, screens, timeline and price. Nothing is built until you agree to it."],
        ["Can you connect it to our existing tools?", "Usually, yes. If a tool has an API or can export data, we can connect it. We check feasibility before quoting."],
        ["Do you provide support after launch?", "Yes. Agreed post-launch support is part of every project, and you can choose an ongoing support plan for maintenance and improvements."]
      ],
      related: ["custom-crm-development", "business-automation-services-chennai", "business-dashboard-development", "api-integration-services"]
    },
    {
      slug: "custom-crm-development",
      service: "Custom Business Applications",
      nav: "Custom CRM development",
      title: "Custom CRM Development in India | Sam Tech Builds",
      desc: "Custom CRM development for Indian businesses: enquiries, follow-ups, customers, quotations and reports in one system, built around your sales process.",
      kicker: "Custom CRM development · India",
      h1: "A CRM that follows your sales process, not the other way round.",
      lead: "Track every enquiry from first contact to closed deal: follow-up reminders, customer history, quotations and reports, in a system built for how your team actually sells.",
      intro: [
        "Generic CRMs are built for generic sales teams. If your business takes enquiries on WhatsApp and the phone, follows up by calling, and closes with a quotation or a visit, a custom CRM can fit that exactly, without paying per-user fees for features you never use.",
        "We build CRMs as secure web applications your team uses on phones and laptops, with role-based access for owners, managers and staff. Enquiry sources, stages, reminders and reports are designed around your process."
      ],
      builds: [
        ["Enquiry and lead management", "Capture enquiries from your website, WhatsApp and calls, and assign them to staff."],
        ["Follow-up tracking", "Reminders, call notes and next steps so no enquiry is forgotten."],
        ["Customer records", "Contact details, history, purchases and documents in one profile."],
        ["Quotations and invoices", "Create quotations from the CRM and track which ones convert."],
        ["Sales pipeline and reports", "See enquiries by stage, source and staff member, and conversion rates."],
        ["Website and WhatsApp integration", "Website enquiries land in the CRM automatically, with notifications."]
      ],
      fit: ["Sales teams following up enquiries by phone and WhatsApp", "Education institutes tracking enquiries to admissions", "Service businesses sending quotations", "Owners who want to see conversion without asking for updates"],
      proof: { ...CF, text: "CentreFlow tracks student enquiries, follow-ups and enquiry-to-admission conversion, a CRM pattern built for education centres." },
      proof2: { ...SSP, text: "SalesStockPilot includes customer and supplier management alongside invoices and payment tracking." },
      pricing: { note: "CRM projects are quoted on scope: stages, roles, integrations (website forms, WhatsApp, email), reports and data migration from your current sheets. No per-user licence fees to us." },
      faqs: [
        ["Why build a custom CRM instead of using an existing one?", "If your process is simple and standard, an existing CRM may be enough, and we will say so. A custom CRM makes sense when you need your own stages and reports, Indian workflows like WhatsApp follow-ups, or you want to avoid per-user subscription costs."],
        ["Can website enquiries go straight into the CRM?", "Yes. Website forms can create a lead automatically and notify the right person."],
        ["Can we import our existing customer data?", "Yes. We can import customer and enquiry data from Excel or CSV, cleaning duplicates during the move."],
        ["Does it work on phones?", "Yes. The CRM runs in the browser and is designed for phones, so staff can update follow-ups on the go."]
      ],
      related: ["software-development-company-chennai", "business-automation-services-chennai", "student-management-software", "api-integration-services"]
    },
    {
      slug: "business-automation-services-chennai",
      service: "Workflow Automation",
      nav: "Business automation",
      title: "Business & Workflow Automation Services in Chennai | STB",
      desc: "Business and workflow automation in Chennai: automated reports, reminders, notifications and data hand-offs between your tools. From ₹4,999.",
      kicker: "Business automation · Chennai",
      h1: "Automate the work your team repeats every day.",
      lead: "Automated reports, reminders, notifications and data hand-offs between the tools you already use, so your team spends its time on customers, not copy-and-paste.",
      intro: [
        "Every business has jobs that repeat: compiling the same Excel report every Monday, sending payment reminders, copying website enquiries into a sheet, messaging the team when stock runs low. These are ideal for automation, because the steps are the same every time.",
        "We start by watching the process as it happens today, then automate the parts that are predictable and leave decisions with people. Automations are documented, monitored, and built on tools you own."
      ],
      builds: [
        ["Automated reports", "Excel and MIS reports generated on schedule from your data, ready in your inbox."],
        ["Reminders and notifications", "Payment, renewal and follow-up reminders by email, WhatsApp or Telegram."],
        ["Data hand-offs", "Move data between your website, sheets, CRM and accounting without retyping."],
        ["Excel and Python automation", "Clean, merge and process spreadsheets automatically."],
        ["Approval workflows", "Requests that route to the right person and record each decision."],
        ["Form-to-system automation", "Website and app forms that create records and alert your team instantly."]
      ],
      fit: ["Teams spending hours a week on the same reports", "Businesses that miss follow-ups and renewals", "Operations that copy data between systems by hand", "Owners who want a daily or weekly summary without asking"],
      proof: { ...OP, text: "OpsPulse imports existing CSV and Excel records, validates them, catches duplicates and produces management reports automatically." },
      proof2: { label: "This website's enquiry form", href: "/#contact", kind: "Working example", text: "Every enquiry on samtechbuilds.com is validated and delivered to our team instantly through a Telegram integration, with an email and WhatsApp fallback if it fails." },
      pricing: { items: [["Workflow automation", "From ₹4,999"]], note: "Starting price for automating one repetitive process. Larger automations across several systems are quoted on scope. Paid third-party services are separate." },
      faqs: [
        ["What can be automated?", "Anything that follows the same steps each time: reports, reminders, notifications, data entry between systems and file processing. If a step needs judgement, we keep a person in the loop."],
        ["How much does workflow automation cost?", "Automating one repetitive process starts from ₹4,999. Larger automations are quoted after we look at the process."],
        ["Can you automate our Excel reports?", "In most cases, yes. Share a sample report and the steps you follow, and we will tell you what is realistic."],
        ["What happens if an automation fails?", "Automations log what they do and alert someone when a step fails, so problems are noticed and fixed instead of silently missed."]
      ],
      related: ["business-dashboard-development", "software-development-company-chennai", "api-integration-services", "custom-crm-development"]
    },
    {
      slug: "business-dashboard-development",
      service: "MIS & Business Intelligence",
      nav: "Dashboards & MIS",
      title: "Business Dashboard & MIS Development | Sam Tech Builds",
      desc: "Business dashboard and MIS dashboard development: KPI dashboards, MIS reports and analytics built on your Excel files and systems. Excel dashboards from ₹2,999.",
      kicker: "Dashboards & MIS",
      h1: "Business dashboards and MIS reports you can act on.",
      lead: "KPI dashboards, MIS reports and analytics built on the Excel files and systems you already have, so you see what is happening in the business without waiting days for a report.",
      intro: [
        "Most businesses already have the data; it is just spread across spreadsheets, exports and people's inboxes. We bring it together, clean it, and present it as a dashboard that answers the questions you actually ask: what sold, what is late, which team is behind, where the money is.",
        "You can start with an Excel dashboard on your existing files, move to a web dashboard your whole team can open, or build reporting into a larger business system. We match the tool to the decision, not the other way round."
      ],
      builds: [
        ["Excel dashboards and MIS", "Data cleaning, summary dashboards, charts and filters on your existing Excel files."],
        ["Web-based KPI dashboards", "Live dashboards your team opens in a browser, with role-based access."],
        ["MIS reporting", "Weekly and monthly management reports, generated automatically."],
        ["SLA and performance analytics", "Turnaround time, SLA breaches and team or department performance."],
        ["Sales and inventory dashboards", "Sales trends, stock levels and margins in one view."],
        ["Data import and validation", "Import CSV and Excel with column mapping, error checks and duplicate detection."]
      ],
      fit: ["Managers waiting days for weekly reports", "Operations teams tracking SLAs and turnaround time", "Owners who want one view of sales, stock and cash", "Teams whose reports break when a spreadsheet changes"],
      proof: { ...OP, text: "Operational KPI dashboard with CSV and Excel imports, validation, duplicate detection, SLA analytics, department performance and exportable reports." },
      proof2: { label: "Ops Performance Tracker", href: "https://ituamdashboard.netlify.app/", kind: "STB Labs · Live demo", text: "Reads large daily spreadsheet logs to flag SLA breaches and track turnaround time." },
      pricing: { items: [["Excel dashboard / MIS", "From ₹2,999"], ["Standalone business dashboard", "From ₹5,999"], ["Dashboards inside a larger business application", "Custom quotation"], ["Enterprise analytics and reporting platforms", "Requirement-based quotation"]], note: "Starting prices depend on your data sources and the number of reports. Paid third-party services are separate." },
      faqs: [
        ["What is an MIS dashboard?", "A management information system (MIS) dashboard brings your operational data together and shows the key numbers, trends and exceptions managers need, instead of raw spreadsheets."],
        ["Can you build a dashboard on our existing Excel files?", "Yes. Excel dashboards start from ₹2,999 and work on the files you already use. We can later move them to a web dashboard if your team needs live access."],
        ["Excel dashboard or web dashboard: which do I need?", "Excel is ideal for a small team and periodic reports. A web dashboard suits several users, live data or access on phones. We will recommend the simpler option if it does the job."],
        ["Can the dashboard update automatically?", "Yes. Imports and reports can run on a schedule, so the dashboard stays current without manual work."]
      ],
      related: ["business-automation-services-chennai", "inventory-management-software", "software-development-company-chennai", "api-integration-services"]
    },
    {
      slug: "inventory-management-software",
      service: "Custom Business Applications",
      nav: "Inventory & sales software",
      title: "Inventory & Sales Management Software | SalesStockPilot",
      desc: "Inventory and retail stock management software: products, SKUs, stock movements, low-stock alerts, invoices and profit reports. Try it live.",
      kicker: "Inventory & sales management",
      h1: "Inventory and sales management software for shops and distributors.",
      lead: "Know what you have, what sold and what it earned. Products, stock movements, invoices and reports in one system, so every sale updates stock automatically.",
      intro: [
        "Small businesses lose money in the gap between sales and stock: items that run out unnoticed, stock that sits unsold, and invoices that never match the shelf. SalesStockPilot, our inventory and sales management system, closes that gap by recording every stock movement and connecting it to sales.",
        "We can tailor it to your business, or build inventory software from scratch for workflows like multiple godowns, batch and expiry tracking, purchase orders or wholesale pricing."
      ],
      builds: [
        ["Product and SKU management", "Products, variants, SKUs, prices and categories in one catalogue."],
        ["Stock movements", "Stock-in, stock-out and adjustments, with a full movement history."],
        ["Low-stock alerts", "See what needs reordering before it runs out."],
        ["Sales invoices", "Multi-item invoices with payment tracking and printing."],
        ["Suppliers and customers", "Supplier and customer records linked to purchases and sales."],
        ["Sales, inventory and profit reports", "What sold, what is left and what it earned, by period."]
      ],
      fit: ["Retail shops and showrooms", "Spare-parts and accessories dealers", "Small distributors and wholesalers", "Businesses tracking stock in Excel or notebooks today"],
      proof: { ...SSP, text: "Try the live demo: products and SKUs, stock movements, low-stock alerts, multi-item invoices and sales, inventory and profit reports." },
      proof2: { ...DEMO, text: "See industry demos for retail, wholesale, auto parts and manufacturing supply, each with a storefront and an admin dashboard." },
      pricing: { note: "Inventory software is quoted on scope: tailoring SalesStockPilot is faster than a ground-up build. Data migration from your current sheets can be included." },
      faqs: [
        ["Can I try the inventory software before buying?", "Yes. The SalesStockPilot demo is live and free to try in your browser, with sample data."],
        ["Can it be customised for my business?", "Yes. We can add features such as multiple locations, batch and expiry tracking, purchase orders, barcode workflows or wholesale pricing, or build a system from scratch."],
        ["Can it generate invoices?", "Yes. It creates multi-item sales invoices, tracks payments and prints invoices."],
        ["Can we import our current stock list?", "Yes. Products and stock can be imported from Excel or CSV during setup."]
      ],
      related: ["ecommerce-website-development-chennai", "business-dashboard-development", "software-development-company-chennai", "custom-crm-development"]
    },
    {
      slug: "student-management-software",
      service: "Custom Business Applications",
      nav: "Student management software",
      title: "Student & Admission Management Software | CentreFlow by STB",
      desc: "Student and admission management software for tuition centres and institutes: enquiries, admissions, fees, receipts and attendance. Try it live.",
      kicker: "Education management",
      h1: "Student and admission management software for education centres.",
      lead: "Enquiries, admissions, student records, fees and attendance in one application, built for tuition centres, coaching institutes and training academies.",
      intro: [
        "Education centres often run on notebooks and spreadsheets: one for enquiries, one for fees, one for attendance. Follow-ups slip, balances are hard to see, and parents get different answers from different staff. CentreFlow puts the whole student journey in one place.",
        "An enquiry becomes an admission with one step, the student profile keeps its history, and fees, receipts and attendance are always up to date. We can tailor it to your courses, batches and fee structures."
      ],
      builds: [
        ["Enquiry management", "Record enquiries with source, course interest and follow-up dates."],
        ["Admission management", "Convert an enquiry into an admission and track the conversion rate."],
        ["Student profiles", "Contact details, course, batch and activity history for every student."],
        ["Fee collection", "Fees with partial payments, outstanding balances and printable receipts."],
        ["Batch-wise attendance", "Mark attendance by batch and spot students who are falling behind."],
        ["Dashboard and reports", "Enquiries, admissions, fees collected and attendance at a glance, with CSV exports."]
      ],
      fit: ["Tuition and coaching centres", "Training institutes and academies", "Music, dance and skill-development schools", "Centres tracking students in spreadsheets today"],
      proof: { ...CF, text: "Try the live demo: enquiries, follow-ups, enquiry-to-admission conversion, fees with partial payments and receipts, and batch-wise attendance." },
      pricing: { note: "Tailoring CentreFlow to your courses, batches and fee structure is quoted on scope. Custom education platforms are quoted separately." },
      faqs: [
        ["Can I try the student management software first?", "Yes. The CentreFlow demo is live in your browser with sample data, so you can try enquiries, admissions, fees and attendance before talking to us."],
        ["Does it handle partial fee payments?", "Yes. It records partial payments, shows outstanding balances and prints fee receipts."],
        ["Can it track admissions from enquiries?", "Yes. Each enquiry can be followed up and converted into an admission, and the dashboard shows your enquiry-to-admission conversion."],
        ["Can it be customised for our institute?", "Yes. Courses, batches, fee plans, reports and branding can be tailored, and new features scoped and quoted."]
      ],
      related: ["custom-crm-development", "software-development-company-chennai", "business-dashboard-development", "android-app-development-chennai"]
    },
    {
      slug: "android-app-development-chennai",
      service: "Custom Mobile Applications",
      nav: "Android app development",
      title: "Android App Development in Chennai | Sam Tech Builds",
      desc: "Android app development in Chennai for businesses: field-team apps, customer apps and offline-first utility apps, built and published by Sam Tech Builds.",
      kicker: "Android app development · Chennai",
      h1: "Android apps for your team and your customers.",
      lead: "Business apps for staff in the field, customer apps that bring them back, and offline-first tools that work without a signal, designed and built in Chennai.",
      intro: [
        "In India most of your staff and customers are on Android. A focused app can put the right information in their hands: field staff updating jobs from site, customers checking orders, or a tool that works offline in a warehouse or on the road.",
        "We build Android apps with modern technology, test them on real devices, and can connect them to the same database as your website or business system, so everything stays in sync."
      ],
      builds: [
        ["Business and field-team apps", "Job updates, checklists, photos and signatures captured on site."],
        ["Customer apps", "Orders, bookings, status updates and notifications for your customers."],
        ["Offline-first apps", "Apps that keep working without a connection and sync later."],
        ["Companion apps", "An Android app that shares data with your website or business system."],
        ["Utility apps", "Focused single-purpose tools, like the free apps on STB Apps."],
        ["Release and updates", "Signed builds, app store or direct APK distribution, and ongoing updates."]
      ],
      fit: ["Teams working in the field or on the shop floor", "Businesses with repeat customers who order often", "Operations in places with patchy connectivity", "Companies extending an existing web system to mobile"],
      proof: { ...APPS, text: "Our own Android apps, UnitWise, BillBuddy and PaperLens (completed, release verification pending) and StashMap (in development): offline, no ads, in English and Tamil." },
      pricing: { note: "Android apps are quoted on scope: screens, offline needs, integrations and how the app is distributed." },
      faqs: [
        ["Do you build Android apps for businesses?", "Yes: field-team apps, customer apps, offline-first tools and companion apps that connect to your website or business system."],
        ["Can the app work offline?", "Yes. We can design the app to work without a connection and sync data when it is back online."],
        ["Can the app connect to our website or system?", "Yes. The app can share one database with your website or business application, so data stays consistent."],
        ["Do you build iPhone apps too?", "Our focus is Android and web applications, which also run on iPhones in the browser. Tell us your needs and we will recommend the right approach."]
      ],
      related: ["software-development-company-chennai", "api-integration-services", "student-management-software", "website-development-chennai"]
    },
    {
      slug: "api-integration-services",
      service: "API & Third-Party Integrations",
      nav: "API integrations",
      title: "API Integration Services in India | Sam Tech Builds",
      desc: "API and third-party integration services in India: connect payment gateways, WhatsApp, Telegram, email, CRMs and your business tools.",
      kicker: "API & third-party integrations · India",
      h1: "Connect your systems so data moves on its own.",
      lead: "Payment gateways, WhatsApp, Telegram, email, CRMs and business tools, connected to your website and software so information flows without retyping.",
      intro: [
        "When systems don't talk to each other, people become the integration: copying orders into a sheet, forwarding enquiries, re-entering invoices. API integrations remove that manual step, reduce errors and make information available the moment it is created.",
        "We check what each system supports before quoting, build integrations with error handling and logging, and keep access keys secure on the server, never in the browser."
      ],
      builds: [
        ["Payment gateway integration", "Accept UPI, cards and net banking on your website or app."],
        ["WhatsApp and Telegram", "Notifications, order messages and enquiry alerts to the right person."],
        ["Website-to-system integrations", "Forms that create leads, orders or tickets in your business software."],
        ["Accounting and spreadsheet sync", "Push sales, invoices or data into sheets and accounting tools."],
        ["Third-party APIs", "Shipping, SMS, maps, email and other service integrations."],
        ["Custom APIs", "An API for your own system, so partners and apps can connect securely."]
      ],
      fit: ["Businesses retyping data between systems", "Stores adding online payments", "Teams that want instant alerts for new orders or enquiries", "Companies connecting a new app to existing software"],
      proof: { label: "This website's enquiry integration", href: "/#contact", kind: "Working example", text: "Enquiries on samtechbuilds.com are validated on the server and delivered to our team through the Telegram API, with secrets kept on the server and an email and WhatsApp fallback." },
      proof2: { ...CS, text: "A cart that hands the complete parts order to the shop's WhatsApp with one tap." },
      pricing: { note: "Integrations are quoted on scope after we check each system's API. Third-party and payment gateway charges are separate." },
      faqs: [
        ["Which systems can you integrate?", "Most systems with an API or data export: payment gateways, WhatsApp, Telegram, email, spreadsheets, CRMs, shipping and SMS providers. We confirm feasibility before quoting."],
        ["Is it secure?", "Yes. API keys and secrets stay on the server, never in the website's code, and integrations validate the data they receive."],
        ["Can you add payments to my existing website?", "Usually, yes, depending on how the site is built. We review it and recommend the simplest safe option."],
        ["What happens if an integration fails?", "Integrations log errors and can alert your team, and important flows get a fallback so nothing is silently lost."]
      ],
      related: ["business-automation-services-chennai", "software-development-company-chennai", "ecommerce-website-development-chennai", "custom-crm-development"]
    },
    {
      slug: "google-business-profile-setup-chennai",
      service: "Google Business Profile Setup & Optimisation",
      nav: "Google Business Profile",
      title: "Google Business Profile Setup in Chennai | From ₹999 | STB",
      desc: "Google Business Profile setup and optimisation in Chennai from ₹999: accurate details, categories, services, photos and hours for local customers.",
      kicker: "Google Business Profile · Chennai",
      h1: "Google Business Profile setup and optimisation in Chennai.",
      lead: "When someone in Chennai searches for what you do, your Google Business Profile is often the first thing they see. We set it up properly, so it is complete, accurate and ready for customers to call, visit or message.",
      intro: [
        "A complete Google Business Profile helps you appear in Google Maps and local search results. It shows your hours, location, photos, services and reviews, and lets customers call or get directions in one tap.",
        "We set up a new profile or clean up an existing one: the right categories, a clear description, services and products, photos, hours and links to your website and WhatsApp. Google requires the business owner to complete verification, and we guide you through it."
      ],
      builds: [
        ["New profile setup", "Create the profile with accurate name, address or service area, phone and hours."],
        ["Categories and services", "Choose the right primary and secondary categories and list your services."],
        ["Description and photos", "A clear business description and a set of good photos."],
        ["Website and WhatsApp links", "Connect the profile to your website, booking or WhatsApp."],
        ["Verification guidance", "Step-by-step help with Google's verification, which you complete as the owner."],
        ["Review link and tips", "A direct review link to share with customers, and how to respond to reviews."]
      ],
      fit: ["Shops, clinics, institutes and service businesses in Chennai", "Businesses that do not appear on Google Maps yet", "Profiles with wrong hours, old photos or missing services", "Businesses opening a new location"],
      pricing: { items: [["Google Business Profile setup", "From ₹999"]], note: "Starting price for setting up or optimising one profile. We do not buy or write reviews, and we cannot guarantee rankings in Maps or search." },
      faqs: [
        ["How much does Google Business Profile setup cost?", "Setup or optimisation of one profile starts from ₹999."],
        ["Will this get me to the top of Google Maps?", "No one can honestly guarantee a ranking. A complete, accurate profile with real reviews and a good website gives you the best chance of appearing for local searches."],
        ["Who does the verification?", "Google sends verification to the business owner, so you complete it. We guide you through each step."],
        ["Can you get us reviews?", "We give you a direct review link and tips for asking happy customers. We never create or buy reviews, which is against Google's rules."]
      ],
      related: ["website-development-chennai", "website-maintenance-services-chennai", "ecommerce-website-development-chennai", "business-automation-services-chennai"]
    },
    {
      slug: "website-maintenance-services-chennai",
      service: "Website Maintenance (monthly)",
      nav: "Website maintenance",
      title: "Website Maintenance Services in Chennai | From ₹999/month",
      desc: "Website maintenance in Chennai from ₹999/month: updates, fixes, backups, security and speed checks, plus one-off maintenance and support.",
      kicker: "Website maintenance · Chennai",
      h1: "Website maintenance and support, so your site keeps working.",
      lead: "Updates, fixes, content changes, backups, security and speed checks, on a monthly plan or as a one-off job when something needs attention.",
      intro: [
        "A website is not finished at launch. Content goes out of date, forms break after an update, certificates expire and pages slow down. Regular maintenance catches these problems before your customers do.",
        "Choose a monthly plan for continuous care, or a one-off job for a specific fix. We maintain sites we built and sites built by others, after a quick review of how yours is set up."
      ],
      builds: [
        ["Content updates", "New products, prices, photos, offers and pages, done for you."],
        ["Fixes and technical support", "Broken forms, layout problems, errors and domain or email issues."],
        ["Backups", "Scheduled backups of your site and data, with tested restores."],
        ["Security maintenance", "Updates, HTTPS certificate checks and security reviews."],
        ["Performance monitoring", "Uptime and speed checks, so slowdowns are fixed early."],
        ["SEO monitoring", "Search Console checks for indexing errors and broken pages."]
      ],
      fit: ["Businesses without an in-house developer", "Sites that need regular product or price updates", "Owners worried about security, backups or downtime", "Websites built by someone who is no longer available"],
      proof: { ...CS, text: "Delivered on the client's own accounts with post-launch support from STB, including updates and technical help." },
      pricing: { items: [["Website maintenance plan", "From ₹999/month"], ["Website speed audit", "From ₹799"], ["Basic SEO audit", "From ₹999"]], note: "What each plan covers is agreed in writing. Larger changes and new features are quoted separately. Hosting and domain renewals are separate." },
      faqs: [
        ["How much does website maintenance cost?", "Monthly maintenance starts from ₹999/month. One-off fixes are quoted per job."],
        ["Do you maintain websites built by other developers?", "Yes, after a short review of how the site is built and hosted. We tell you upfront if anything needs fixing first."],
        ["What is the difference between one-off and monthly maintenance?", "One-off maintenance covers a specific update or fix. A monthly plan covers regular updates, checks, backups and support every month."],
        ["Do you include backups?", "Yes. Monthly plans can include scheduled backups and tested restores."],
        ["My website is down or showing errors. Can you help?", "Yes. Send us the website address and what you are seeing. We investigate as a one-off support job, tell you the cause and the fix, and confirm the cost before making changes."]
      ],
      related: ["website-development-chennai", "google-business-profile-setup-chennai", "ecommerce-website-development-chennai", "api-integration-services"]
    }
    ,{
      slug: "affordable-website-development-chennai",
      service: "Business Website Development",
      nav: "Affordable websites",
      title: "Affordable Website Development in Chennai | From ₹4,499",
      desc: "Budget-friendly website development in Chennai for small businesses: landing pages from ₹4,499, business websites from ₹8,999. Clear prices, no lock-in.",
      kicker: "Affordable websites · Chennai",
      h1: "Affordable, professional websites for small businesses.",
      lead: "A budget-friendly website does not have to look cheap. Clear starting prices, a fixed written scope, and a fast, mobile-first site you own, built by a Chennai team.",
      intro: [
        "Small businesses and startups need a website that works without a big agency budget. We keep costs down by agreeing a clear scope before we start, building only what you need now, and setting the site up on your own accounts so there are no ongoing licence fees to us.",
        "Affordable does not mean basic. Every site is designed for phones first, loads quickly, has a clear call, WhatsApp or enquiry button, and launches with the search essentials set up. When your business grows, the same site can grow with it."
      ],
      builds: [
        ["Landing page", "One focused, responsive page with an enquiry form. From ₹4,499."],
        ["Portfolio website", "Up to five pages to show your work. From ₹5,499."],
        ["Business website", "Up to eight pages with enquiry integration and basic SEO. From ₹8,999."],
        ["WhatsApp and call buttons", "Customers reach you in one tap from any page."],
        ["Search essentials included", "Titles, descriptions, structured data and a sitemap from day one."],
        ["Room to grow", "Add pages, a catalogue or online ordering later without starting again."]
      ],
      fit: ["Small businesses getting their first website", "Startups that need to look credible quickly", "Shops, clinics, tutors and service providers in Chennai", "Owners replacing a free website builder or an outdated site"],
      proof: { ...CS, text: "A Chennai spare-parts shop's catalogue website: shop-by-model navigation, availability on every part and WhatsApp enquiries, on the client's own domain." },
      pricing: { items: [["Landing page", "From ₹4,499"], ["Portfolio website", "From ₹5,499"], ["Business website", "From ₹8,999"], ["Website maintenance", "From ₹999/month"]], note: "Starting prices for the build, agreed in a written scope. Domain and hosting are paid directly to the provider and are separate. You own the domain, hosting account and code." },
      faqs: [
        ["What is the most affordable way to get a business website?", "For most small businesses, a well-built landing page (from ₹4,499) or a compact business website (from ₹8,999) is enough to start. We will recommend the smallest option that does the job."],
        ["Are there hidden costs?", "No. The build price is agreed in writing before work starts. Domain and hosting are paid to the provider in your name, and anything extra is quoted before we do it."],
        ["Will a budget website look professional?", "Yes. Every site is custom-designed, mobile-first and fast. We save cost on scope, not on quality."],
        ["Can I upgrade later?", "Yes. You can add pages, a product catalogue, online ordering or a booking system later without rebuilding from scratch."],
        ["Do I need to pay every month?", "Only if you want ongoing help. Monthly maintenance is optional and starts from ₹999/month; otherwise you just renew your domain and hosting."]
      ],
      related: ["website-development-chennai", "quick-digital-services", "website-maintenance-services-chennai", "ecommerce-website-development-chennai"]
    },
    {
      slug: "quick-digital-services",
      service: "Technical Website Support",
      nav: "Quick digital services",
      title: "Quick Digital Services for Small Businesses | From ₹799",
      desc: "Quick, fixed-price digital services: SEO audit from ₹999, Google Business Profile from ₹999, speed audit from ₹799, business email, analytics and website fixes.",
      kicker: "Quick digital services",
      h1: "Quick digital services with clear starting prices.",
      lead: "Small, fixed-scope jobs that make a real difference: an SEO audit, a proper Google Business Profile, a faster website, business email on your domain or a fix for something that is broken.",
      intro: [
        "Not every improvement needs a big project. Many businesses lose customers to small problems: a listing with the wrong hours, a slow homepage, a contact form that stopped working, or an email address on a free provider. Each of these is a quick, fixed-scope job.",
        "You tell us what you need, we confirm the scope and price, and the job is usually done within days. If we find something bigger along the way, we tell you and quote it separately; nothing extra happens without your approval."
      ],
      builds: [
        ["SEO audit & optimisation", "Find what holds your site back in search and fix the essentials. Audit from ₹999."],
        ["Google Business Profile", "Set up or optimise your listing for local customers. From ₹999."],
        ["Website speed optimisation", "Measure load times and fix the slow parts. Speed audit from ₹799."],
        ["Business email setup", "Email on your own domain, with the DNS records done correctly."],
        ["Analytics & Search Console", "See where visitors come from and how Google shows your site."],
        ["Fixes and technical support", "Broken forms, errors, domain and SSL issues, sorted as one-off jobs."]
      ],
      fit: ["Businesses with a website that needs a tune-up", "Owners who want a quick win before a bigger project", "Shops and service businesses new to Google search", "Anyone with one specific problem to fix"],
      pricing: { items: [["Basic SEO audit", "From ₹999"], ["Google Business Profile setup", "From ₹999"], ["Website speed audit", "From ₹799"], ["Website maintenance", "From ₹999/month"]], note: "Starting prices for fixed-scope jobs. Audits report what to fix; carrying out fixes beyond the agreed scope is quoted separately. We do not guarantee search rankings, traffic or leads." },
      faqs: [
        ["How quickly can you do these jobs?", "Most quick services are completed within a few days of confirming the scope. We give you a date before we start."],
        ["What does the ₹999 SEO audit include?", "A review of technical SEO, on-page basics and quick wins, delivered as a prioritised list of what to fix. Fixes can be done by us as a separate quote, or by your own developer."],
        ["Can you fix a website you did not build?", "Usually, yes. We review how it is built and hosted first, then confirm the fix and the price."],
        ["Do you offer these in Chennai only?", "We are based in Chennai, and quick services are done remotely, so we work with businesses anywhere in India."]
      ],
      related: ["seo-services-chennai", "google-business-profile-setup-chennai", "website-maintenance-services-chennai", "affordable-website-development-chennai"]
    },
    {
      slug: "seo-services-chennai",
      service: "SEO Audit & Optimisation",
      nav: "SEO services",
      title: "SEO Services in Chennai | SEO Audit from ₹999 | STB",
      desc: "SEO services in Chennai: SEO audits from ₹999, on-page optimisation, local SEO, Google Business Profile, Search Console setup and monthly monitoring.",
      kicker: "SEO services · Chennai",
      h1: "SEO services that fix what holds your website back.",
      lead: "Honest, practical SEO for small businesses: find the technical and on-page problems, fix the essentials, set up local search properly and keep an eye on it every month.",
      intro: [
        "Most small business websites are not held back by a lack of tricks; they are held back by basics. Pages with no clear titles, slow loading on phones, missing local details, no sitemap, or a Google Business Profile that is incomplete. Fixing these is the foundation every other SEO effort depends on.",
        "We start with an audit that shows exactly what to fix, in order of impact. Then we can make the fixes, set up Google Search Console and your Business Profile, and monitor the results monthly. We report what changed and what we found, and we never promise a ranking."
      ],
      builds: [
        ["SEO audit", "Technical and on-page review with a prioritised fix list. From ₹999."],
        ["On-page optimisation", "Titles, descriptions, headings, internal links and content structure."],
        ["Technical SEO", "Speed, mobile layout, sitemaps, indexing and structured data."],
        ["Local SEO", "Google Business Profile, consistent business details and local pages."],
        ["Search Console setup", "Verify your site, submit the sitemap and fix indexing problems."],
        ["Monthly SEO monitoring", "Track indexing, search errors and performance, and act on changes."]
      ],
      fit: ["Businesses whose website does not appear on Google", "Sites that lost traffic after a redesign", "Local businesses that want to show up in Chennai searches", "Owners who want clear reports, not jargon"],
      proof: { label: "samtechbuilds.com", href: "/services/", kind: "Our own site", text: "This website uses the same approach: clear service pages, structured data, a sitemap and Search Console, all set up and monitored by us." },
      pricing: { items: [["Basic SEO audit", "From ₹999"], ["Google Business Profile setup", "From ₹999"], ["Website speed audit", "From ₹799"], ["SEO monitoring", "Monthly, quoted on scope"]], note: "Starting prices. Fixes beyond the audit's agreed scope are quoted separately. We do not guarantee search rankings, traffic or leads; nobody honestly can." },
      faqs: [
        ["How much do SEO services cost in Chennai?", "Our SEO audit starts from ₹999 and a Google Business Profile setup from ₹999. Ongoing monitoring and larger optimisation work are quoted on scope."],
        ["Can you guarantee first-page rankings?", "No, and you should be careful of anyone who does. We fix the problems that stop your site ranking, set up local search properly and report honestly on what changes."],
        ["How long does SEO take to show results?", "Technical fixes are picked up as Google re-crawls your site, usually within weeks. Rankings for competitive searches can take several months and depend on your market."],
        ["Do you do local SEO for Chennai businesses?", "Yes. Local SEO, including your Google Business Profile and consistent business details, is often the biggest win for businesses serving Chennai customers."]
      ],
      related: ["quick-digital-services", "google-business-profile-setup-chennai", "website-development-chennai", "website-maintenance-services-chennai"]
    }
  ];

  const hub = {
    title: "Services | Websites, Software & Automation in Chennai | STB",
    desc: "Website development, e-commerce, custom software, CRM, automation, MIS dashboards, Android apps, integrations and maintenance from Sam Tech Builds, Chennai.",
    h1: "Services for businesses that want to work smarter.",
    lead: "Websites, business software, automation and ongoing support from one Chennai team. Choose a service to see what we build, real examples, starting prices and answers to common questions."
  };

  if (typeof module !== "undefined" && module.exports) module.exports = { pages, hub };
  else root.STB_SEO = { pages, hub };
})(this);
