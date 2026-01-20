export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage?: string;
  structuredData?: any;
}

export const siteConfig = {
  name: "Exotic Green Power Enterprise Limited",
  url: "https://exoticgreenpower.com",
  description: "Leading provider of eco-friendly bio fertilizers, organic pest control, and sustainable agriculture solutions in Zambia",
  keywords: [
    "bio fertilizers Zambia",
    "organic farming solutions",
    "sustainable agriculture",
    "HYPER FEED fertilizer",
    "VH BIOCALCIUM",
    "VH BIO PESTICIDE",
    "VH MICRO ALKALINER",
    "VH MICRO ORGANISMS",
    "VREEN BIOCIDE",
    "DEAV BIOCIDE",
    "eco-friendly pest control",
    "soil conditioning Zambia",
    "biological crop protection",
    "renewable agriculture products"
  ],
  address: {
    street: "Farmers' Complex, Stand No. 12",
    city: "Lusaka",
    country: "Zambia",
    postalCode: "10101"
  },
  phone: "+260 211 123456",
  email: "info@exoticgreenpower.com"
};

export const productPages: Record<string, SEOConfig> = {
  "hyper-feed": {
    title: "HYPER FEED Organic Fertilizer | Sustainable Agriculture Zambia",
    description: "Boost crop yields with HYPER FEED Organic Fertilizer. Safe, eco-friendly, and rich in nutrients for sustainable agriculture in Zambia.",
    keywords: ["HYPER FEED", "organic fertilizer", "liquid fertilizer", "sustainable farming", "crop nutrition Zambia"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "HYPER FEED Organic Fertilizer",
      "description": "Premium organic liquid fertilizer for sustainable agriculture",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Agricultural Fertilizer"
    }
  },
  "vh-biocalcium": {
    title: "VH BIOCALCIUM | Vidoc Bio Solution | Soil Enhancement Zambia",
    description: "Improve soil structure and plant nutrition with VH BIOCALCIUM. Advanced calcium solution for stronger crops and better yields in Zambia.",
    keywords: ["VH BIOCALCIUM", "Vidoc Bio Solution", "calcium fertilizer", "soil enhancement", "crop strength Zambia"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "VH BIOCALCIUM",
      "description": "Advanced biological calcium solution for soil enhancement",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Soil Enhancement"
    }
  },
  "vh-bio-pesticide": {
    title: "VH BIO PESTICIDE | Eco-Friendly Pest Control Zambia",
    description: "Protect crops naturally with VH BIO PESTICIDE. Effective, eco-friendly biological pest control for sustainable farming in Zambia.",
    keywords: ["VH BIO PESTICIDE", "biological pest control", "eco-friendly pesticide", "organic crop protection", "sustainable pest management"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "VH BIO PESTICIDE",
      "description": "Eco-friendly biological pest control solution",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Pest Control"
    }
  },
  "vh-micro-alkaliner": {
    title: "VH MICRO ALKALINER | Micro Alkaline Solution | Soil pH Balance Zambia",
    description: "Balance soil pH naturally with VH MICRO ALKALINER. Micro alkaline solution for optimal soil conditions and improved nutrient absorption.",
    keywords: ["VH MICRO ALKALINER", "Micro Alkaline", "soil pH balance", "alkaline solution", "soil conditioning Zambia"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "VH MICRO ALKALINER",
      "description": "Micro alkaline solution for soil pH balance",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Soil Treatment"
    }
  },
  "vh-micro-organisms": {
    title: "VH MICRO ORGANISMS | Beneficial Microbes | Soil Health Zambia",
    description: "Enhance soil fertility with VH MICRO ORGANISMS. Beneficial microbial solution for healthy soil and sustainable crop production.",
    keywords: ["VH MICRO ORGANISMS", "beneficial microbes", "soil fertility", "microbial solution", "organic soil health"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "VH MICRO ORGANISMS",
      "description": "Beneficial microbial solution for soil health",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Soil Biology"
    }
  },
  "vreen-biocide": {
    title: "VREEN BIOCIDE | Biological Disinfectant | Crop Protection Zambia",
    description: "Protect crops with VREEN BIOCIDE. Effective biological disinfectant for disease prevention and crop health management.",
    keywords: ["VREEN BIOCIDE", "biological disinfectant", "crop protection", "disease prevention", "biocidal treatment"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "VREEN BIOCIDE",
      "description": "Biological disinfectant for crop protection",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Crop Protection"
    }
  },
  "deav-biocide": {
    title: "DEAV BIOCIDE | Advanced Biological Treatment | Agricultural Disinfectant Zambia",
    description: "Advanced crop protection with DEAV BIOCIDE. Powerful biological treatment for comprehensive agricultural disinfection.",
    keywords: ["DEAV BIOCIDE", "agricultural disinfectant", "biological treatment", "crop sanitation", "farm protection"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "DEAV BIOCIDE",
      "description": "Advanced biological treatment for agricultural disinfection",
      "brand": {
        "@type": "Brand",
        "name": "Exotic Green Power Enterprise Limited"
      },
      "category": "Agricultural Disinfectant"
    }
  }
};

export const servicePages: Record<string, SEOConfig> = {
  "consulting": {
    title: "Agricultural Consulting Services | Sustainable Farming Expertise Zambia",
    description: "Expert agricultural consulting services for sustainable farming practices. Get personalized guidance on bio fertilizers and organic farming solutions.",
    keywords: ["agricultural consulting", "farming expertise", "sustainable agriculture consulting", "organic farming guidance", "crop management advice"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Agricultural Consulting",
      "description": "Expert consulting for sustainable agriculture",
      "provider": {
        "@type": "Organization",
        "name": "Exotic Green Power Enterprise Limited"
      }
    }
  },
  "training": {
    title: "Sustainable Farming Training | Organic Agriculture Education Zambia",
    description: "Comprehensive training programs on sustainable farming, organic agriculture, and bio fertilizer application for Zambian farmers.",
    keywords: ["farming training", "sustainable agriculture education", "organic farming courses", "bio fertilizer training", "agricultural workshops"],
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Sustainable Farming Training",
      "description": "Training programs for sustainable agriculture",
      "provider": {
        "@type": "Organization",
        "name": "Exotic Green Power Enterprise Limited"
      }
    }
  }
};

export const blogTopics = [
  {
    title: "Top 5 Benefits of Using Bio Fertilizers in Zambia",
    keywords: ["bio fertilizers benefits", "sustainable farming Zambia", "organic agriculture advantages"],
    description: "Discover how bio fertilizers can transform your farming practice with increased yields and environmental benefits."
  },
  {
    title: "How to Improve Soil Health with VH MICRO ORGANISMS",
    keywords: ["soil health", "VH MICRO ORGANISMS", "microbial farming", "soil fertility"],
    description: "Learn about the power of beneficial microbes in creating healthy, productive soil for sustainable agriculture."
  },
  {
    title: "Eco-Friendly Pest Control for Sustainable Farming",
    keywords: ["eco-friendly pest control", "biological pesticides", "sustainable pest management", "organic crop protection"],
    description: "Explore natural pest control methods that protect your crops without harming the environment."
  },
  {
    title: "Understanding Soil pH and the Role of VH MICRO ALKALINER",
    keywords: ["soil pH", "VH MICRO ALKALINER", "soil acidity", "pH balance farming"],
    description: "Master soil pH management and learn how alkaline solutions can improve crop productivity."
  }
];
