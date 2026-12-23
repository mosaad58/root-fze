export const company = {
  "name": "ROOT FZE",
  "domain": "rootae.com",
  "email": "info@rootae.com",
  "address": "WS13-A12, JAFZA",
  "city": "Dubai, UAE",
  "logo": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/ROOT_Logo_Print_bee052ea.jpg"
};
export type Sector = {slug:string;nav:string;title:string;subtitle:string;description:string;image:string;brands:string[];offerings:[string,string][];process:[string,string][];ideal:string;related:string[]};
export const brandLogos: Record<string,string> = {
  "Dell": "https://upload.wikimedia.org/wikipedia/commons/5/56/Dell_Technologies_logo.svg",
  "HP": "https://upload.wikimedia.org/wikipedia/commons/6/6f/HP_logo_630x630.png",
  "Lenovo": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Lenovo_%282015%29.svg",
  "ASUS": "https://upload.wikimedia.org/wikipedia/commons/8/86/Asus_blue_logo.svg",
  "Cisco": "https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg",
  "Hikvision": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Hikvision_logo.svg",
  "Dahua": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Dahua_Technology_logo.svg",
  "Ubiquiti": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Ubiquiti_Logo_2023.svg",
  "Fortinet": "https://upload.wikimedia.org/wikipedia/commons/6/62/Fortinet_logo.svg",
  "Meraki": "https://logo-index.com/wp-content/uploads/2026/05/cisco-meraki.svg",
  "Microsoft": "https://upload.wikimedia.org/wikipedia/commons/2/25/Microsoft_icon.svg",
  "Adobe": "https://upload.wikimedia.org/wikipedia/commons/9/90/Adobe_Corporate_wordmark.svg",
  "Oracle": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Oracle_Logo.svg",
  "Autodesk": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Autodesk_Logo.svg",
  "ESET": "https://upload.wikimedia.org/wikipedia/commons/f/f0/ESET_logo.svg"
};
export const pages: Sector[] = [
  {
    "slug": "procurement",
    "nav": "Trading & Sourcing",
    "title": "International Trading & Sourcing",
    "subtitle": "International product supply, from requirements to commercial agreement.",
    "description": "ROOT FZE trades and supplies products to resellers, distributors and businesses. We source products through our supplier network, evaluate commercial options and provide quotations based on specifications, availability and agreed supply terms.",
    "image": "/images/contracts.jpg",
    "brands": [
      "Dell",
      "HP",
      "Lenovo",
      "Cisco",
      "Microsoft",
      "ASUS"
    ],
    "offerings": [
      [
        "International product trading",
        "Supply products for business customers, including product research, sourcing and quotations based on their requirements."
      ],
      [
        "Supplier sourcing",
        "Identify suitable manufacturers, distributors and wholesalers for products in our trading portfolio."
      ],
      [
        "Product quotations",
        "Prepare commercial offers based on specifications, availability, warranty, order quantity and lead times."
      ],
      [
        "Commercial terms",
        "Discuss pricing, quantities, lead times and after-sales terms for product supply."
      ],
      [
        "Product documentation",
        "Review available product specifications, documentation and commercial conditions for the proposed supply."
      ],
      [
        "Recurring orders",
        "Discuss multi-item requirements, alternative products and recurring supply arrangements."
      ]
    ],
    "process": [
      [
        "Define the requirement",
        "Share item numbers, quantities, acceptable alternatives, target market and budget."
      ],
      [
        "Source products",
        "Evaluate available products and suitable supply channels."
      ],
      [
        "Agree commercial terms",
        "Review our product offer and agree the scope and supply conditions."
      ],
      [
        "Confirm the order",
        "Confirm agreed products, quantities and commercial documentation."
      ]
    ],
    "ideal": "Wholesale distributors, technology resellers and businesses seeking an international trading and supply partner.",
    "related": [
      "contracts-agencies",
      "hardware",
      "software"
    ]
  },
  {
    "slug": "contracts-agencies",
    "nav": "Commercial Relationships",
    "title": "Commercial Relationships & Distribution",
    "subtitle": "Develop trading relationships and access new markets.",
    "description": "ROOT FZE works with manufacturers, distributors and business customers to explore product supply, distribution arrangements and cross-border trading opportunities. Commercial relationships are subject to mutually agreed terms and appropriate review.",
    "image": "/images/contracts.jpg",
    "brands": [
      "Dell",
      "HP",
      "Lenovo",
      "Cisco",
      "Microsoft",
      "Adobe"
    ],
    "offerings": [
      [
        "Trading agreements",
        "Discuss product scope, order quantities, responsibilities and commercial terms for supply arrangements."
      ],
      [
        "Commercial opportunities",
        "Explore brands, markets and potential trading relationships."
      ],
      [
        "Distribution arrangements",
        "Explore territory, channels, product portfolios, volume requirements and distribution opportunities."
      ],
      [
        "Manufacturer relationships",
        "Develop commercial relationships with manufacturers, suppliers and distributors."
      ],
      [
        "Market research",
        "Assess distribution channels, product demand and relevant commercial conditions."
      ],
      [
        "Renewals and commercial reviews",
        "Discuss updated terms and renewal options for existing trading relationships."
      ]
    ],
    "process": [
      [
        "Define the opportunity",
        "Clarify products, market, territory and potential trading relationship."
      ],
      [
        "Identify counterparties",
        "Explore relevant suppliers and trading partners."
      ],
      [
        "Discuss commercial terms",
        "Discuss product availability, requirements and commercial proposals."
      ],
      [
        "Agree the arrangement",
        "Confirm the mutually agreed terms for the commercial relationship."
      ]
    ],
    "ideal": "Manufacturers, distributors, resellers and businesses seeking product supply and commercial trading relationships.",
    "related": [
      "procurement",
      "hardware",
      "software"
    ]
  },
  {
    "slug": "hardware",
    "nav": "Hardware Trading",
    "title": "Technology Hardware Trading",
    "subtitle": "Computing, networking and security equipment for business.",
    "description": "A B2B technology trading offering covering enterprise and consumer IT hardware, computer components, network infrastructure and commercial security equipment. We supply suitable products based on quantity, configuration, compatibility, availability and commercial terms.",
    "image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/products_electronics-YGPWvywPjC3sNEzgBcpdsv.webp",
    "brands": [
      "Dell",
      "HP",
      "Lenovo",
      "ASUS",
      "Cisco",
      "Ubiquiti",
      "Hikvision",
      "Dahua",
      "Fortinet",
      "Meraki"
    ],
    "offerings": [
      [
        "Computers and workstations",
        "Business desktops, notebooks, workstations, all-in-one computers and suitable configurations for corporate fleets."
      ],
      [
        "Components and peripherals",
        "Processors, motherboards, memory, storage, displays, printers and input devices for resellers and business buyers."
      ],
      [
        "Enterprise IT",
        "Servers, storage and related infrastructure components based on project requirements."
      ],
      [
        "Networking equipment",
        "Switches, routers, wireless access points, structured connectivity and enterprise firewall appliances."
      ],
      [
        "Commercial security",
        "IP cameras, recording devices, access-control equipment and related accessories for legitimate site protection."
      ],
      [
        "Wholesale supply",
        "Product quotations, alternative models, batch supply and recurring business orders."
      ]
    ],
    "process": [
      [
        "Build the specification",
        "Gather model numbers, configurations, quantities and preferred brands."
      ],
      [
        "Check availability",
        "Compare product options, channel availability and warranty conditions."
      ],
      [
        "Evaluate commercial offer",
        "Confirm equivalent specifications and commercial terms before approval."
      ],
      [
        "Confirm the order",
        "Confirm the agreed product supply and commercial terms."
      ]
    ],
    "ideal": "IT resellers, system integrators, distributors, corporate IT departments and project procurement teams.",
    "related": [
      "computers",
      "networking",
      "surveillance",
      "software"
    ]
  },
  {
    "slug": "computers",
    "nav": "Computers & Components",
    "title": "Computers, Components & Peripherals",
    "subtitle": "Reliable sourcing for IT resellers and corporate purchasing.",
    "description": "From individual business workstations to bulk technology requirements, ROOT FZE helps identify appropriate computer hardware, components and peripherals. We work with specifications, model numbers and purchasing requirements so buyers can compare like-for-like offers.",
    "image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/products_electronics-YGPWvywPjC3sNEzgBcpdsv.webp",
    "brands": [
      "Dell",
      "HP",
      "Lenovo",
      "ASUS"
    ],
    "offerings": [
      [
        "Desktops and notebooks",
        "Business PCs, laptops, all-in-one systems and performance workstations across common configurations."
      ],
      [
        "Processors and motherboards",
        "Desktop and workstation component sourcing based on performance, platform and compatibility."
      ],
      [
        "Memory and storage",
        "RAM, SSDs, hard drives and storage upgrades, specified by capacity, interface, form factor and workload."
      ],
      [
        "Displays and peripherals",
        "Monitors, keyboards, mice, headsets, docking stations and accessories for modern workspaces."
      ],
      [
        "Printers and imaging",
        "Office printers, scanners and multifunction equipment, subject to the required duty cycle and supplies availability."
      ],
      [
        "Servers and enterprise systems",
        "Rack and tower systems, enterprise storage and complementary hardware according to defined project requirements."
      ]
    ],
    "process": [
      [
        "Share the bill of materials",
        "Provide SKU, quantity, configuration and target use."
      ],
      [
        "Check compatibility",
        "Review specifications and suitable alternatives with your technical team."
      ],
      [
        "Compare supply options",
        "Assess pricing, warranty, lead times and available quantities."
      ],
      [
        "Confirm the order",
        "Confirm selected items and agreed supply conditions."
      ]
    ],
    "ideal": "Computer wholesalers, retail chains, system builders, enterprise IT teams and education or office purchasing departments.",
    "related": [
      "hardware",
      "networking",
      "software"
    ]
  },
  {
    "slug": "networking",
    "nav": "Networking",
    "title": "Networking & IT Infrastructure",
    "subtitle": "Build connected, scalable commercial environments.",
    "description": "We source networking and connectivity products for business, campus and commercial project needs. Product selection focuses on compatibility, required capacity, support terms and the planned infrastructure—not simply the lowest purchase price.",
    "image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/products_networking-7zwVtrf3XVWijYFSUgf7np.webp",
    "brands": [
      "Cisco",
      "Ubiquiti",
      "Fortinet",
      "Meraki",
      "Dell",
      "HP"
    ],
    "offerings": [
      [
        "Switches and routing",
        "Managed and unmanaged switches, routers, uplinks, PoE options and enterprise network equipment."
      ],
      [
        "Wireless infrastructure",
        "Indoor and outdoor access points, wireless controllers and business Wi-Fi equipment."
      ],
      [
        "Network security appliances",
        "Firewall, secure gateway and related enterprise network protection products for authorized environments."
      ],
      [
        "Structured connectivity",
        "Cabling, fiber modules, patch panels, racks and related network accessories."
      ],
      [
        "Cloud-managed networking",
        "Commercial sourcing for compatible cloud-managed devices and required licensing options."
      ],
      [
        "Infrastructure projects",
        "Prepare purchasing lists for offices, warehouses and multisite business environments in coordination with qualified technical teams."
      ]
    ],
    "process": [
      [
        "Understand the network",
        "Share expected users, devices, location types, performance and integration requirements."
      ],
      [
        "Define equipment",
        "Review required port counts, speeds, PoE and compatibility with your technical team."
      ],
      [
        "Compare commercial options",
        "Evaluate model availability, support, licensing and warranty terms."
      ],
      [
        "Confirm supply",
        "Confirm agreed equipment, quantities and product supply terms."
      ]
    ],
    "ideal": "System integrators, network equipment resellers, corporate IT and infrastructure purchasing teams.",
    "related": [
      "hardware",
      "computers",
      "surveillance",
      "software"
    ]
  },
  {
    "slug": "surveillance",
    "nav": "Security & CCTV",
    "title": "Security & CCTV Systems",
    "subtitle": "Commercial monitoring and access-control technology.",
    "description": "ROOT FZE trades and supplies professional security equipment for authorized commercial environments, including offices, warehouses, retail locations and business facilities. We help identify suitable system components according to technical specifications and applicable privacy requirements.",
    "image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/products_cameras-SacuScsFWwoCTc5vGRchYP.webp",
    "brands": [
      "Hikvision",
      "Dahua",
      "Ubiquiti",
      "Cisco"
    ],
    "offerings": [
      [
        "IP and CCTV cameras",
        "Network, dome, bullet and suitable commercial camera types based on site requirements."
      ],
      [
        "Video recording equipment",
        "NVR and DVR systems, compatible storage capacity and recording accessories."
      ],
      [
        "Access control",
        "Door controllers, readers and related access-management equipment for legitimate commercial facilities."
      ],
      [
        "Network and PoE equipment",
        "Compatible power-over-Ethernet switches, network connections and required accessories."
      ],
      [
        "Commercial security projects",
        "Coordinate equipment bills of materials with licensed installers or the client's qualified technical team."
      ],
      [
        "System upgrades",
        "Research compatible replacements, expansion components and sourcing alternatives for existing systems."
      ]
    ],
    "process": [
      [
        "Define project scope",
        "Provide required camera types, site conditions, recording capacity and integration needs."
      ],
      [
        "Review technical fit",
        "Confirm compatibility and equipment requirements with the project team."
      ],
      [
        "Compare vendors",
        "Review specifications, support, pricing and availability."
      ],
      [
        "Confirm equipment order",
        "Confirm agreed components and product supply terms."
      ]
    ],
    "ideal": "Security integrators, commercial property operators, wholesale dealers and business facilities with authorized monitoring requirements.",
    "related": [
      "hardware",
      "networking",
      "computers"
    ]
  },
  {
    "slug": "software",
    "nav": "Software & Licensing",
    "title": "Software & Digital Solutions",
    "subtitle": "Source the right software and licensing programs for your organization.",
    "description": "We help businesses obtain software products, subscriptions and licensing quotations suited to their users, devices and business requirements. Our approach prioritizes correct license types, eligible distribution channels, renewal terms and transparent commercial comparison.",
    "image": "/images/software.jpg",
    "brands": [
      "Microsoft",
      "Adobe",
      "Oracle",
      "Autodesk",
      "ESET",
      "Fortinet"
    ],
    "offerings": [
      [
        "Productivity and collaboration",
        "Business productivity suites, office applications, email and collaboration subscriptions, subject to eligibility."
      ],
      [
        "Operating systems",
        "Desktop and server operating system license sourcing according to device and deployment requirements."
      ],
      [
        "Enterprise applications",
        "Business software, database and application licensing inquiries based on the organization's use case."
      ],
      [
        "Design and engineering",
        "Creative, design, CAD and engineering software subscriptions and licensing plans."
      ],
      [
        "Endpoint and IT protection",
        "Commercial endpoint security and infrastructure protection subscriptions for authorized business use."
      ],
      [
        "Renewals and license management",
        "Assist with quote comparisons, seat counts, renewal dates, subscription terms and authorized source verification."
      ]
    ],
    "process": [
      [
        "Identify the license need",
        "Share software title, edition, users, subscription period and deployment model."
      ],
      [
        "Check eligible options",
        "Review appropriate license terms and eligible supply routes."
      ],
      [
        "Compare quotations",
        "Compare costs, renewal conditions, support and license scope."
      ],
      [
        "Confirm the order",
        "Confirm the agreed software products, licensing terms and required documentation."
      ]
    ],
    "ideal": "Corporate IT teams, software resellers, design firms, engineering organizations and enterprise purchasing departments.",
    "related": [
      "procurement",
      "computers",
      "networking",
      "contracts-agencies"
    ]
  }
];
export const getPage = (slug:string) => pages.find(p=>p.slug===slug);
