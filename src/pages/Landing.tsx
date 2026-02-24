import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import PublicNavbar from "@/components/PublicNavbar";
import { Button } from "@/components/ui/button";
import {
  Leaf, ShieldAlert, Eye, Shuffle, TrendingDown,
  Upload, Search, CheckCircle, BarChart3, ArrowRight,
  Zap, Target, Mail, MapPin, Phone
} from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    navigate(isAuthenticated ? "/dashboard" : "/signup");
  };

  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar />

      {/* HERO */}
      <section className="pt-36 pb-24 px-6 lg:pt-44 lg:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 bg-primary/8 text-primary text-sm font-semibold px-5 py-2 rounded-full mb-8 border border-primary/15">
            <Leaf className="h-4 w-4" /> Built for Indian Retail & Pharmacy Chains
          </div>
          <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
            Stop Inventory Expiry{" "}
            <span className="text-primary">Before It Happens.</span>
          </h1>
          <p className="animate-fade-up-delay-2 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            FreshFlow helps retail and pharmacy chains prevent stock loss through intelligent operational decisions. Know what to do today to save money tomorrow.
          </p>
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base px-8 h-12 shadow-lg shadow-primary/20" onClick={handleGetStarted}>
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 h-12" onClick={() => {
              if (isAuthenticated) navigate("/dashboard");
              else navigate("/login");
            }}>
              View Demo
            </Button>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 max-w-4xl mx-auto animate-fade-up-delay-3">
            <div className="bg-card border rounded-2xl shadow-2xl shadow-primary/8 overflow-hidden">
              <div className="bg-sidebar h-11 flex items-center gap-2 px-5">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive/50" />
                  <div className="h-3 w-3 rounded-full bg-warning/50" />
                  <div className="h-3 w-3 rounded-full bg-success/50" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-sidebar-accent rounded-md px-14 py-1.5 text-xs text-sidebar-muted">freshflow.in/dashboard</div>
                </div>
              </div>
              <div className="p-8 grid grid-cols-4 gap-5">
                {[
                  { label: "Stores", value: "6", color: "text-primary" },
                  { label: "Expiry Loss", value: "₹2.04L", color: "text-destructive" },
                  { label: "Actions", value: "3", color: "text-warning" },
                  { label: "Transfers", value: "5", color: "text-primary" },
                ].map((s) => (
                  <div key={s.label} className="bg-muted/40 rounded-xl p-5">
                    <p className="text-xs font-medium text-muted-foreground mb-1.5">{s.label}</p>
                    <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="px-8 pb-8">
                <div className="bg-muted/25 rounded-xl h-36 flex items-center justify-center text-muted-foreground text-sm border border-border/50">
                  Live risk analytics dashboard
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 lg:py-32 px-6 bg-muted/30" id="problem">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading">The Problem Is Real</h2>
            <p className="section-subtext">Indian retailers lose crores annually to inventory expiry. Most businesses know it's happening—but can't act fast enough.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldAlert, title: "Expiry Losses", desc: "Products expire on shelves across multiple stores every day." },
              { icon: Eye, title: "No Visibility", desc: "ERP systems track stock, not operational risk across locations." },
              { icon: Shuffle, title: "Manual Coordination", desc: "Store managers lack tools to coordinate transfers or discounts." },
              { icon: TrendingDown, title: "Late Decisions", desc: "Discounts are applied too late, reorders happen despite overstocking." },
            ].map((p) => (
              <div key={p.title} className="bg-card rounded-2xl border p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="h-11 w-11 rounded-xl bg-destructive/10 flex items-center justify-center mb-5">
                  <p.icon className="h-5 w-5 text-destructive" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-24 lg:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="section-heading">Simple. Actionable. Effective.</h2>
          <p className="section-subtext mb-16">FreshFlow turns your inventory data into clear daily actions.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", label: "Upload Inventory", desc: "Import from Excel, CSV, or your ERP system." },
              { step: "2", label: "Detect Risk", desc: "AI flags products nearing expiry across stores." },
              { step: "3", label: "Take Action", desc: "Transfer, discount, or deprioritize reorders." },
              { step: "4", label: "Prevent Loss", desc: "Track savings and reduce waste month over month." },
            ].map((s) => (
              <div key={s.step} className="relative group">
                <div className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-5 shadow-md shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                  {s.step}
                </div>
                <h3 className="font-bold text-foreground mb-2">{s.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 lg:py-32 px-6 bg-muted/30" id="features">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading">Core Features</h2>
            <p className="section-subtext">Everything you need to eliminate expiry losses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              { icon: BarChart3, title: "Multi-Store Risk Dashboard", desc: "See expiry risk across all your stores in one unified view. Prioritize locations that need attention today." },
              { icon: Shuffle, title: "Transfer Recommendations", desc: "Smart suggestions to move excess stock from one store to another before it expires. One-click approval." },
              { icon: Zap, title: "Action Engine", desc: "Automated recommendations: apply discounts, prioritize selling, or pause reorders. Each action comes with a clear explanation." },
              { icon: Target, title: "Loss Impact Simulator", desc: "Track how much you've saved through approved actions. Compare projected vs actual loss across stores." },
            ].map((f) => (
              <div key={f.title} className="bg-card rounded-2xl border p-7 flex gap-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="h-13 w-13 min-w-[3.25rem] rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 lg:py-32 px-6" id="how-it-works">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading">How It Works</h2>
            <p className="section-subtext">Get started in under 10 minutes.</p>
          </div>
          <div className="space-y-10">
            {[
              { icon: Upload, step: "Step 1", title: "Upload Your Inventory File", desc: "Upload a CSV or Excel file with your current inventory. We support common ERP export formats used across Indian retail chains." },
              { icon: Search, step: "Step 2", title: "FreshFlow Analyzes Risk", desc: "Our engine calculates expiry risk based on remaining shelf life, quantity, sales velocity, and cross-store comparison." },
              { icon: CheckCircle, step: "Step 3", title: "Approve Actions & Save Money", desc: "Review recommended transfers, discounts, and reorder holds. Approve with one click. Track savings on your dashboard." },
            ].map((s, i) => (
              <div key={s.step} className="flex gap-7 items-start">
                <div className="flex flex-col items-center shrink-0">
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center shadow-sm">
                    <s.icon className="h-7 w-7 text-primary" />
                  </div>
                  {i < 2 && <div className="w-px h-10 bg-border mt-3" />}
                </div>
                <div className="pt-3">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1.5">{s.step}</p>
                  <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 lg:py-32 px-6 bg-muted/30" id="pricing">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-heading">Simple, Transparent Pricing</h2>
            <p className="section-subtext">Start free. Scale as you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { name: "Starter", price: "₹4,999", period: "/month", stores: "Up to 10 stores", features: ["Risk Dashboard", "Transfer Recommendations", "CSV Upload", "Email Support"], cta: "Start Free Trial", popular: false },
              { name: "Growth", price: "₹14,999", period: "/month", stores: "Up to 50 stores", features: ["Everything in Starter", "Action Engine", "Advanced Reports", "Priority Support", "API Access"], cta: "Start Free Trial", popular: true },
              { name: "Enterprise", price: "Custom", period: "", stores: "Unlimited stores", features: ["Everything in Growth", "Custom Integrations", "Dedicated Account Manager", "SLA Guarantee", "On-Premise Option"], cta: "Contact Sales", popular: false },
            ].map((p) => (
              <div key={p.name} className={`bg-card rounded-2xl border p-8 flex flex-col hover:shadow-lg transition-all duration-300 ${p.popular ? "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary/20 relative scale-[1.03]" : "hover:-translate-y-1"}`}>
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-bold text-foreground">{p.name}</h3>
                <p className="text-xs text-muted-foreground mt-1 mb-5">{p.stores}</p>
                <div className="mb-7">
                  <span className="text-4xl font-extrabold text-foreground">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.period}</span>
                </div>
                <ul className="space-y-3 mb-9 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full h-11 ${p.popular ? "shadow-md shadow-primary/20" : ""}`}
                  variant={p.popular ? "default" : "outline"}
                  onClick={handleGetStarted}
                >
                  {p.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST / IMPACT */}
      <section className="py-24 lg:py-32 px-6" id="trust">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-heading">Impact That Matters</h2>
          <p className="section-subtext mb-16">Measurable results for Indian retail businesses.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {[
              { value: "37%", label: "Average Loss Reduction" },
              { value: "2,400+", label: "Store Locations Monitored" },
              { value: "₹12Cr+", label: "Savings Generated" },
            ].map((m) => (
              <div key={m.label} className="group">
                <p className="text-5xl font-extrabold text-primary mb-3 group-hover:scale-105 transition-transform duration-300">{m.value}</p>
                <p className="text-sm font-medium text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 px-6 bg-primary/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-heading mb-5">Ready to Prevent Inventory Loss?</h2>
          <p className="text-lg text-muted-foreground mb-10">Join hundreds of Indian retailers saving crores with FreshFlow.</p>
          <Button size="lg" className="text-base px-10 h-13 shadow-lg shadow-primary/20" onClick={handleGetStarted}>
            Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-card py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-foreground">FreshFlow</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">Intelligent inventory expiry prevention for Indian retail.</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground text-sm mb-4">Product</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li className="hover:text-foreground cursor-pointer transition-colors">Features</li>
                <li className="hover:text-foreground cursor-pointer transition-colors">Pricing</li>
                <li className="hover:text-foreground cursor-pointer transition-colors">Integrations</li>
                <li className="hover:text-foreground cursor-pointer transition-colors">Changelog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground text-sm mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li className="hover:text-foreground cursor-pointer transition-colors">About</li>
                <li className="hover:text-foreground cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-foreground cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-foreground cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground text-sm mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2.5"><Mail className="h-4 w-4" /> hello@freshflow.in</li>
                <li className="flex items-center gap-2.5"><Phone className="h-4 w-4" /> +91 80 4567 8900</li>
                <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4" /> Bengaluru, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2026 FreshFlow Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Cookie Policy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
