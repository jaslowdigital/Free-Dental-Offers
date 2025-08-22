import { Button } from "@/components/ui/button";
import { Star, Package, UserCheck, Shield } from "lucide-react";

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  const categories = [
    { id: "all", label: "All Offers", icon: Star },
    { id: "products", label: "Free Products", icon: Package },
    { id: "services", label: "Free Services", icon: UserCheck },
    { id: "insurance", label: "Free Insurance", icon: Shield },
  ];

  return (
    <section className="bg-white py-8 border-b" data-testid="category-tabs">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            
            return (
              <Button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                  isActive
                    ? "bg-dental-blue text-white hover:bg-dental-blue-dark"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                data-testid={`button-category-${category.id}`}
              >
                <Icon size={16} className="mr-2" />
                {category.label}
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
