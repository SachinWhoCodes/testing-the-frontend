export interface ProfileDocument {
    id: number;
    name: string;
    type: string;
    fileType: string;
}

export const profileDocuments: ProfileDocument[] = [
    {
        id: 1,
        name: "One Pager",
        type: "Other",
        fileType: "PDF",
    },
    {
        id: 2,
        name: "Business Model",
        type: "Other",
        fileType: "PDF",
    },
    {
        id: 3,
        name: "Information Memorandum (IM)",
        type: "Other",
        fileType: "PDF",
    },
    {
        id: 4,
        name: "Investor Deck",
        type: "Other",
        fileType: "PDF",
    },
    {
        id: 5,
        name: "Financial Report",
        type: "Financial",
        fileType: "PDF",
    },
    {
        id: 6,
        name: "Term Sheet",
        type: "Legal",
        fileType: "PDF",
    },
];

export interface FinancialStatement {
    year: string;
    authorizedCapital: string;
    paidCapital: string;
    revenue: string;
    ebitda: string;
    ebt: string;
    liabilities: string;
    description: string;
}

export interface FinancialModel {
    type: string;
    period: string;
    revenueProjections: string;
    expenseProjections: string;
    growthRate: string;
    description: string;
    additionalComments?: string;
}

export const financialStatements: FinancialStatement[] = [
    {
        year: "2021-22",
        authorizedCapital: "10.00 Lakh",
        paidCapital: "10.00 Lakh",
        revenue: "5.00 Lakh",
        ebitda: "1.50 Lakh",
        ebt: "1.20 Lakh",
        liabilities: "8.00 Lakh",
        description: "Today, I want to talk about the most important tool you possess: belief in yourself. Every person here has unique talents and strengths, even if you cannot see them yet."
    }
];

export const financialModels: FinancialModel[] = [
    {
        type: "Revenue Forecast",
        period: "2026",
        revenueProjections: "5.00 Lakh",
        expenseProjections: "3.00 Lakh",
        growthRate: "12.50",
        description: "key assumptions: Assuming 12.5% annual growth",
        additionalComments: "Initial projection for investors"
    }
];

export interface NewsItem {
    id: number;
    title: string;
    source: string;
    date: string;
    category: string;
    image: string;
    slug: string;
    content: string;
}

export const profileNews: NewsItem[] = [
    {
        id: 1,
        title: "How They Become a Social Media Platform's Key Asset and Drive Valuation",
        source: "Samjha Nahi Yaar",
        date: "9 days ago",
        category: "Business",
        image: "https://avatars.githubusercontent.com/u/124599",
        slug: "social-media-key-asset",
        content: `
**The strategic emergence of specialized platforms in the creator economy.**

For years, established giants dominated the social media landscape. However, a new paradigm is shifting the balance of power. Niche platforms, like Talkfever, are discovering that their most valuable assets aren't just their algorithms, but the highly engaged, specific communities they curate.

## The Shift in Valuation Metrics

Historically, valuations were driven purely by Daily Active Users (DAU) and Monthly Active Users (MAU). Today, investors and acquirers are looking deeper:

- **Engagement Depth:** How much time per session is a user spending?
- **Creator Retention:** Are the top content producers staying on the platform exclusively?
- **Monetization Velocity:** How quickly can a new feature generate direct revenue from users?

Platforms focusing on specific verticals (like specialized investor-founder matching or localized creator hubs) demonstrate significantly higher Monetization Velocity compared to broad-spectrum networks.

## Talkfever's Unique Position

Talkfever has leveraged this trend by focusing intensely on a robust creator-to-consumer pipeline. Instead of trying to be an "everything app," the strategy has been to be the **best app** for a specific subset of digital interaction.

In a recent interview, industry analysts noted: 

> "The true value of modern social networks lies in their ability to facilitate high-trust interactions. When users trust the platform, they transact on the platform."

This shift from an 'attention economy' to a 'trust economy' is precisely why niche platforms are seeing their valuations multiply, making them key assets in broader digital portfolios.
        `.trim()
    },
    {
        id: 2,
        title: "Talkfever Start Funding Round",
        source: "VC News Daily",
        date: "1 year ago",
        category: "Funding",
        image: "https://avatars.githubusercontent.com/u/124599",
        slug: "talkfever-start-funding-round",
        content: `
**A major milestone for the burgeoning social platform.**

Talkfever, the rising star in localized social networking, has officially opened its highly anticipated Series A funding round. According to internal sources, the company is looking to raise $15 million at a pre-money valuation of $75 million.

## Strategic Allocation of Funds

The capital injection is earmarked for three primary strategic goals:

- **Infrastructure Scaling:** Upgrading server capabilities to handle the 300% YoY growth in active user sessions.
- **Creator Fund:** Launching a dedicated $3M initiative to attract and retain top-tier regional content creators.
- **Market Expansion:** Expanding operational footprints into specific rapidly digitizing markets in Southeast Asia.

## Investor Sentiment

Investor sentiment around the round is reportedly very strong. The platform's unique approach to content moderation and community building has proven to be a strong differentiator.

"What we are seeing with Talkfever is a disciplined approach to growth," said a partner at a leading venture firm currently evaluating the term sheet. "They haven't just bought users; they've built a community. In today's macroeconomic climate, that kind of sustainable, organic engagement is exactly what growth-stage investors are looking for."

The round is expected to close by the end of Q3.
        `.trim()
    }
];

export interface GovtFilling {
    id: number;
    title: string;
    fileType: string;
    category: string;
    fillingDate: string;
    fileName: string;
}

export const govtFillings: GovtFilling[] = [
    {
        id: 1,
        title: "Testing",
        fileType: "General Business Forms",
        category: "Other eForm Documents",
        fillingDate: "01/02/2026",
        fileName: "G_20260219163555854.pdf",
    },
];

export interface CorporateAction {
    id: number;
    title: string;
    category: string;
    fileName: string;
    financialYear: string;
}

export const corporateActions: CorporateAction[] = [
    {
        id: 1,
        title: "Testing Action",
        category: "Other Documents",
        fileName: "C_20260219163414488.pdf",
        financialYear: "2025-26",
    },
];

export interface MetricValue {
    value: string | number;
    change?: string;
}

export interface Metrics {
    audienceMetrics: {
        userBase: MetricValue;
        monthlyActiveUsers: MetricValue;
        dailyActiveUsers: MetricValue;
        userGrowthRate: MetricValue;
    };
    financialValue: {
        keyAssetValue: MetricValue;
        estimatedValuation: MetricValue;
        fairMarketValue: MetricValue;
    };
}

export const metrics: Metrics = {
    audienceMetrics: {
        userBase: {
            value: 10000,
            // change: "+12%"
        },
        monthlyActiveUsers: {
            value: 8000,
            change: "+5%"
        },
        dailyActiveUsers: {
            value: 6000,
            change: "+15%"
        },
        userGrowthRate: {
            value: "1%"
        }
    },
    financialValue: {
        keyAssetValue: {
            value: 4
        },
        estimatedValuation: {
            value: "11.60 Lakh"
        },
        fairMarketValue: {
            value: 11.6
        }
    }
};

export interface HistoryPoint {
    value: number;
    change?: string;
    date: string;
}

export interface GrowthPoint {
    value: number;
    date: string;
}

export interface AudienceMetricsHistory {
    userBase: HistoryPoint[];
    monthlyActiveUsers: HistoryPoint[];
    dailyActiveUsers: HistoryPoint[];
    userGrowthRate: GrowthPoint[];
}

export const audienceMetricsHistory: AudienceMetricsHistory = {
    userBase: [
        { value: 7200, change: "+5%", date: "2025-10-01T00:00:00Z" },
        { value: 7800, change: "+8%", date: "2025-11-01T00:00:00Z" },
        { value: 8300, change: "+6%", date: "2025-12-01T00:00:00Z" },
        { value: 8900, change: "+7%", date: "2026-01-01T00:00:00Z" },
        { value: 9400, change: "+6%", date: "2026-02-01T00:00:00Z" },
        { value: 10000, change: "+12%", date: "2026-03-01T00:00:00Z" }
    ],
    monthlyActiveUsers: [
        { value: 5500, change: "+3%", date: "2025-10-01T00:00:00Z" },
        { value: 6000, change: "+4%", date: "2025-11-01T00:00:00Z" },
        { value: 6500, change: "+6%", date: "2025-12-01T00:00:00Z" },
        { value: 7000, change: "+5%", date: "2026-01-01T00:00:00Z" },
        { value: 7500, change: "+3%", date: "2026-02-01T00:00:00Z" },
        { value: 8000, change: "+5%", date: "2026-03-01T00:00:00Z" }
    ],
    dailyActiveUsers: [
        { value: 3000, date: "2025-10-01T00:00:00Z" },
        { value: 3500, date: "2025-11-01T00:00:00Z" },
        { value: 4200, date: "2025-12-01T00:00:00Z" },
        { value: 4800, date: "2026-01-01T00:00:00Z" },
        { value: 5200, date: "2026-02-01T00:00:00Z" },
        { value: 6000, date: "2026-03-01T00:00:00Z" }
    ],
    userGrowthRate: [
        { value: 5, date: "2025-10-01T00:00:00Z" },
        { value: 6, date: "2025-11-01T00:00:00Z" },
        { value: 10, date: "2025-12-01T00:00:00Z" },
        { value: 12, date: "2026-01-01T00:00:00Z" },
        { value: 15, date: "2026-02-01T00:00:00Z" },
        { value: 20, date: "2026-03-01T00:00:00Z" }
    ]
};

export interface ValuationReport {
    id: number;
    title: string;
    amount: string;
    type: string;
    equityAllotted: string;
    date: string;
    assumptions: string;
}

export const valuationReports: ValuationReport[] = [
    {
        id: 1,
        title: "30/11/2025-DCF - ₹274.16 Cr",
        amount: "₹ 274.16 Cr",
        type: "Quarterly",
        equityAllotted: "11.00 Lakh",
        date: "30/11/2025",
        assumptions: "Valuation Report as on 30th Nov 2025.\n\nFresh Valuation from SEBI Registered valuers has been done for raising 12 crore fund by offer equity dilution at the FMV.",
    },
    {
        id: 2,
        title: "30/09/2025-DCF - ₹312.99 Cr",
        amount: "₹ 312.99 Cr",
        type: "Quarterly",
        equityAllotted: "11.00 Lakh",
        date: "30/09/2025",
        assumptions: "At Talkfever, we believe in the power of conversations. Whether it's breaking news, trending topics, or personal stories, our platform connects people from all over the world. Join a space where every voice matters, every opinion counts, and every discussion sparks meaningful connections.",
    },
];

export interface Investor {
    id: number;
    name: string;
    category: string;
    roundName: string;
    amount: string;
    fmv: string;
    equityHolding: string;
    equityTransferred: string;
    equityBalance: string;
    investmentDate: string;
}

export const investors: Investor[] = [
    {
        id: 1,
        name: "Shiv",
        category: "Investor",
        roundName: "",
        amount: "1000000.00",
        fmv: "2492.36",
        equityHolding: "401 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "20/02/2026",
    },
    {
        id: 2,
        name: "Satyaveer",
        category: "Investor",
        roundName: "",
        amount: "1000000.00",
        fmv: "2492.36",
        equityHolding: "401 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "20/02/2026",
    },
    {
        id: 3,
        name: "Shiva",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 4,
        name: "KANA RAM KUMHAR",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 5,
        name: "Manish Kumar",
        category: "Consultant",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 6,
        name: "Jitendra",
        category: "Investor",
        roundName: "",
        amount: "10000000.00",
        fmv: "2492.36",
        equityHolding: "4012 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "25/02/2026",
    },
    {
        id: 7,
        name: "Jitendra",
        category: "Investor",
        roundName: "SEED ROUND Phase 1",
        amount: "10000000.00",
        fmv: "2492.36",
        equityHolding: "4012 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "25/02/2026",
    },
    {
        id: 8,
        name: "Preeti Gupta",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 9,
        name: "TestDemo",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 10,
        name: "Suresh",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 11,
        name: "Shiva Kirar",
        category: "Consultant",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 12,
        name: "Ranjan Prasad",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
    {
        id: 13,
        name: "Shivam Patel",
        category: "Investor",
        roundName: "",
        amount: "0",
        fmv: "0",
        equityHolding: "0 (0%)",
        equityTransferred: "0",
        equityBalance: "0",
        investmentDate: "",
    },
];

export interface TeamMember {
    id: number;
    name: string;
    role: string;
}

export const teamMembers: TeamMember[] = [
    { id: 1, name: "Shivram Verma", role: "CEO" },
    { id: 2, name: "Shiva Kirar", role: "Founder" },
    { id: 3, name: "Preeti Singh", role: "Director" },
    { id: 4, name: "Selva Kumar", role: "Director" },
    { id: 5, name: "Preeti Gupta", role: "Co-Founder" },
    { id: 6, name: "Ranjan Prasad", role: "Founder" },
];

export interface Competitor {
    id: number;
    name: string;
    alternatives: string;
}

export const competitors: Competitor[] = [
    { id: 1, name: "Ad Baazaar", alternatives: "" },
    { id: 2, name: "Global Talk", alternatives: "" },
    { id: 3, name: "Sarch Bazar", alternatives: "" },
    { id: 4, name: "TalkFever", alternatives: "Facebook, X" },
    { id: 5, name: "Video Junction", alternatives: "Youtube" },
];

export interface CoverageArea {
    id: number;
    label: string;
    value: string;
}

export const coverageAreas: CoverageArea[] = [
    { id: 1, label: "High Tech", value: "Multi Utility" },
    { id: 2, label: "Global Market", value: "54 Bn" },
    { id: 3, label: "India Market", value: "14Bn" },
    { id: 4, label: "Opportunity", value: "Employment Driven" },
    { id: 5, label: "Other Market", value: "Deep Tech" },
    { id: 6, label: "Social Commerce Pro", value: "User & Business Collaboration" },
];

export const sectors = [
    "Social Media", "Social Commerce", "News Aggregator", "Media Powerhouse",
    "AdTech", "Video Streaming Market", "Search Engine", "V-Commerce",
    "Vendor First Marketplace", "Creator Economy", "Media Gamification"
];

export const companyDetails = [
    { label: "Website", value: "www.talkfever.com", isLink: true },
    { label: "Email ID", value: "Info@talkfever.com", isLink: true },
    { label: "Phone Number", value: "talkfever" },
    { label: "Key People", value: "Manish Kumar, Suresh Lodhi" },
    { label: "First Covered On", value: "Feb 16, 2026" },
];

export const aboutTalkfeverContent = `
### About

A next-gen digital ecosystem uniting social media, e-commerce, networking, and ads to drive growth, inclusion, and fair monetization.

Talkfever is a revolutionary social media platform empowering creators, influencers, and communities to connect, collaborate, and monetize their passions. Our mission is to democratize social media, giving users control over their content, data, and earnings.

### Vision 

To empower individuals and businesses through innovation, inclusivity, and economic opportunity.

### Mission 

To create a connected ecosystem where everyone can express, earn, and thrive in the digital age.

### Achievements:

- **Rapid growth**: Millions of creators and users onboarded
- **Industry recognition**: Featured in top publications and awarded for innovation
- **Strong community**: Vibrant, engaged users driving meaningful connections

### Competitive Advantage:

- **Creator-centric platform**: Share content, build communities, and monetize your influence
- **Cutting-edge features**: AI-driven content discovery, advanced analytics, and seamless collaboration tools
- **Fair revenue sharing**: Transparent, equitable revenue distribution for creators
- **Decentralized model**: Users own their data, content, and earnings
- **Fair monetization**: Transparent revenue sharing, and creators keep 90% of revenue.

### Unique Value Proposition:

Talkfever puts creators first, offering unparalleled control, transparency, and earning potential. Our platform combines social media, e-commerce, and creator tools to unlock new revenue streams and opportunities
`.trim();
