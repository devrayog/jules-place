"use client";

import { useConfig } from "@/context/config-context";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Settings, BookOpen, Scissors, MessageSquare, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const { config, updateConfig, resetConfig } = useConfig();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("settings");
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("admin-auth");
    if (!auth) {
      router.push("/admin");
    } else {
      setAuthorized(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("admin-auth");
    router.push("/admin");
  };

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-serif text-primary font-bold">LUXE ADMIN</h2>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          {[
            { id: "dashboard", icon: LayoutDashboard, label: "Overview" },
            { id: "settings", icon: Settings, label: "Site Settings" },
            { id: "services", icon: Scissors, label: "Services" },
            { id: "academy", icon: BookOpen, label: "Academy" },
            { id: "enquiries", icon: MessageSquare, label: "Enquiries" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-sm transition-colors text-sm uppercase tracking-wider",
                activeTab === item.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              )}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-500/10 transition-colors text-sm uppercase tracking-wider"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10 overflow-y-auto">
        {activeTab === "settings" && (
          <div className="max-w-4xl">
            <h1 className="text-4xl font-serif mb-8">Site Settings (No-Code Builder)</h1>
            
            <div className="space-y-8">
              <section className="bg-card p-6 border border-border space-y-6">
                <h2 className="text-xl font-serif border-b border-border pb-2">General Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2">Salon Name</label>
                    <input 
                      className="w-full bg-background border border-border p-3 outline-none focus:border-primary"
                      value={config.name}
                      onChange={(e) => updateConfig({ name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2">WhatsApp Number</label>
                    <input 
                      className="w-full bg-background border border-border p-3 outline-none focus:border-primary"
                      value={config.whatsappNumber}
                      onChange={(e) => updateConfig({ whatsappNumber: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              <section className="bg-card p-6 border border-border space-y-6">
                <h2 className="text-xl font-serif border-b border-border pb-2">Hero Section</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2">Hero Title</label>
                    <input 
                      className="w-full bg-background border border-border p-3 outline-none focus:border-primary"
                      value={config.hero.title}
                      onChange={(e) => updateConfig({ hero: { ...config.hero, title: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2">Hero Subtitle</label>
                    <textarea 
                      className="w-full bg-background border border-border p-3 outline-none focus:border-primary"
                      rows={3}
                      value={config.hero.subtitle}
                      onChange={(e) => updateConfig({ hero: { ...config.hero, subtitle: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2">Hero Background Image URL</label>
                    <input 
                      className="w-full bg-background border border-border p-3 outline-none focus:border-primary"
                      value={config.hero.backgroundImage}
                      onChange={(e) => updateConfig({ hero: { ...config.hero, backgroundImage: e.target.value } })}
                    />
                  </div>
                </div>
              </section>

              <div className="flex justify-end space-x-4">
                <Button variant="outline" onClick={resetConfig}>Reset to Default</Button>
                <Button onClick={() => alert("Changes saved locally!")}>Save Changes</Button>
              </div>
            </div>
          </div>
        )}

        {activeTab !== "settings" && (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <h2 className="text-2xl font-serif mb-2">Section Under Development</h2>
            <p>Management for {activeTab} will be available in the next update.</p>
          </div>
        )}
      </main>
    </div>
  );
}
