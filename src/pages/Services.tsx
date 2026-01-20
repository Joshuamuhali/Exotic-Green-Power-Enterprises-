import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Sprout, 
  Droplets, 
  Bug, 
  Handshake,
  Users,
  ChevronRight,
  CheckCircle
} from "lucide-react";

const services = [
  {
    icon: Sprout,
    title: "Private Extension Services",
    description: "Expert on-farm technical advisory and capacity building for farmers.",
    features: [
      "On-farm technical advisory services",
      "Crop management support for horticulture and general agriculture",
      "Farmer training and capacity building workshops",
      "Adoption support for biological and organic farming practices",
      "Regular farm visits and progress monitoring",
    ],
  },
  {
    icon: Droplets,
    title: "Irrigation Technologies",
    description: "Low-cost, appropriate irrigation solutions for smallholder farmers.",
    features: [
      "Drip irrigation system design and installation",
      "Sprinkler systems for various crop types",
      "Water reticulation and distribution systems",
      "Solar-powered irrigation solutions",
      "System maintenance and support",
    ],
  },
  {
    icon: Bug,
    title: "Biological Product Distribution",
    description: "Research, production, and distribution of organic farming solutions.",
    features: [
      "Probiotic agricultural products",
      "Biological crop protection products",
      "Organic fertilizers and soil conditioners",
      "Bio-microbial soil enhancers",
      "Product application training",
    ],
  },
  {
    icon: Handshake,
    title: "Value Chain & Aggregation",
    description: "Connecting farmers to markets through organized aggregation services.",
    features: [
      "Commodity aggregation and market linkage",
      "Out-grower scheme development and management",
      "Trade facilitation between producers and off-takers",
      "Quality control and grading support",
      "Market information and price advisory",
    ],
  },
  {
    icon: Users,
    title: "Farmer Training Programs",
    description: "Comprehensive training programs for sustainable agriculture practices.",
    features: [
      "Good Agricultural Practices (GAP) training",
      "Biological farming techniques",
      "Irrigation management and water conservation",
      "Post-harvest handling and storage",
      "Financial literacy for farmers",
    ],
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Comprehensive Agricultural Solutions
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              From farm-level extension services to value chain development, 
              we provide end-to-end support for agricultural success across Zambia.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden border border-border">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-5 gap-0">
                    {/* Service Header */}
                    <div className="lg:col-span-2 p-8 bg-primary/5">
                      <div className="flex items-start gap-4">
                        <div className="p-4 rounded-lg bg-primary text-primary-foreground shrink-0">
                          <service.icon className="h-8 w-8" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-2">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Service Features */}
                    <div className="lg:col-span-3 p-8">
                      <h4 className="font-semibold text-foreground mb-4">What We Offer:</h4>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {service.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Our Competitive Advantage
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              "Integrated offering of inputs, extension services, and market linkage",
              "Strong nationwide farmer network across all 10 provinces",
              "Focus on sustainable and organic agricultural solutions",
              "Practical, low-cost technologies suitable for smallholder farmers",
              "Value chain-driven distribution and service delivery model",
              "Experienced team of agricultural professionals",
            ].map((advantage, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <p className="text-muted-foreground">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Whether you're a smallholder farmer, agricultural cooperative, or 
            agribusiness off-taker, we're ready to support your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="btn-primary">
                Get in Touch
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/products">
              <Button 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                View Our Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
