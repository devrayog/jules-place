"use client";

import { SectionHeader, Card } from "@/components/ui/luxury-components";
import { services } from "@/data/mock-data";
import { LazyShow } from "@/components/ui/animations";
import { Button } from "@/components/ui/button";

export function FeaturedServices() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Our Premium Services" 
          subtitle="Discover a world of beauty and relaxation tailored specifically for your needs." 
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <LazyShow key={service.id}>
              <Card className="h-full flex flex-col">
                <div className="aspect-[4/5] mb-6 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="text-primary text-xs uppercase tracking-widest mb-2 block">{service.category}</span>
                <h3 className="text-2xl font-serif mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-bold text-primary">{service.price}</span>
                  <Button variant="ghost" size="sm">Details</Button>
                </div>
              </Card>
            </LazyShow>
          ))}
        </div>
      </div>
    </section>
  );
}
