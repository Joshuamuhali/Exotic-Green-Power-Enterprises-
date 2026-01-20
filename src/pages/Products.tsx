import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductModal } from "@/components/products/ProductModal";
import { products, productCategories } from "@/data/products";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import type { Product } from "@/components/products/ProductCard";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  const seoConfig = {
    title: "Bio Fertilizers & Organic Products | Sustainable Agriculture Zambia",
    description: "Complete range of eco-friendly bio fertilizers, organic pesticides, and soil conditioners. HYPER FEED, VH BIOCALCIUM, VH BIO PESTICIDE and more for sustainable farming.",
    keywords: [
      "bio fertilizers Zambia",
      "organic farming products",
      "HYPER FEED fertilizer",
      "VH BIOCALCIUM",
      "VH BIO PESTICIDE",
      "sustainable agriculture products",
      "biological crop protection",
      "soil conditioners"
    ],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Bio Fertilizers and Organic Products",
      "description": "Complete range of sustainable agriculture products",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": products.map((product, index) => ({
          "@type": "Product",
          "position": index + 1,
          "name": product.name,
          "description": product.description,
          "category": product.category
        }))
      }
    }
  };

  return (
    <>
      <SEOHead config={seoConfig} type="website" />
      <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium mb-6">
              Product Catalogue
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Bio Solutions for Healthier Crops & Soil
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              Explore our range of biological fertilizers, soil conditioners, 
              and crop protection products designed for sustainable agriculture.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border bg-background sticky top-16 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {productCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-primary/10 hover:text-primary"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              {selectedCategory !== "All" && ` in "${selectedCategory}"`}
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No products found in this category.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => setSelectedCategory("All")}
              >
                View All Products
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Need Help Choosing the Right Product?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Our agricultural experts are ready to help you select the best 
            solutions for your specific crop and soil conditions.
          </p>
          <a 
            href="https://wa.me/260977827164?text=Hello!%20I%20need%20help%20choosing%20the%20right%20product%20for%20my%20farm."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="btn-primary">
              Chat with an Expert
            </Button>
          </a>
        </div>
      </section>

      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      </Layout>
    </>
  );
}
