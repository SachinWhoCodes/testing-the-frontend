export interface Interest {
    id: number;
    phaseName: string;
    investmentAmount: string;
    equity: string;
    currentFMV: string;
    tokenAmount: string;
    paymentStatus: 'Paid' | 'Pending' | 'Failed';
}

export const myInterests: Interest[] = [
    {
        id: 1,
        phaseName: "Seed Round - Phase 1",
        investmentAmount: "₹5,00,000",
        equity: "0.5%",
        currentFMV: "₹12,50,000",
        tokenAmount: "5,000",
        paymentStatus: "Paid",
    },
    {
        id: 2,
        phaseName: "Seed Round - Phase 2",
        investmentAmount: "₹10,00,000",
        equity: "0.8%",
        currentFMV: "₹25,00,000",
        tokenAmount: "10,000",
        paymentStatus: "Pending",
    },
    {
        id: 3,
        phaseName: "Series A - Phase 1",
        investmentAmount: "₹2,00,000",
        equity: "0.1%",
        currentFMV: "₹5,00,000",
        tokenAmount: "2,000",
        paymentStatus: "Failed",
    }
];
