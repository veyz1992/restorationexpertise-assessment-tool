
export interface Answers {
  // Business Basics
  businessName: string;
  city: string;
  yearsInBusiness: number;
  employees: number;
  services: { water: boolean; fire: boolean; mold: boolean; storm: boolean };
  businessDescription: string;
  
  // Operational & Professional Standards
  hasLicense: boolean;
  hasLiabilityInsurance: boolean;
  hasWorkersComp: boolean;
  
  // Licensing & Compliance
  yearsLicensed: number;
  
  // Customer Feedback & Online Authority
  googleRating: number;
  googleReviews: number;
  otherPlatforms: { yelp: boolean; bbb: boolean; facebook: boolean };
  
  // Industry Certifications & Training
  certifications: { water: boolean; fire: boolean; mold: boolean; other: boolean };
  
  // Digital & Brand Maturity
  hasWebsite: boolean;
  activeSocialMedia: boolean;
  brandedVehicles: boolean;
  emergencyLine: boolean;
}

export interface ScoreBreakdown {
    operational: number;
    licensing: number;
    feedback: number;
    certifications: number;
    digital: number;
    total: number;
}

export interface PricingPackage {
    id: 'bronze' | 'silver' | 'gold';
    name: string;
    price: number;
    features: string[];
}

export interface PciScoringWeight {
    id: 'operational' | 'licensing' | 'feedback' | 'certifications' | 'digital';
    name: string;
    points: number;
}
