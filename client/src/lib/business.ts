export const company = {
  "name": "ROOT FZE",
  "domain": "rootae.com",
  "address": "WS13-A12, JAFZA",
  "city": "Dubai, UAE",
  "logo": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/ROOT_Logo_Print_bee052ea.jpg"
};
export type Sector = {slug:string;nav:string;title:string;subtitle:string;description:string;image:string;brands:string[];offerings:[string,string][];process:[string,string][];ideal:string;related:string[]};
export const brandLogos: Record<string,string> = {
  "Dell": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_dell-NRzLZ9RPzKpjzHQbjBMDvN.webp",
  "HP": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_hp-euPQ8XtXW8E5V68frC6rE3.webp",
  "Lenovo": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_lenovo-TA9j6ad2St6e7Zdg5RfEVd.webp",
  "ASUS": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_asus-nbpUgo7jdUwMkQYxqkTfmb.webp",
  "Cisco": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_cisco-iqdKnJvtXLDAUgs8GwMAmk.webp",
  "Hikvision": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_hikvision-PNzi9hpaG7mnh94gWbYPnj.webp",
  "Dahua": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_dahua-U8DUp2Bdd2S9SkJyFYysvx.webp",
  "Ubiquiti": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_ubiquiti-PW4cezV642bPcuLj7viUkx.webp",
  "Fortinet": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_fortinet-eTuNdNDj4FBLcLWgngFBQJ.webp",
  "Meraki": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029740326/koQzytSWEcpAzy7vv2ioog/logo_meraki-nKiqcirgjKM3HpEpv8dudM.webp",
  "Microsoft": "https://upload.wikimedia.org/wikipedia/commons/2/25/Microsoft_icon.svg",
  "Adobe": "https://upload.wikimedia.org/wikipedia/commons/9/90/Adobe_Corporate_wordmark.svg",
  "Oracle": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Oracle_Logo.svg",
  "Autodesk": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Autodesk_Logo.svg",
  "ESET": "https://upload.wikimedia.org/wikipedia/commons/f/f0/ESET_logo.svg"
};
export const pages: Sector[] = [
  {
    "slug": "procurement",
    "nav": "Procurement & Sourcing",
    "title": "Global Procurement & Sourcing",
    "subtitle": "Better purchasing decisions, from brief to commercial agreement.",
    "description": "ROOT FZE helps resellers, distributors and corporate purchasing teams source the right products at commercially suitable terms. We research markets and suppliers, compare alternatives and coordinate purchasing on your behalf within an agreed scope.",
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
        "Third-party purchasing",
        "An outsourced buying desk for product research, supplier communication, quote collection and purchase coordination based on your approved requirements."
      ],
      [
        "Supplier discovery",
        "Identify manufacturers, distributors and wholesalers suited to the target product, market, purchasing volume and quality requirements."
      ],
      [
        "Quotation benchmarking",
        "Compare offers on equivalent specifications, availability, warranty, minimum order quantity, currency, validity and payment conditions."
      ],
      [
        "Commercial negotiations",
        "Support discussions about pricing structures, volume breaks, credit terms, lead times, recurring purchasing and after-sales obligations."
      ],
      [
        "Supplier assessment",
        "Review available company credentials, product documentation, references and commercial conditions before you approve a supplier."
      ],
      [
        "Tender and recurring orders",
        "Organize multi-item RFQs, compare alternatives, consolidate decision information and plan repeat purchasing arrangements."
      ]
    ],
    "process": [
      [
        "Define the requirement",
        "Share item numbers, quantities, acceptable alternatives, target market and budget."
      ],
      [
        "Research and compare",
        "Evaluate viable sources and prepare a comparable commercial shortlist."
      ],
      [
        "Agree commercial terms",
        "Review offers, risks and responsibilities together before approval."
      ],
      [
        "Coordinate purchasing",
        "Support order confirmation, supplier follow-up and agreed documentation."
      ]
    ],
    "ideal": "Purchasing departments, wholesale distributors, technology resellers and businesses seeking a dedicated sourcing capability.",
    "related": [
      "contracts-agencies",
      "hardware",
      "software"
    ]
  },
  {
    "slug": "contracts-agencies",
    "nav": "Contracts & Agencies",
    "title": "Commercial Contracts & Agencies",
    "subtitle": "Build structured commercial relationships and access new markets.",
    "description": "We assist businesses in identifying, evaluating and coordinating commercial opportunities, from manufacturer and distributor discussions to purchasing agreements, commercial representation and cross-border business development. Our role is commercial support, with final agreements subject to client approval and appropriate independent legal review.",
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
        "Commercial contract assistance",
        "Help organize requirements, responsibilities, payment conditions, product scope and other commercial points for negotiation."
      ],
      [
        "Agency opportunities",
        "Research suitable brands and prospective commercial agents, assess market fit, and facilitate introductions."
      ],
      [
        "Distribution arrangements",
        "Explore territory, channels, product portfolios, volume commitments, pricing policies and distribution opportunities."
      ],
      [
        "Manufacturer representation",
        "Coordinate discussions between manufacturers and potential buyers, resellers and local commercial representatives."
      ],
      [
        "Market entry research",
        "Assess prospective customers, distribution channels, competitors and commercial barriers for specific markets."
      ],
      [
        "Renewals and commercial reviews",
        "Support performance discussions, updated commercial terms and renewal planning based on the agreed relationship."
      ]
    ],
    "process": [
      [
        "Define the opportunity",
        "Clarify products, market, territory and the desired commercial relationship."
      ],
      [
        "Identify counterparties",
        "Research relevant companies and prepare a suitable shortlist."
      ],
      [
        "Facilitate discussions",
        "Coordinate introductions, requirements, proposals and negotiation points."
      ],
      [
        "Support agreement review",
        "Organize commercial terms for approval and appropriate professional review."
      ]
    ],
    "ideal": "Manufacturers seeking regional opportunities, distributors expanding their portfolio, and companies negotiating new supply or representation arrangements.",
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
    "description": "A B2B trading and procurement offering covering enterprise and consumer IT hardware, computer components, network infrastructure and commercial security equipment. We help buyers define the correct configurations and source suitable products based on quantity, compatibility, availability and commercial terms.",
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
        "Wholesale procurement",
        "Quotation comparison, alternative models, batch sourcing and recurring business purchasing."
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
        "Confirm the purchase",
        "Coordinate accepted offers and supplier communication."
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
        "Approve and purchase",
        "Confirm selected items and agreed supplier conditions."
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
        "Coordinate procurement",
        "Confirm approved bill of materials and agreed purchasing arrangements."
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
    "description": "ROOT FZE supports B2B procurement of professional security equipment for authorized commercial environments, including offices, warehouses, retail locations and business facilities. We help identify suitable system components according to technical specifications and applicable privacy requirements.",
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
        "Approve equipment list",
        "Coordinate agreed components and purchasing terms."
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
        "Coordinate purchase",
        "Proceed with approved offers and required account or license documentation."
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
