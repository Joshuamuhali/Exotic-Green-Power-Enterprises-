import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, 
  MapPin, 
  Target, 
  Eye, 
  Heart,
  Leaf,
  Award,
  Lightbulb,
  Handshake
} from "lucide-react";

import field4 from "@/assets/field-4.jpg";
import field5 from "@/assets/field-5.jpg";
import field6 from "@/assets/field-6.jpg";

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Environmental stewardship in everything we do.",
  },
  {
    icon: Users,
    title: "Farmer-Centered",
    description: "Putting farmers at the heart of our service delivery.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Practical knowledge and contemporary solutions.",
  },
  {
    icon: Award,
    title: "Integrity",
    description: "Professionalism and honesty in all dealings.",
  },
  {
    icon: Handshake,
    title: "Inclusive Development",
    description: "Value chain partnerships that benefit all stakeholders.",
  },
];

const milestones = [
  { year: "2021", title: "Company Founded", description: "Incorporated in the Republic of Zambia on 24th July 2021" },
  { year: "2022", title: "Provincial Expansion", description: "Extended services to all 10 provinces of Zambia" },
  { year: "2023", title: "6,000+ Farmers", description: "Reached milestone of serving over 6,000 smallholder farmers" },
  { year: "2024", title: "Market Leadership", description: "Achieved 30% market share in biological inputs distribution" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium mb-6">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Empowering Zambian Agriculture Through Innovation
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              Exotic Green Power Enterprises Limited is a wholly Zambian-owned 
              agribusiness company focused on sustainable, climate-smart, and 
              organic agricultural solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Exotic Green Power Enterprises Limited was incorporated in the 
                  Republic of Zambia on <strong className="text-foreground">24 July 2021</strong> as 
                  a limited company by shares. The company is 100% owned and managed 
                  by Zambian directors and operates with a strong focus on sustainable, 
                  climate-smart, and organic agricultural solutions.
                </p>
                <p>
                  We have established ourselves as a key private-sector player in 
                  agricultural extension services, biological inputs, irrigation 
                  technologies, and value chain development, with a strong footprint 
                  across Zambia.
                </p>
                <p>
                  Our headquarters is located on <strong className="text-foreground">Plot 2098, 
                  Second Floor, Cairo Road</strong>, in the heart of Lusaka's Central 
                  Business District, positioning us at the center of Zambia's 
                  agricultural commerce.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src={field4} 
                alt="Field operations" 
                className="rounded-lg shadow-lg w-full h-40 object-cover"
              />
              <img 
                src={field5} 
                alt="Irrigation installation" 
                className="rounded-lg shadow-lg w-full h-40 object-cover mt-8"
              />
              <img 
                src={field6} 
                alt="Farmer training" 
                className="rounded-lg shadow-lg w-full h-40 object-cover col-span-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="h-2 bg-primary" />
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To become a leading African agribusiness delivering innovative, 
                  sustainable, and value-driven agricultural solutions that empower 
                  farmers and strengthen food systems.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="h-2 bg-secondary" />
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To improve plant health and farm productivity through sustainable 
                  biological solutions, modern irrigation technologies, and reliable 
                  private extension services that enhance farmer incomes and resilience.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Our Core Values
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="card-hover border border-border text-center group">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Users className="h-10 w-10 text-secondary mx-auto mb-3" />
              <p className="text-4xl font-bold text-white mb-1">6,000+</p>
              <p className="text-white/80">Farmers Served</p>
            </div>
            <div>
              <MapPin className="h-10 w-10 text-secondary mx-auto mb-3" />
              <p className="text-4xl font-bold text-white mb-1">10</p>
              <p className="text-white/80">Provinces Covered</p>
            </div>
            <div>
              <Heart className="h-10 w-10 text-secondary mx-auto mb-3" />
              <p className="text-4xl font-bold text-white mb-1">30%</p>
              <p className="text-white/80">Market Share</p>
            </div>
            <div>
              <Leaf className="h-10 w-10 text-secondary mx-auto mb-3" />
              <p className="text-4xl font-bold text-white mb-1">7+</p>
              <p className="text-white/80">Bio Products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Key Milestones
            </h2>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="font-bold text-foreground text-lg">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Meet Our CEO
            </h2>
          </div>
          
          <Card className="max-w-2xl mx-auto border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
                <Users className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Victor Himbayi</h3>
              <p className="text-primary font-medium mb-4">Chief Executive Officer</p>
              <p className="text-muted-foreground leading-relaxed">
                Under Mr. Himbayi's leadership, Exotic Green Power Enterprises has grown 
                to become a trusted name in Zambia's agricultural sector, serving over 
                6,000 farmers across all 10 provinces with sustainable bio-agricultural 
                solutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
