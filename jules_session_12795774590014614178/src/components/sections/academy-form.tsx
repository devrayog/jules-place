"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { useConfig } from "@/context/config-context";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export function AcademyForm({ courseTitle }: { courseTitle?: string }) {
  const { config } = useConfig();
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      course: courseTitle || "",
    }
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      // Save to database via API
      await fetch('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
      });
      
      // Redirect to WhatsApp
      const whatsappMessage = `Hello, I am interested in the ${data.course}. \nName: ${data.name} \nEmail: ${data.email} \nMessage: ${data.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      window.open(`https://wa.me/${config.whatsappNumber}?text=${encodedMessage}`, '_blank');
    } catch (error) {
      console.error("Failed to send enquiry", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-8 border border-border">
      <div>
        <label className="block text-xs uppercase tracking-widest mb-2">Full Name</label>
        <input 
          {...register("name")}
          className="w-full bg-background border border-border p-3 focus:border-primary outline-none transition-colors"
          placeholder="John Doe"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest mb-2">Email Address</label>
        <input 
          {...register("email")}
          className="w-full bg-background border border-border p-3 focus:border-primary outline-none transition-colors"
          placeholder="john@example.com"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest mb-2">Interested Course</label>
        <select 
          {...register("course")}
          className="w-full bg-background border border-border p-3 focus:border-primary outline-none transition-colors"
        >
          <option value="">Select a course</option>
          <option value="Professional Hairdressing">Professional Hairdressing</option>
          <option value="Advanced Makeup Artistry">Advanced Makeup Artistry</option>
          <option value="Salon Management">Salon Management</option>
        </select>
        {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course.message}</p>}
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest mb-2">Message</label>
        <textarea 
          {...register("message")}
          rows={4}
          className="w-full bg-background border border-border p-3 focus:border-primary outline-none transition-colors"
          placeholder="Tell us about your goals..."
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" className="w-full" size="lg">Send Enquiry & WhatsApp</Button>
    </form>
  );
}
