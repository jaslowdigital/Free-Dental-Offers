import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import OfferCard from "@/components/offer-card";
import SearchBar from "@/components/search-bar";
import CategoryTabs from "@/components/category-tabs";
import NewsletterSignup from "@/components/newsletter-signup";
import TrustSection from "@/components/trust-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Package, UserCheck, Shield } from "lucide-react";
import type { Offer } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const { data: offers, isLoading } = useQuery<Offer[]>({
    queryKey: ["/api/offers", { 
      featured: true,
      search: searchQuery || undefined,
      location: searchLocation || undefined,
      category: activeCategory === "all" ? undefined : activeCategory
    }],
  });

  const handleSearch = (query: string, location: string) => {
    setSearchQuery(query);
    setSearchLocation(location);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  const categoryStats = [
    { 
      title: "Free Dental Products", 
      description: "Toothbrushes, whitening kits, floss, mouthwash, and more premium dental products.",
      icon: Package,
      color: "bg-dental-green",
      count: "247 Active Offers",
      href: "/products"
    },
    { 
      title: "Free Dental Services", 
      description: "Cleanings, checkups, consultations, X-rays, and emergency dental care.",
      icon: UserCheck,
      color: "bg-dental-blue",
      count: "183 Active Offers",
      href: "/services"
    },
    { 
      title: "Free Dental Insurance", 
      description: "Trial periods, free months, and discounted dental insurance plans for individuals and families.",
      icon: Shield,
      color: "bg-savings-orange",
      count: "92 Active Offers",
      href: "/insurance"
    }
  ];

  return (
    <div className="min-h-screen bg-trust-bg">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dental-blue to-dental-green text-white py-16" data-testid="hero-section">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4" data-testid="text-hero-title">
            FREE Dental Care
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="text-hero-subtitle">
            Find amazing free dental offers near you
          </p>
          
          <SearchBar onSearch={handleSearch} />

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <Badge className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full" data-testid="badge-free-offers">
              🦷 100% Free Offers
            </Badge>
            <Badge className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full" data-testid="badge-trusted-providers">
              🏆 Trusted Providers
            </Badge>
            <Badge className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full" data-testid="badge-local-national">
              📍 Local & National
            </Badge>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <CategoryTabs 
        activeCategory={activeCategory} 
        onCategoryChange={handleCategoryChange}
      />

      {/* Featured Offers Grid */}
      <section id="featured" className="py-16" data-testid="featured-offers">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-featured-heading">
              Featured Free Dental Offers
            </h3>
            <p className="text-xl text-gray-600" data-testid="text-featured-subtitle">
              Limited time offers from trusted dental providers
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse" data-testid={`skeleton-offer-${i}`}>
                  <div className="w-full h-48 bg-gray-200"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-10 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : offers && offers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="offers-grid">
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="no-offers-message">
              <p className="text-xl text-gray-600">No offers found matching your search criteria.</p>
              <p className="text-gray-500 mt-2">Try adjusting your filters or search terms.</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/products">
              <Button className="bg-dental-blue hover:bg-dental-blue-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors" data-testid="button-view-all-offers">
                View All Free Offers <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <section className="bg-light-blue-bg py-16" data-testid="category-sections">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-categories-heading">
              Browse by Category
            </h3>
            <p className="text-xl text-gray-600" data-testid="text-categories-subtitle">
              Find exactly what you need for your dental health
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categoryStats.map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow" data-testid={`category-card-${index}`}>
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4" data-testid={`text-category-title-${index}`}>
                    {category.title}
                  </h4>
                  <p className="text-gray-600 mb-6" data-testid={`text-category-description-${index}`}>
                    {category.description}
                  </p>
                  <div className="text-sm text-gray-500 mb-6">
                    <Badge className={`${category.color} text-white px-2 py-1 rounded-full`} data-testid={`badge-category-count-${index}`}>
                      {category.count}
                    </Badge>
                  </div>
                  <Link href={category.href}>
                    <Button 
                      className={`w-full ${category.color} hover:opacity-90 text-white py-3 rounded-lg font-semibold transition-colors`}
                      data-testid={`button-browse-category-${index}`}
                    >
                      Browse {category.title.split(' ')[1]} {category.title.split(' ')[2]}
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <TrustSection />

      {/* Newsletter Signup */}
      <NewsletterSignup />

      <Footer />
    </div>
  );
}
