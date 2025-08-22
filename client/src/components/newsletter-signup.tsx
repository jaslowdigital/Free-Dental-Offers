import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate newsletter signup
    toast({
      title: "Successfully subscribed!",
      description: "You'll receive the latest free dental offers in your inbox.",
    });
    setEmail("");
  };

  return (
    <section className="bg-gradient-to-r from-dental-blue to-dental-green text-white py-16" data-testid="newsletter-signup">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold mb-4" data-testid="text-newsletter-heading">
          Never Miss a Free Dental Offer
        </h3>
        <p className="text-xl mb-8 opacity-90" data-testid="text-newsletter-description">
          Get the latest free dental offers delivered to your inbox
        </p>
        
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-white border-0"
                data-testid="input-newsletter-email"
                required
              />
              <Button 
                type="submit"
                className="bg-savings-orange hover:bg-savings-orange-dark text-white px-8 py-4 rounded-lg font-semibold transition-colors"
                data-testid="button-newsletter-subscribe"
              >
                <Mail size={20} className="mr-2" />
                Subscribe Free
              </Button>
            </div>
          </form>
          <p className="text-sm opacity-75 mt-4" data-testid="text-newsletter-privacy">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
