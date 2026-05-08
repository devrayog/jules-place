"use client";

import { useConfig } from "@/context/config-context";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { FeaturedServices } from "@/components/sections/featured-services";
import { SectionHeader } from "@/components/ui/luxury-components";
import { LazyShow } from "@/components/ui/animations";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { config } = useConfig();
  
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedServices />
      
      {/* Academy Teaser Section */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <LazyShow>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary" />
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop" 
                alt="Academy" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary" />
            </div>
          </LazyShow>
          
          <LazyShow>
            <SectionHeader 
              title={`${config.name} Academy`} 
              subtitle="Launch your career in the beauty industry with our certified masterclasses." 
              centered={false}
            />
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our academy offers industry-standard training in hair styling, makeup artistry, and salon management. 
              Learn from the best in the business and get hands-on experience with premium products.
            </p>
            <div className="space-y-4 mb-10">
              {['Certified Master Trainers', 'Hands-on Practical Training', 'Placement Assistance', 'International Standards'].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  <span className="text-sm uppercase tracking-wide">{item}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" size="lg">Explore Courses</Button>
          </LazyShow>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center">
        <LazyShow>
          <h2 className="text-5xl font-serif mb-8 italic">Ready to transform?</h2>
          <Button size="lg" className="px-16">Book Your Experience</Button>
        </LazyShow>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-serif font-bold text-luxury">{config.name}</div>
          <div className="flex space-x-6">
            <a href={config.socials.instagram} className="hover:text-primary transition-colors">Instagram</a>
            <a href={config.socials.facebook} className="hover:text-primary transition-colors">Facebook</a>
            <a href="#" className="hover:text-primary transition-colors">YouTube</a>
          </div>
          <p className="text-muted-foreground text-sm">© 2024 {config.name}. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
