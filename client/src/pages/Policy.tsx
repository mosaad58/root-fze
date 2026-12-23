import {Layout} from "@/components/Sectors";
import {company} from "@/lib/business";
const sections={
  "privacy": [
    [
      "Scope and information we receive",
      "ROOT FZE respects the privacy of people who contact us or do business with us. This policy describes how we handle personal information associated with this website and business inquiries. We may receive your name, business email, company name, country or market, product or commercial requirements, subject and message, and other information you choose to provide. Technical information such as IP address, browser and access logs may be processed to operate and protect the website."
    ],
    [
      "How we use information",
      "We use relevant information to respond to inquiries, prepare quotations, evaluate and arrange agreed product supply and trading relationships, communicate with business contacts, maintain business records, protect the website, and meet applicable legal obligations."
    ],
    [
      "Contact forms and external services",
      "When direct email delivery is unavailable, the inquiry form opens a prepared message in your email application. No email is sent until you send it yourself. Please do not include passwords, banking credentials or unnecessary sensitive information in an inquiry. Technical cookies or similar functionality may be used to maintain site operation and security."
    ],
    [
      "Sharing and international transfers",
      "We may share relevant information only as necessary for these purposes with suppliers, distribution and delivery partners, hosting and email providers, professional advisers or competent authorities where appropriate or legally required. Given our international business, relevant information may be transferred across borders subject to applicable requirements."
    ],
    [
      "Retention and protection",
      "We aim to retain personal information only as long as reasonably necessary for the relevant business purpose, legitimate recordkeeping and applicable legal obligations. We commit to appropriate technical and organizational safeguards proportionate to the information and risks; no website or transmission can be guaranteed completely secure."
    ],
    [
      "Your choices and rights",
      "Subject to applicable law, you may request access to, correction or deletion of your personal information, withdraw consent where processing is based on consent, or raise a privacy concern. We may need to confirm your identity before responding. Some information may need to be retained for legal or legitimate business reasons."
    ]
  ],
  "trade": [
    [
      "Our commitment",
      "ROOT FZE is committed to lawful and responsible international commerce. This policy applies to our trading, product sourcing and commercial supply activities and guides our decisions when entering commercial relationships and transactions."
    ],
    [
      "Trade and customs requirements",
      "We are committed to observing applicable commercial, customs, import, export and re-export requirements, including required permits and restrictions. Product availability and acceptance of transactions are subject to applicable laws and commercial terms."
    ],
    [
      "Sanctions and restricted transactions",
      "We do not knowingly participate in transactions prohibited by applicable sanctions, embargoes, export controls or other trade restrictions. Where required or appropriate to the nature of the transaction, we may request information about counterparties, goods, destinations and intended use to assess whether the transaction can proceed lawfully. We reserve the right to decline or suspend transactions where relevant information is insufficient or a legal restriction applies."
    ],
    [
      "Accurate commercial documentation",
      "We are committed to accurate commercial invoices, product descriptions, quantities, values, origins and other relevant transaction documents. We do not accept requests to falsify documents, misrepresent goods or otherwise circumvent lawful trade or customs requirements."
    ],
    [
      "Business integrity and intellectual property",
      "We reject bribery, fraud, money laundering and other unlawful business practices. We respect intellectual property rights and applicable product licensing and distribution restrictions. Reference to brands does not by itself imply an authorized distributorship or formal affiliation."
    ],
    [
      "Questions and concerns",
      "We encourage business partners to provide accurate information and raise concerns about transactions that may involve unlawful or restricted activity. We will consider such concerns in accordance with applicable requirements and the circumstances of the transaction."
    ]
  ]
};
export default function Policy({kind}:{kind:"privacy"|"trade"}){const title=kind==="privacy"?"Privacy Policy":"Trade Compliance Policy";return <Layout><section className="bg-slate-900 text-white py-14 md:py-20"><div className="container mx-auto px-5"><h1 className="text-4xl md:text-5xl text-white font-bold mb-3">{title}</h1><p className="text-slate-200 text-lg">ROOT FZE · Dubai, UAE</p></div></section><article className="max-w-4xl mx-auto px-5 py-12 md:py-16"><div className="space-y-8">{sections[kind].map(([heading,body])=><section key={heading}><h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">{heading}</h2><p className="text-slate-700 leading-relaxed">{body}</p></section>)}<section><h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">Contact us</h2><p className="text-slate-700 leading-relaxed">For questions about this policy, contact ROOT FZE at <a className="text-primary font-semibold hover:underline" href={"mailto:"+company.email}>{company.email}</a>.</p></section></div><p className="text-sm text-slate-500 border-t border-slate-200 mt-10 pt-5">This policy may be updated as our activities or applicable requirements change.</p></article></Layout>}
