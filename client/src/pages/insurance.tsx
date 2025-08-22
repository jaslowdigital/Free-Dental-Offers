import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import OfferCard from "@/components/offer-card";
import SearchBar from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import type { Offer } from "@shared/schema";

export default function Insurance() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  const { data: offers, isLoading } = useQuery<Offer[]>({
    queryKey: ["/api/offers", { 
      category: "insurance",
      search: searchQuery || undefined,
      location: searchLocation || undefined
    }],
  });

  const handleSearch = (query: string, location: string) => {
    setSearchQuery(query);
    setSearchLocation(location);
  };

  return (
    <div className="min-h-screen bg-trust-bg">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-savings-orange to-dental-blue text-white py-16" data-testid="insurance-header">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-4">
            <Shield size={48} className="mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold" data-testid="text-insurance-title">
              Free Dental Insurance
            </h1>
          </div>
          <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="text-insurance-subtitle">
            Comprehensive dental coverage with free trial periods and special offers
          </p>
          
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Insurance Grid */}
      <section className="py-16" data-testid="insurance-grid">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900" data-testid="text-results-title">
                Free Insurance Offers
              </h2>
              {offers && (
                <p className="text-gray-600" data-testid="text-results-count">
                  {offers.length} offers available
                </p>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse" data-testid={`skeleton-insurance-${i}`}>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="insurance-list">
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="no-insurance-message">
              <Shield size={64} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No insurance offers found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search terms or check back later for new offers.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSearchLocation("");
                }}
                className="bg-savings-orange hover:bg-savings-orange-dark text-white"
                data-testid="button-clear-search"
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
