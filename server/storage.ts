import { type Offer, type InsertOffer } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getOffers(filters?: {
    category?: string;
    featured?: boolean;
    search?: string;
    location?: string;
  }): Promise<Offer[]>;
  getOffer(id: string): Promise<Offer | undefined>;
  createOffer(offer: InsertOffer): Promise<Offer>;
}

export class MemStorage implements IStorage {
  private offers: Map<string, Offer>;

  constructor() {
    this.offers = new Map();
    this.seedOffers();
  }

  private seedOffers() {
    const sampleOffers: InsertOffer[] = [
      {
        title: "Free Electric Toothbrush Kit",
        description: "Get a premium electric toothbrush with 3 brush heads and travel case absolutely free.",
        category: "products",
        provider: "DentalCare Plus",
        imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 49,
        reviewCount: 2341,
        badgeText: "100% FREE",
        badgeType: "free",
        ctaText: "Claim Free Product",
        ctaColor: "blue",
        featured: true,
        active: true,
        terms: "Valid for new customers only. One per household. Shipping and handling fees may apply.",
        eligibility: "Must be 18+ years old and provide valid mailing address."
      },
      {
        title: "Free Dental Cleaning & X-Rays",
        description: "Complete dental cleaning, examination, and digital X-rays for new patients.",
        category: "services",
        provider: "Bright Smile Dental",
        imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 48,
        reviewCount: 1892,
        badgeText: "100% FREE",
        badgeType: "free",
        ctaText: "Book Free Appointment",
        ctaColor: "green",
        featured: true,
        active: true,
        terms: "New patients only. Must schedule within 30 days of claiming offer.",
        eligibility: "Ages 18-65. Not valid with insurance claims."
      },
      {
        title: "Free Premium Dental Insurance",
        description: "3 months of premium dental coverage including cleanings, fillings, and emergencies.",
        category: "insurance",
        provider: "DentaGuard Insurance",
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 47,
        reviewCount: 3256,
        badgeText: "3 MONTHS FREE",
        badgeType: "premium",
        ctaText: "Get Free Coverage",
        ctaColor: "orange",
        featured: true,
        active: true,
        terms: "Auto-renewal after 3 months unless cancelled. Coverage subject to underwriting approval.",
        eligibility: "US residents only. Cannot have active dental insurance."
      },
      {
        title: "Free Whitening Kit & Strips",
        description: "Professional-grade whitening kit with LED light and 14-day whitening strips.",
        category: "products",
        provider: "WhiteSmile Pro",
        imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 46,
        reviewCount: 1567,
        badgeText: "100% FREE",
        badgeType: "free",
        ctaText: "Claim Free Kit",
        ctaColor: "blue",
        featured: true,
        active: true,
        terms: "Limited time offer. Shipping costs $9.95.",
        eligibility: "Age 16+. Not recommended for pregnant women."
      },
      {
        title: "Free Dental Consultation",
        description: "Complete oral health assessment and treatment plan consultation with certified dentist.",
        category: "services",
        provider: "Premier Dental Care",
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 49,
        reviewCount: 987,
        badgeText: "100% FREE",
        badgeType: "free",
        ctaText: "Schedule Free Consult",
        ctaColor: "green",
        featured: true,
        active: true,
        terms: "Consultation only. Treatment costs separate.",
        eligibility: "New patients only. Must have valid ID."
      },
      {
        title: "Free Family Dental Plan",
        description: "2 months free family dental coverage for up to 4 members including preventive care.",
        category: "insurance",
        provider: "FamilyCare Dental",
        imageUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 48,
        reviewCount: 2144,
        badgeText: "60 DAYS FREE",
        badgeType: "premium",
        ctaText: "Start Free Trial",
        ctaColor: "orange",
        featured: true,
        active: true,
        terms: "Family plan covers up to 4 members. Auto-renews at $89/month after trial.",
        eligibility: "US families only. Children must be under 18."
      }
    ];

    sampleOffers.forEach(offer => {
      const id = randomUUID();
      const fullOffer: Offer = {
        ...offer,
        id,
        createdAt: new Date(),
      };
      this.offers.set(id, fullOffer);
    });
  }

  async getOffers(filters?: {
    category?: string;
    featured?: boolean;
    search?: string;
    location?: string;
  }): Promise<Offer[]> {
    let result = Array.from(this.offers.values()).filter(offer => offer.active);

    if (filters?.category) {
      result = result.filter(offer => offer.category === filters.category);
    }

    if (filters?.featured !== undefined) {
      result = result.filter(offer => offer.featured === filters.featured);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(offer => 
        offer.title.toLowerCase().includes(search) ||
        offer.description.toLowerCase().includes(search) ||
        offer.provider.toLowerCase().includes(search)
      );
    }

    if (filters?.location) {
      result = result.filter(offer => 
        !offer.location || offer.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }

    return result.sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async getOffer(id: string): Promise<Offer | undefined> {
    return this.offers.get(id);
  }

  async createOffer(insertOffer: InsertOffer): Promise<Offer> {
    const id = randomUUID();
    const offer: Offer = {
      ...insertOffer,
      id,
      createdAt: new Date(),
    };
    this.offers.set(id, offer);
    return offer;
  }
}

export const storage = new MemStorage();
