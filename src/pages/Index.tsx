import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductModal } from "@/components/products/ProductModal";
import { ScrollAnimated, ScrollAnimatedStagger } from "@/components/ui/ScrollAnimated";
import { CountUp } from "@/components/ui/CountUp";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { products } from "@/data/products";
import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { siteConfig } from "@/lib/seo";
import { 
  Leaf, 
  Droplets, 
  Users, 
  MapPin, 
  TrendingUp,
  ChevronRight,
  Sprout,
  Shield,
  Handshake
} from "lucide-react";
import type { Product } from "@/components/products/ProductCard";

import heroImage from "@/assets/field-1.jpg";
import field2 from "@/assets/field-2.jpg";
import field3 from "@/assets/field-3.jpg";

const stats = [
  { icon: Users, value: "6,000+", label: "Farmers Served" },
  { icon: MapPin, value: "10", label: "Provinces Covered" },
  { icon: TrendingUp, value: "30%", label: "Market Share" },
  { icon: Leaf, value: "7+", label: "Bio Products" },
];

const services = [
  {
    icon: Sprout,
    title: "Private Extension Services",
    description: "Expert agricultural advisory and training for farmers across Zambia.",
  },
  {
    icon: Droplets,
    title: "Irrigation Technologies",
    description: "Low-cost, appropriate irrigation and water reticulation systems.",
  },
  {
    icon: Shield,
    title: "Biological Products",
    description: "Research, production, and distribution of organic farming solutions.",
  },
  {
    icon: Handshake,
    title: "Value Chain Services",
    description: "Commodity aggregation and market linkage for smallholder farmers.",
  },
];

export default function Index() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const featuredProducts = products.slice(0, 4);

  const seoConfig = {
    title: "Exotic Green Power Enterprise Limited | Sustainable Agriculture Zambia",
    description: "Leading provider of eco-friendly bio fertilizers, organic pest control, and sustainable agriculture solutions in Zambia. Boost crop yields naturally with HYPER FEED, VH BIOCALCIUM, and more.",
    keywords: siteConfig.keywords,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": siteConfig.name,
      "description": siteConfig.description,
      "url": siteConfig.url,
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${siteConfig.url}/products?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    }
  };

  return (
    <>
      <SEOHead config={seoConfig} type="website" />
      <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/60" />
        </div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium mb-6">
              🌱 Sustainable Bio Solutions
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Healthier Crops,
              <br />
              <span className="text-secondary">Stronger Yields</span>
            </h1>
            <p className="text-lg text-white/90 mb-8 leading-relaxed max-w-xl">
              We develop and supply advanced biological fertilizers, soil conditioners, 
              and crop protection solutions designed to improve productivity while protecting 
              the environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products">
                <Button className="btn-primary text-lg px-8 py-6">
                  Explore Products
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  variant="outline" 
                  className="text-lg px-8 py-6 border-white/30 text-white hover:bg-white/10 hover:text-white"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <ScrollAnimated animation="fade-up" className="relative -mt-16 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-card shadow-lg border-0">
                <CardContent className="p-6 text-center">
                  <AnimatedIcon 
                    icon={stat.icon} 
                    animationType="bounce"
                    delay={index * 200}
                    className="h-8 w-8 text-primary mx-auto mb-3" 
                  />
                  <CountUp 
                    end={stat.value} 
                    duration={2000}
                    className="text-3xl font-bold text-foreground mb-1"
                  />
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ScrollAnimated>

      {/* About Preview */}
      <ScrollAnimated animation="fade-left" className="section-padding bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Leading Agricultural Innovation in Zambia
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Exotic Green Power Enterprises Limited is a wholly Zambian-owned 
                agribusiness company incorporated on 24 July 2021. We specialize in 
                sustainable, climate-smart, and organic agricultural solutions with 
                a strong footprint across all 10 provinces of Zambia.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our mission is to improve plant health and farm productivity through 
                sustainable biological solutions, modern irrigation technologies, and 
                reliable private extension services that enhance farmer incomes and resilience.
              </p>
              <Link to="/about">
                <Button variant="outline" className="group">
                  Learn More About Us
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <ScrollAnimated animation="fade-right" delay={200}>
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={field2} 
                  alt="Agricultural field" 
                  className="rounded-lg shadow-lg w-full h-48 object-cover"
                />
                <img 
                  src={field3} 
                  alt="Irrigation system" 
                  className="rounded-lg shadow-lg w-full h-48 object-cover mt-8"
                />
              </div>
            </ScrollAnimated>
          </div>
        </div>
      </ScrollAnimated>

      {/* Services Preview */}
      <ScrollAnimated animation="fade-up" className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Comprehensive Agricultural Solutions
            </h2>
            <p className="text-muted-foreground">
              From farm-level extension services to value chain development, 
              we provide end-to-end support for agricultural success.
            </p>
          </div>
          
          <ScrollAnimatedStagger 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            staggerDelay={150}
          >
            {services.map((service, index) => (
              <Card key={index} className="card-hover border border-border group">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </ScrollAnimatedStagger>
          
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="group">
                View All Services
                <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </ScrollAnimated>

      {/* Featured Products */}
      <ScrollAnimated animation="fade-up" className="section-padding bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Our Products
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Bio Solutions for Every Farm
            </h2>
            <p className="text-muted-foreground">
              Explore our range of biological fertilizers, soil conditioners, 
              and crop protection products designed for sustainable agriculture.
            </p>
          </div>
          
          <ScrollAnimatedStagger 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            staggerDelay={150}
          >
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onViewDetails={setSelectedProduct}
              />
            ))}
          </ScrollAnimatedStagger>
          
          <div className="text-center mt-10">
            <Link to="/products">
              <Button className="btn-primary">
                View All Products
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </ScrollAnimated>

      {/* CTA Section */}
      <ScrollAnimated animation="scale" className="gradient-hero py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Join 6,000+ farmers across Zambia who are already benefiting from 
            our sustainable agricultural solutions. Get in touch today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="btn-primary text-lg px-8 py-6">
                Get a Free Quote
              </Button>
            </Link>
            <a 
              href="https://wa.me/260977827164?text=Hello!%20I'm%20interested%20in%20your%20agricultural%20products."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                variant="outline" 
                className="text-lg px-8 py-6 border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </ScrollAnimated>

      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      </Layout>
    </>
  );
}
