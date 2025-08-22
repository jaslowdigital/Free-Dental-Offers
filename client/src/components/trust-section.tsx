import { Award, Lock, Star, Headphones } from "lucide-react";

export default function TrustSection() {
  const trustItems = [
    {
      icon: Award,
      title: "Verified Providers",
      description: "All dental providers are licensed and background-checked",
      color: "bg-dental-blue"
    },
    {
      icon: Lock,
      title: "Secure & Safe",
      description: "Your personal information is protected with bank-level security",
      color: "bg-dental-green"
    },
    {
      icon: Star,
      title: "Quality Guaranteed",
      description: "Only high-rated providers with excellent customer reviews",
      color: "bg-savings-orange"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Our customer support team is always here to help",
      color: "bg-gold-badge"
    }
  ];

  const stats = [
    { icon: "👥", label: "Over 500K+ Happy Customers", color: "text-dental-blue" },
    { icon: "🎁", label: "$50M+ in Savings Delivered", color: "text-dental-green" },
    { icon: "👍", label: "4.8/5 Average Rating", color: "text-savings-orange" },
  ];

  return (
    <section className="py-16" data-testid="trust-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-trust-heading">
            Why Trust FreeDentalOffers.com?
          </h3>
          <p className="text-xl text-gray-600" data-testid="text-trust-subtitle">
            Your dental health is our priority
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center" data-testid={`trust-item-${index}`}>
                <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2" data-testid={`text-trust-title-${index}`}>
                  {item.title}
                </h4>
                <p className="text-gray-600" data-testid={`text-trust-description-${index}`}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center" data-testid={`stat-${index}`}>
                <span className={`text-lg mr-2 ${stat.color}`}>{stat.icon}</span>
                <span data-testid={`text-stat-${index}`}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
