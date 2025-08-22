import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { Link } from "wouter";
import type { Offer } from "@shared/schema";

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating / 10);
    const hasHalfStar = (rating % 10) >= 5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" size={14} className="fill-yellow-400 text-yellow-400" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={14} className="text-gray-300" />);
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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "products":
        return "📦";
      case "services":
        return "👨‍⚕️";
      case "insurance":
        return "🛡️";
      default:
        return "💎";
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "products":
        return "FREE PRODUCT";
      case "services":
        return "FREE SERVICE";
      case "insurance":
        return "FREE INSURANCE";
      default:
        return "FREE OFFER";
    }
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow" data-testid={`card-offer-${offer.id}`}>
      <div className="relative">
        <img 
          src={offer.imageUrl} 
          alt={offer.title}
          className="w-full h-48 object-cover"
          data-testid={`img-offer-${offer.id}`}
        />
        <div className="absolute top-4 left-4">
          <Badge className={`${getBadgeVariant(offer.badgeType)} font-bold text-sm`} data-testid={`badge-${offer.id}`}>
            {offer.badgeText}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center mb-2">
          <span className="text-lg mr-2" data-testid={`icon-category-${offer.id}`}>
            {getCategoryIcon(offer.category)}
          </span>
          <span className="text-sm text-gray-500 font-medium" data-testid={`text-category-${offer.id}`}>
            {getCategoryLabel(offer.category)}
          </span>
        </div>
        
        <h4 className="text-xl font-bold text-gray-900 mb-2" data-testid={`text-title-${offer.id}`}>
          {offer.title}
        </h4>
        
        <p className="text-gray-600 mb-4" data-testid={`text-description-${offer.id}`}>
          {offer.description}
        </p>
        
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400 text-sm mr-2" data-testid={`rating-stars-${offer.id}`}>
            {renderStars(offer.rating)}
          </div>
          <span className="text-sm text-gray-500" data-testid={`text-rating-${offer.id}`}>
            {(offer.rating / 10).toFixed(1)} ({offer.reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-500">Provider:</span>
            <span className="font-semibold text-gray-900" data-testid={`text-provider-${offer.id}`}>
              {offer.provider}
            </span>
          </div>
          <Link href={`/offer/${offer.id}`}>
            <Button 
              className={`w-full font-semibold transition-colors ${getButtonColor(offer.ctaColor)}`}
              data-testid={`button-cta-${offer.id}`}
            >
              {offer.ctaText}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
