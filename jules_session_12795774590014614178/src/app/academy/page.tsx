"use client";

import { Navbar } from "@/components/sections/navbar";
import { SectionHeader, Card } from "@/components/ui/luxury-components";
import { AcademyForm } from "@/components/sections/academy-form";
import { LazyShow } from "@/components/ui/animations";

const courses = [
  {
    title: "Professional Hairdressing",
    duration: "6 Months",
    description: "Master the art of cutting, coloring, and chemical treatments with industry-leading techniques.",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Advanced Makeup Artistry",
    duration: "3 Months",
    description: "From bridal to editorial, learn all aspects of professional makeup application.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop"
  }
];

export default function AcademyPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          title="Luxe Academy" 
          subtitle="Shape your future with elite beauty education." 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mt-16">
          <div className="lg:col-span-2 space-y-12">
            {courses.map((course) => (
              <LazyShow key={course.title}>
                <Card className="flex flex-col md:flex-row p-0 overflow-hidden border-none bg-secondary/30">
                  <div className="md:w-1/2 aspect-video md:aspect-square">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <span className="text-primary text-xs uppercase tracking-widest mb-2">{course.duration}</span>
                    <h3 className="text-3xl font-serif mb-4">{course.title}</h3>
                    <p className="text-muted-foreground mb-6">{course.description}</p>
                    <ul className="text-sm space-y-2 mb-6">
                      <li>• Certification upon completion</li>
                      <li>• Hands-on training</li>
                      <li>• Professional toolkit included</li>
                    </ul>
                  </div>
                </Card>
              </LazyShow>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <h3 className="text-2xl font-serif mb-6 text-center">Enquire Now</h3>
              <AcademyForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
