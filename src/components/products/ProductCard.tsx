import { Leaf, Droplets, Bug, FlaskConical } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Product {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  application: string;
  icon: "fertilizer" | "pesticide" | "soil" | "microbial";
}

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const iconMap = {
  fertilizer: Leaf,
  pesticide: Bug,
  soil: Droplets,
  microbial: FlaskConical,
};

const categoryColors: Record<string, string> = {
  "Organic Fertilizer": "bg-primary/10 text-primary",
  "Biological Crop Protection": "bg-accent/10 text-accent",
  "Soil Conditioner": "bg-harvest/20 text-charcoal",
  "Bio-Microbial Enhancer": "bg-primary/10 text-primary",
  "Biological Bactericide": "bg-accent/10 text-accent",
  "Biological Fungicide": "bg-harvest/20 text-charcoal",
  "Nutrient Supplement": "bg-secondary/20 text-charcoal",
};

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const Icon = iconMap[product.icon];

  return (
    <Card className="group card-hover bg-card border border-border overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Icon className="h-6 w-6" />
          </div>
          <Badge
            variant="secondary"
            className={categoryColors[product.category] || "bg-muted text-muted-foreground"}
          >
            {product.category}
          </Badge>
        </div>
        <CardTitle className="text-lg font-bold text-foreground mt-4 group-hover:text-primary transition-colors">
          {product.name}
        </CardTitle>
        <CardDescription className="text-muted-foreground text-sm line-clamp-2">
          {product.shortDescription}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="space-y-1 mb-4">
          {product.benefits.slice(0, 3).map((benefit, index) => (
            <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {benefit}
            </li>
          ))}
        </ul>
        <Button
          onClick={() => onViewDetails(product)}
          variant="outline"
          className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:border-secondary transition-colors"
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
