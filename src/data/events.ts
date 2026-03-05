export interface Event {
    id: number;
    title: string;
    slug: string;
    venue: string;
    booked: number;
    capacity: number;
    date: string;
    time: string;
    image: string;
    registrationDeadline?: string;
    fullContent?: string;
    statusOverrides?: "Available" | "Missed" | "Full";
}

export const events: Event[] = [
    {
        id: 4,
        title: "Upcoming Tech Showcase",
        slug: "tech-showcase",
        venue: "Virtual Meet",
        booked: 20,
        capacity: 100,
        date: "15/05/2026",
        time: "10:00 AM",
        image: "https://avatars.githubusercontent.com/u/124599",
        statusOverrides: "Available",
    },
    {
        id: 5,
        title: "Full Investor Workshop",
        slug: "full-workshop",
        venue: "Mumbai HQ",
        booked: 50,
        capacity: 50,
        date: "20/06/2026",
        time: "02:00 PM",
        image: "https://avatars.githubusercontent.com/u/124599",
        statusOverrides: "Full",
    },
    {
        id: 6,
        title: "Previous Networking Event",
        slug: "missed-event",
        venue: "Delhi Conference Hub",
        booked: 45,
        capacity: 50,
        date: "01/01/2025",
        time: "11:00 AM",
        image: "https://avatars.githubusercontent.com/u/124599",
        statusOverrides: "Missed",
    },
    {
        id: 1,
        title: "Gwalior Investor Meet",
        slug: "gwalior-investor-meet",
        venue: "Chamber of Commerce",
        booked: 3,
        capacity: 97,
        date: "31/01/2026",
        time: "06:00 PM",
        registrationDeadline: "30/01/2026",
        image: "https://avatars.githubusercontent.com/u/124599",
        fullContent: `About Talkfever:

Talkfever is a revolutionary social media platform empowering creators, influencers, and communities to connect, collaborate, and monetize their passions. Our mission is to democratize social media, giving users control over their content, data, and earnings.

What We Offer:

- Creator-centric platform: Share content, build communities, and monetize your influence
- Cutting-edge features: AI-driven content discovery, advanced analytics, and seamless collaboration tools.
- Fair revenue sharing: Transparent, equitable revenue distribution for creators

Achievements:

- Rapid growth: Millions of creators and users onboarded.
- Industry recognition: Featured in top publications and awarded for innovation
- Strong community: Vibrant, engaged users driving meaningful connections.

Unique Value Proposition:

Talkfever puts creators first, offering unparalleled control, transparency, and earning potential. Our platform combines social media, e-commerce, and creator tools to unlock new revenue streams and opportunities.

Competitive Advantage:

- Decentralized model: Users own their data, content, and earnings
- AI-powered discovery: Hyper-personalized content curation and recommendations
- Fair, transparent revenue sharing: Creators keep 90% of revenue`,
    },
    {
        id: 2,
        title: "Jaipur Investor Meet",
        slug: "jaipur-investor-meet",
        venue: "Hotel Pink City, Jaipur",
        booked: 1,
        capacity: 99,
        date: "10/02/2026",
        time: "01:00 PM",
        image: "https://avatars.githubusercontent.com/u/124599",
        fullContent: "Details coming soon for this event.",
    },
    {
        id: 3,
        title: "Annual General Meeting (AGM)",
        slug: "annual-general-meeting",
        venue: "B18, Basant Vihar, Gwalior (MP)",
        booked: 1,
        capacity: 24,
        date: "21/05/2026",
        time: "12:30 PM",
        image: "https://avatars.githubusercontent.com/u/124599",
        fullContent: "Details coming soon for this event.",
    },
];
