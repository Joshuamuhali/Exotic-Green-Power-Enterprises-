import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import field1 from "@/assets/field-1.jpg";
import field2 from "@/assets/field-2.jpg";
import field3 from "@/assets/field-3.jpg";
import field4 from "@/assets/field-4.jpg";
import field5 from "@/assets/field-5.jpg";
import field6 from "@/assets/field-6.jpg";
import field7 from "@/assets/field-7.jpg";

const galleryImages = [
  { src: field1, alt: "Agricultural field irrigation", caption: "Modern irrigation solutions in action" },
  { src: field2, alt: "Crop field", caption: "Healthy crops through biological solutions" },
  { src: field3, alt: "Water reticulation system", caption: "Water reticulation system installation" },
  { src: field4, alt: "Field operations", caption: "Extension services in the field" },
  { src: field5, alt: "Irrigation installation", caption: "Drip irrigation system setup" },
  { src: field6, alt: "Farmer training", caption: "Farmer capacity building programs" },
  { src: field7, alt: "Agricultural project", caption: "Supporting smallholder farmers" },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openImage = (index: number) => setSelectedIndex(index);
  const closeImage = () => setSelectedIndex(null);
  
  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? galleryImages.length - 1 : selectedIndex - 1);
    }
  };
  
  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === galleryImages.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium mb-6">
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Gallery
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              See our work across Zambia's agricultural landscape — from irrigation 
              installations to farmer training programs.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg"
                onClick={() => openImage(index)}
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{image.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={selectedIndex !== null} onOpenChange={closeImage}>
        <DialogContent className="max-w-4xl p-0 bg-black/95 border-0">
          <div className="relative">
            <button 
              onClick={closeImage}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            
            {selectedIndex !== null && (
              <>
                <img 
                  src={galleryImages[selectedIndex].src} 
                  alt={galleryImages[selectedIndex].alt}
                  className="w-full max-h-[80vh] object-contain"
                />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-lg text-center">
                    {galleryImages[selectedIndex].caption}
                  </p>
                  <p className="text-white/60 text-sm text-center mt-2">
                    {selectedIndex + 1} of {galleryImages.length}
                  </p>
                </div>
                
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 text-white hover:bg-white/20"
                  onClick={goToPrevious}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 text-white hover:bg-white/20"
                  onClick={goToNext}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* CTA */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Want to See Our Solutions on Your Farm?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Contact us to learn how we can help transform your agricultural 
            operations with sustainable bio-solutions.
          </p>
          <a 
            href="https://wa.me/260977827164?text=Hello!%20I%20saw%20your%20gallery%20and%20I'm%20interested%20in%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="btn-primary">
              Contact Us Today
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
}
