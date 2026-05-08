"use client";

import { Navbar } from "@/components/sections/navbar";
import { SectionHeader } from "@/components/ui/luxury-components";
import { LazyShow } from "@/components/ui/animations";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="Contact Us" 
          subtitle="Get in touch for appointments, enquiries, or career opportunities." 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          <LazyShow>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-serif text-primary mb-2 uppercase tracking-widest">Visit Us</h3>
                <p className="text-muted-foreground">123 Luxury Lane, Metro City, India 400001</p>
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2 uppercase tracking-widest">Call or WhatsApp</h3>
                <p className="text-muted-foreground">+91 99999 99999</p>
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2 uppercase tracking-widest">Email</h3>
                <p className="text-muted-foreground">contact@luxestudio.com</p>
              </div>
              <div>
                <h3 className="text-xl font-serif text-primary mb-2 uppercase tracking-widest">Hours</h3>
                <p className="text-muted-foreground">Mon - Sat: 10:00 AM - 8:00 PM</p>
                <p className="text-muted-foreground">Sun: 11:00 AM - 6:00 PM</p>
              </div>
            </div>
          </LazyShow>

          <LazyShow>
             <form className="space-y-6 bg-secondary/20 p-8 border border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input className="bg-background border border-border p-4 outline-none focus:border-primary" placeholder="Name" />
                  <input className="bg-background border border-border p-4 outline-none focus:border-primary" placeholder="Email" />
                </div>
                <input className="w-full bg-background border border-border p-4 outline-none focus:border-primary" placeholder="Subject" />
                <textarea rows={6} className="w-full bg-background border border-border p-4 outline-none focus:border-primary" placeholder="Message" />
                <Button className="w-full" size="lg">Send Message</Button>
             </form>
          </LazyShow>
        </div>
      </div>
    </main>
  );
}
