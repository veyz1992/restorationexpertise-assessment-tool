
import { PricingPackage, PciScoringWeight } from "../types";

export interface PendingVerification {
    id: number;
    name: string;
    location: string;
    joinDate: string;
    documentStatus: {
        license: 'uploaded' | 'missing';
        insurance: 'uploaded' | 'missing';
    };
    riskLevel: 'High' | 'Normal';
}

export const PENDING_VERIFICATIONS_DATA: PendingVerification[] = [
    {
        id: 1,
        name: 'Rapid Response Restorers',
        location: 'Miami, FL',
        joinDate: '2024-07-15T10:30:00Z',
        documentStatus: { license: 'uploaded', insurance: 'uploaded' },
        riskLevel: 'Normal',
    },
    {
        id: 2,
        name: 'Phoenix Pro Cleanup',
        location: 'Phoenix, AZ',
        joinDate: '2024-07-14T14:00:00Z',
        documentStatus: { license: 'uploaded', insurance: 'missing' },
        riskLevel: 'Normal',
    },
    {
        id: 3,
        name: 'Evergreen Environmental',
        location: 'Seattle, WA',
        joinDate: '2024-07-12T09:00:00Z',
        documentStatus: { license: 'uploaded', insurance: 'uploaded' },
        riskLevel: 'High',
    },
];

export const ADMIN_DASHBOARD_METRICS = {
    totalActiveClients: 142,
    totalMRR: 32518,
    pendingVerifications: 3,
    activeJobRequests: 5,
    firstPassApprovalRate: 82,
    subscriptionGrowthRate: 3.2,
    avgCycleTimeHours: 48,
};

export const RECENTLY_VERIFIED_USERS = [
    { name: 'Delta Damage Control', date: '2024-07-21', admin: 'Jane Doe' },
    { name: 'Five Star Fire & Flood', date: '2024-07-20', admin: 'John Smith' },
    { name: 'Rock Solid Restorations', date: '2024-07-20', admin: 'Jane Doe' },
];

export type JobStatus = 'TO_DO' | 'IN_PROGRESS' | 'AWAITING_REVIEW' | 'DONE';

export interface Job {
    id: number;
    clientName: string;
    clientId: number;
    service: string;
    status: JobStatus;
    requestDate: string;
    requestNotes: {
        topic: string;
        angle: string;
    };
    proofLink?: string;
    completionDate?: string;
}

export const JOB_QUEUE_DATA: Job[] = [
    {
        id: 101,
        clientName: 'Acme Restoration',
        clientId: 1,
        service: 'Yearly SEO Blog Post',
        status: 'TO_DO',
        requestDate: '2024-07-20',
        requestNotes: {
            topic: 'Summer Storm Damage Prevention',
            angle: 'Focus on proactive tips for homeowners in our area. Mention our 24/7 emergency service.'
        },
    },
    {
        id: 102,
        clientName: 'Summit Clean & Dry',
        clientId: 2,
        service: 'Bi-annual Spotlight Article',
        status: 'IN_PROGRESS',
        requestDate: '2024-07-18',
        requestNotes: {
            topic: 'Advanced Mold Remediation Techniques',
            angle: 'Highlight our new thermal imaging technology and how it helps detect hidden moisture.'
        },
    },
    {
        id: 103,
        clientName: 'Coastal Recovery Inc.',
        clientId: 3,
        service: 'Yearly SEO Blog Post',
        status: 'TO_DO',
        requestDate: '2024-07-18',
        requestNotes: {
            topic: 'Fire Damage: The Hidden Dangers of Soot',
            angle: 'Educational piece on the health risks of soot and the importance of professional cleanup.'
        },
    },
    {
        id: 104,
        clientName: 'Rapid Response Restorers',
        clientId: 4,
        service: 'Yearly SEO Blog Post',
        status: 'AWAITING_REVIEW',
        requestDate: '2024-07-10',
        requestNotes: {
            topic: 'Water Damage Categories Explained',
            angle: 'Simple explanation of Cat 1, 2, and 3 water for homeowners. Easy to understand.'
        },
        proofLink: 'https://docs.google.com/document/d/12345/edit?usp=sharing',
    },
    {
        id: 105,
        clientName: 'Phoenix Pro Cleanup',
        clientId: 5,
        service: 'Bi-annual Spotlight Article',
        status: 'DONE',
        requestDate: '2024-06-25',
        requestNotes: {
            topic: 'Commercial Fire Restoration Case Study',
            angle: 'Feature the downtown bakery fire from last month. Get a quote from the owner.'
        },
        proofLink: 'https://phoenixprocleanup.com/blog/bakery-fire-restoration',
        completionDate: '2024-07-05',
    },
    {
        id: 106,
        clientName: 'Acme Restoration',
        clientId: 1,
        service: 'Bi-annual Spotlight Article',
        status: 'DONE',
        requestDate: '2024-02-15',
        requestNotes: {
            topic: 'The Importance of Rapid Water Extraction',
            angle: 'A case study on the Main St flood incident from January.'
        },
        proofLink: 'https://acmeresto.com/blog/main-st-flood',
        completionDate: '2024-03-01',
    }
];

export type VerificationStatus = 'ACTIVE' | 'PENDING' | 'ACTION_REQUIRED' | 'REJECTED';
export type BadgeStatus = 'VERIFIED' | 'UNVERIFIED';
export type PackageTier = 'Founding Member' | 'Gold' | 'Silver' | 'Bronze';

export interface Client {
    id: number;
    businessName: string;
    contactEmail: string;
    packageTier: PackageTier;
    lastLogin: string;
    verificationStatus: VerificationStatus;
    badgeStatus: BadgeStatus;
}

export const CLIENT_DATA: Client[] = [
    { id: 1, businessName: 'Acme Restoration', contactEmail: 'contact@acmeresto.com', packageTier: 'Founding Member', lastLogin: '2024-07-21', verificationStatus: 'ACTIVE', badgeStatus: 'VERIFIED' },
    { id: 2, businessName: 'Summit Clean & Dry', contactEmail: 'info@summitclean.com', packageTier: 'Gold', lastLogin: '2024-07-20', verificationStatus: 'ACTIVE', badgeStatus: 'VERIFIED' },
    { id: 3, businessName: 'Coastal Recovery Inc.', contactEmail: 'help@coastal.com', packageTier: 'Silver', lastLogin: '2024-07-19', verificationStatus: 'ACTIVE', badgeStatus: 'VERIFIED' },
    { id: 4, businessName: 'Rapid Response Restorers', contactEmail: 'rapid@response.com', packageTier: 'Founding Member', lastLogin: '2024-07-15', verificationStatus: 'PENDING', badgeStatus: 'UNVERIFIED' },
    { id: 5, businessName: 'Phoenix Pro Cleanup', contactEmail: 'team@phoenixpro.com', packageTier: 'Silver', lastLogin: '2024-07-14', verificationStatus: 'PENDING', badgeStatus: 'UNVERIFIED' },
    { id: 6, businessName: 'Evergreen Environmental', contactEmail: 'contact@evergreen.com', packageTier: 'Bronze', lastLogin: '2024-07-12', verificationStatus: 'PENDING', badgeStatus: 'UNVERIFIED' },
    { id: 7, businessName: 'Main Street Mitigators', contactEmail: 'mainst@mitigators.com', packageTier: 'Silver', lastLogin: '2024-07-10', verificationStatus: 'ACTION_REQUIRED', badgeStatus: 'UNVERIFIED' },
    { id: 8, businessName: 'Delta Damage Control', contactEmail: 'ddc@email.com', packageTier: 'Bronze', lastLogin: '2024-06-28', verificationStatus: 'ACTIVE', badgeStatus: 'VERIFIED' },
    { id: 9, businessName: 'Rock solid Restorations', contactEmail: 'rock@solid.com', packageTier: 'Gold', lastLogin: '2024-07-21', verificationStatus: 'ACTIVE', badgeStatus: 'VERIFIED' },
    { id: 10, businessName: 'Five Star Fire & Flood', contactEmail: 'support@fivestar.com', packageTier: 'Founding Member', lastLogin: '2024-07-21', verificationStatus: 'ACTIVE', badgeStatus: 'VERIFIED' },
];

export const FOUNDING_PARTNER_DATA = {
    claimedCount: 12,
    totalSpots: 25,
    expirationTimestamp: '2025-12-31T23:59:59Z',
    totalRevenue: 59964,
    revenueGoal: 124925,
    status: 'ACTIVE' as 'ACTIVE' | 'CLOSED',
};

export interface Transaction {
    id: string;
    clientId: number;
    date: string;
    amount: number;
    package: string;
    status: 'Paid' | 'Failed';
}

export const TRANSACTION_HISTORY: Transaction[] = [
    { id: 'txn_1', clientId: 1, date: '2024-07-01', amount: 199.00, package: 'Founding Member', status: 'Paid' },
    { id: 'txn_2', clientId: 2, date: '2024-07-05', amount: 497.00, package: 'Gold', status: 'Paid' },
    { id: 'txn_3', clientId: 3, date: '2024-07-10', amount: 297.00, package: 'Silver', status: 'Paid' },
    { id: 'txn_4', clientId: 7, date: '2024-07-10', amount: 297.00, package: 'Silver', status: 'Failed' },
    { id: 'txn_5', clientId: 1, date: '2024-06-01', amount: 199.00, package: 'Founding Member', status: 'Paid' },
    { id: 'txn_6', clientId: 4, date: '2024-07-15', amount: 199.00, package: 'Founding Member', status: 'Paid' },
    { id: 'txn_7', clientId: 1, date: '2024-05-01', amount: 199.00, package: 'Founding Member', status: 'Paid' },
];

// --- NEW DATA FOR SETTINGS PANEL ---

export const PRICING_PACKAGES: PricingPackage[] = [
    { id: 'bronze', name: 'Bronze', price: 159, features: ['Verified Badge', 'SEO Backlink Profile', 'Basic Directory Listing', 'Community Access'] },
    { id: 'silver', name: 'Silver', price: 229, features: ['Featured Placement', 'Enhanced Profile', 'Yearly SEO Blog Post', 'Quarterly Compliance Checks'] },
    { id: 'gold', name: 'Gold', price: 497, features: ['"Top Experts" Feature', 'Priority SEO', 'Spotlight Articles & Social', '99-Steps Blueprint'] }
];

export const PCI_SCORING_WEIGHTS: PciScoringWeight[] = [
    { id: 'operational', name: 'Operational & Professional Standards', points: 20 },
    { id: 'licensing', name: 'Licensing & Compliance', points: 20 },
    { id: 'feedback', name: 'Customer Feedback & Online Authority', points: 30 },
    { id: 'certifications', name: 'Industry Certifications & Training', points: 15 },
    { id: 'digital', name: 'Digital & Brand Maturity', points: 15 }
];

export const ADMIN_SETTINGS_DATA = {
    foundingPartnerOffer: {
        isActive: true,
        maxSpots: 25,
        expirationDate: '2025-12-31',
    },
    apiKeys: {
        stripe: 'pk_test_************************',
        sendGrid: 'SG.***************************************************',
        googleAnalytics: 'G-**********',
    },
    system: {
        maintenanceMode: false,
    },
    templates: {
        welcomeEmail: "Welcome, {{businessName}}!\n\nWe're thrilled to have you as a verified member of RestorationExpertise. Your official badge is now active.\n\nHere is your verified backlink: {{backlinkUrl}}\n\nBest,\nThe RestorationExpertise Team",
        rejectionReasons: [
            "Proof of insurance does not meet the $1M minimum requirement.",
            "Submitted contractor license is expired or invalid.",
            "Uploaded document is blurry, illegible, or incomplete.",
            "Business name on documents does not match the application.",
            "Workers' compensation policy information is missing.",
        ],
        seoBacklinkUrl: "https://www.restorationexpertise.com/verified/{{clientId}}",
    }
};
