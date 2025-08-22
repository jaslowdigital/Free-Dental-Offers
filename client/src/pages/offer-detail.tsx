import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star, ArrowLeft, MapPin, Clock, CheckCircle } from "lucide-react";
import type { Offer } from "@shared/schema";

export default function OfferDetail() {
  const { id } = useParams<{ id: string }>();
  
  const { data: offer, isLoading, error } = useQuery<Offer>({
    queryKey: ["/api/offers", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-trust-bg">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded mb-4 w-1/3"></div>
              <div className="h-64 bg-gray-200 rounded mb-8"></div>
              <div className="space-y-4">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !offer) {
    return (
      <div className="min-h-screen bg-trust-bg">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-error-title">
              Offer Not Found
            </h1>
            <p className="text-gray-600 mb-8" data-testid="text-error-message">
              The offer you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/">
              <Button className="bg-dental-blue hover:bg-dental-blue-dark text-white" data-testid="button-back-home">
                <ArrowLeft size={20} className="mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating / 10);
    const hasHalfStar = (rating % 10) >= 5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" size={16} className="fill-yellow-400 text-yellow-400" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={16} className="text-gray-300" />);
    }

    return stars;
  };

  const getBadgeVariant = (badgeType: string) => {
    switch (badgeType) {
      case "free":
        return "bg-savings-orange text-white";
      case "limited":
        return "bg-gold-badge text-gray-900";
      case "premium":
        return "bg-gold-badge text-gray-900";
      default:
        return "bg-savings-orange text-white";
    }
  };

  const getButtonColor = (ctaColor: string) => {
    switch (ctaColor) {
      case "blue":
        return "bg-dental-blue hover:bg-dental-blue-dark text-white";
      case "green":
        return "bg-dental-green hover:bg-dental-green-dark text-white";
      case "orange":
        return "bg-savings-orange hover:bg-savings-orange-dark text-white";
      default:
        return "bg-dental-blue hover:bg-dental-blue-dark text-white";
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "products":
        return "Free Product";
      case "services":
        return "Free Service";
      case "insurance":
        return "Free Insurance";
      default:
        return "Free Offer";
    }
  };

  return (
    <div className="min-h-screen bg-trust-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Link href="/">
            <Button variant="ghost" className="mb-6" data-testid="button-back">
              <ArrowLeft size={20} className="mr-2" />
              Back to Offers
            </Button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Offer Image */}
              <div className="relative mb-8">
                <img 
                  src={offer.imageUrl} 
                  alt={offer.title}
                  className="w-full h-96 object-cover rounded-xl"
                  data-testid="img-offer-detail"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={`${getBadgeVariant(offer.badgeType)} font-bold`} data-testid="badge-offer-detail">
                    {offer.badgeText}
                  </Badge>
                </div>
              </div>

              {/* Offer Details */}
              <div>
                <div className="flex items-center mb-4">
                  <Badge variant="outline" className="mr-4" data-testid="text-category-detail">
                    {getCategoryLabel(offer.category)}
                  </Badge>
                  <div className="flex items-center">
                    <MapPin size={16} className="text-gray-500 mr-1" />
                    <span className="text-sm text-gray-500" data-testid="text-location-detail">
                      {offer.location || "Available Nationwide"}
                    </span>
                  </div>
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="text-title-detail">
                  {offer.title}
                </h1>

                <p className="text-xl text-gray-600 mb-6" data-testid="text-description-detail">
                  {offer.description}
                </p>

                {/* Rating */}
                <div className="flex items-center mb-8">
                  <div className="flex text-yellow-400 mr-2" data-testid="rating-stars-detail">
                    {renderStars(offer.rating)}
                  </div>
                  <span className="text-lg font-semibold text-gray-900 mr-2" data-testid="text-rating-detail">
                    {(offer.rating / 10).toFixed(1)}
                  </span>
                  <span className="text-gray-500" data-testid="text-review-count-detail">
                    ({offer.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>

                {/* Terms and Conditions */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center" data-testid="text-terms-heading">
                      <CheckCircle size={20} className="mr-2 text-dental-green" />
                      Terms & Conditions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4" data-testid="text-terms-detail">
                      {offer.terms}
                    </p>
                    {offer.eligibility && (
                      <>
                        <Separator className="my-4" />
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2" data-testid="text-eligibility-heading">
                            Eligibility Requirements:
                          </h4>
                          <p className="text-gray-700" data-testid="text-eligibility-detail">
                            {offer.eligibility}
                          </p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  {/* Provider Info */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid="text-provider-detail">
                      {offer.provider}
                    </h3>
                    <div className="flex items-center justify-center text-sm text-gray-500">
                      <Clock size={16} className="mr-1" />
                      <span data-testid="text-offer-age">
                        Listed {new Date(offer.createdAt!).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <Separator className="mb-6" />

                  {/* CTA Button */}
                  <Button 
                    className={`w-full py-4 text-lg font-semibold transition-colors ${getButtonColor(offer.ctaColor)}`}
                    data-testid="button-claim-offer"
                  >
                    {offer.ctaText}
                  </Button>

                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500" data-testid="text-offer-disclaimer">
                      🔒 Secure offer from verified provider
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
