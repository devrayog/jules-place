"use client";

import { Navbar } from "@/components/sections/navbar";
import { SectionHeader, Card } from "@/components/ui/luxury-components";
import { services } from "@/data/mock-data";
import { LazyShow } from "@/components/ui/animations";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  const categories = ["Salon", "Studio", "Academy"];

  return (
    <main className="min-h-screen pt-32 pb-24">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="Our Services" 
          subtitle="Explore our comprehensive range of beauty and styling services." 
        />

        {categories.map((category) => (
          <div key={category} className="mb-24">
            <h3 className="text-3xl font-serif mb-12 border-b border-primary/30 pb-4 inline-block">{category} Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.filter(s => s.category === category).map((service) => (
                <LazyShow key={service.id}>
                  <Card>
                    <div className="aspect-video mb-6 overflow-hidden">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                    </div>
                    <h4 className="text-xl font-serif mb-2">{service.title}</h4>
                    <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-primary font-bold">{service.price}</span>
                      <Button variant="outline" size="sm">Book Now</Button>
                    </div>
                  </Card>
                </LazyShow>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
