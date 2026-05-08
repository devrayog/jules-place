export interface SiteConfig {
  name: string;
  logo: string;
  primaryColor: string;
  whatsappNumber: string;
  email: string;
  address: string;
  socials: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    backgroundImage: string;
  };
}

export const initialConfig: SiteConfig = {
  name: "Luxe Studio & Academy",
  logo: "/logo.png",
  primaryColor: "#d4af37",
  whatsappNumber: "919999999999",
  email: "contact@luxesalon.com",
  address: "123 Luxury Lane, Metro City",
  socials: {
    instagram: "https://instagram.com/luxesalon",
    facebook: "https://facebook.com/luxesalon",
  },
  hero: {
    title: "Artistry in Every Detail",
    subtitle: "Experience the pinnacle of beauty and professional training in our world-class studio and academy.",
    cta: "Book Appointment",
    backgroundImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop",
  },
};

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  category: "Salon" | "Studio" | "Academy";
  image: string;
}

export const services: Service[] = [
  {
    id: "1",
    title: "Luxury Hair Styling",
    description: "Expert cuts and styling from our master artists.",
    price: "Starts from $50",
    category: "Salon",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Bridal Makeup",
    description: "Exquisite bridal makeup for your special day.",
    price: "Contact for Quote",
    category: "Studio",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Professional Hairdressing Course",
    description: "Master the art of hairdressing with our 6-month intensive course.",
    price: "$2000",
    category: "Academy",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop",
  },
];
