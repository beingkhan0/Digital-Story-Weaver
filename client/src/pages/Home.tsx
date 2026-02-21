import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Check, 
  Star, 
  MessageCircle, 
  Monitor, 
  Smartphone, 
  Code, 
  Palette,
  ExternalLink
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useContactForm } from "@/hooks/use-contact";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";

// Portfolio Data
const portfolioItems = [
  {
    id: 1,
    title: "Lumiere Bistro",
    category: "Restaurant",
    description: "An elegant, reservation-focused experience for a high-end dining establishment.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    tags: ["Booking System", "Menu Gallery"]
  },
  {
    id: 2,
    title: "Urban Threads",
    category: "E-Commerce",
    description: "A sleek, conversion-optimized fashion store with seamless checkout flow.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    tags: ["Shopify", "Payment Gateway"]
  },
  {
    id: 3,
    title: "Apex Fitness",
    category: "Health & Wellness",
    description: "Dynamic membership portal with class scheduling and trainer profiles.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    tags: ["Membership", "Scheduling"]
  },
  {
    id: 4,
    title: "Sarah Jenkins",
    category: "Personal Brand",
    description: "Minimalist portfolio for a creative director showcasing visual work.",
    image: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=800&q=80",
    tags: ["Portfolio", "Blog"]
  },
  {
    id: 5,
    title: "EcoHomes Realty",
    category: "Real Estate",
    description: "Property listing platform with advanced filtering and virtual tours.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    tags: ["Listings", "Map Integration"]
  },
  {
    id: 6,
    title: "TechFlow SaaS",
    category: "Startup",
    description: "Conversion-focused landing page for a B2B software solution.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["Lead Gen", "Dashboard"]
  }
];

// Pricing Data
const pricingPlans = [
  {
    name: "Starter",
    price: "₹5,999",
    description: "Perfect for personal brands and small businesses starting out.",
    features: ["5 Page Website", "Mobile Responsive", "Contact Form", "Basic SEO", "1 Month Support"],
    popular: false
  },
  {
    name: "Professional",
    price: "₹12,999",
    description: "Our most popular plan for growing businesses needing results.",
    features: ["10 Page Website", "CMS Integration", "Advanced SEO", "Social Media Feed", "Google Analytics", "3 Months Support"],
    popular: true
  },
  {
    name: "Premium",
    price: "₹24,999",
    description: "Complete digital dominance with custom functionality.",
    features: ["Unlimited Pages", "E-commerce (20 products)", "Custom Animations", "Priority Support", "Logo Design", "Speed Optimization"],
    popular: false
  }
];

// Stats Data
const stats = [
  { value: "50+", label: "Websites Delivered" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
  { value: "3x", label: "Avg. ROI Increase" }
];

export default function Home() {
  const { toast } = useToast();
  const contactMutation = useContactForm();
  
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertContactMessage) => {
    contactMutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  const handleBuyClick = (designName: string) => {
    toast({
      title: "Interest Registered",
      description: `We'll contact you about the ${designName} design shortly!`,
    });
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
            >
              We Don't Just Build Websites. <br className="hidden md:block" />
              <span className="text-gradient">We Build Digital Stories.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              In a crowded digital world, your brand needs a voice, not just a URL. 
              We craft emotional, conversion-driven experiences that help your business grow.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all" asChild>
                <a href="#portfolio">View Our Work</a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full border-2" asChild>
                <a href="#contact">Get a Quote</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Storytelling Section */}
      <section id="story" className="py-20 md:py-32 bg-muted/30 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Unsplash abstract creative workspace image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80" 
                  alt="Creative team collaborating" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeader 
                title="Our Journey" 
                subtitle="Why We Do This" 
                align="left" 
                className="mb-8"
              />
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  It started with a simple observation: too many businesses had "good enough" websites that nobody remembered. They were functional, but they lacked soul. They didn't tell a story.
                </p>
                <p>
                  We gathered a team of designers, developers, and storytellers with one mission: to kill the boring website. We believe that every pixel should serve a purpose, and every interaction should build trust.
                </p>
                <p>
                  Today, we don't just hand over code. We hand over a digital asset that works as hard as you do. We solve the problem of obscurity by making you unforgettable.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Monitor className="h-6 w-6" />
                  </div>
                  <span className="font-medium">Pixel Perfect</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Smartphone className="h-6 w-6" />
                  </div>
                  <span className="font-medium">Mobile First</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Palette className="h-6 w-6" />
                  </div>
                  <span className="font-medium">Modern UI</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Code className="h-6 w-6" />
                  </div>
                  <span className="font-medium">Clean Code</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="Recent Masterpieces" 
            subtitle="Our Work" 
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button variant="secondary" onClick={() => handleBuyClick(item.title)}>
                        View Details
                      </Button>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">{item.category}</Badge>
                    </div>
                    <CardTitle className="text-xl font-heading">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="w-full" variant="outline" onClick={() => handleBuyClick(item.title)}>
                      Buy This Design
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" variant="ghost" className="group">
              View All Projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold font-heading mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="Transparent Investment" 
            subtitle="Pricing" 
          />
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col ${plan.popular ? 'transform md:-translate-y-4' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1 text-sm shadow-lg">Most Popular</Badge>
                  </div>
                )}
                
                <Card className={`flex flex-col h-full border-2 ${plan.popular ? 'border-primary shadow-xl shadow-primary/10' : 'border-transparent shadow-lg'} hover:border-primary/50 transition-all duration-300`}>
                  <CardHeader className="text-center pb-8">
                    <h3 className="font-heading text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="text-4xl font-bold text-primary mb-2">{plan.price}</div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-4">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm">
                          <Check className="h-5 w-5 text-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className={`w-full py-6 text-base ${plan.popular ? 'shadow-lg shadow-primary/25' : ''}`}
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <a href="#contact">Choose {plan.name}</a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="What Clients Say" 
            subtitle="Testimonials" 
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-muted/20 border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4 text-yellow-500">
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                </div>
                <p className="italic text-muted-foreground mb-6">"The storytelling approach completely changed how our customers perceive us. We saw a 200% increase in leads within the first month."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-500" />
                  <div>
                    <div className="font-bold text-sm">Elena Rodriguez</div>
                    <div className="text-xs text-muted-foreground">CEO, Lumiere Bistro</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/20 border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4 text-yellow-500">
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                </div>
                <p className="italic text-muted-foreground mb-6">"Professional, fast, and incredibly talented. They didn't just build a website, they built a brand identity for my startup."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-teal-500" />
                  <div>
                    <div className="font-bold text-sm">Marcus Chen</div>
                    <div className="text-xs text-muted-foreground">Founder, TechFlow</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/20 border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4 text-yellow-500">
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                  <Star className="fill-current w-4 h-4" />
                </div>
                <p className="italic text-muted-foreground mb-6">"Worth every penny. The premium package gave me everything I needed to launch my real estate business online."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500" />
                  <div>
                    <div className="font-bold text-sm">Sarah Jenkins</div>
                    <div className="text-xs text-muted-foreground">Realtor</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Your story deserves to be seen. <br />
                  <span className="text-primary">Let's build it together.</span>
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Ready to transform your online presence? Fill out the form or chat with us directly on WhatsApp. We reply fast.
                </p>
                
                <div className="flex gap-4">
                  <Button size="lg" className="gap-2 bg-green-500 hover:bg-green-600 text-white border-none shadow-lg shadow-green-500/20" asChild>
                    <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5" /> WhatsApp Us
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border/50 rounded-2xl p-8 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    className="h-12 bg-background/50"
                    {...form.register("name")} 
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    className="h-12 bg-background/50"
                    {...form.register("email")} 
                  />
                   {form.formState.errors.email && (
                    <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your project..." 
                    className="min-h-[120px] bg-background/50"
                    {...form.register("message")} 
                  />
                   {form.formState.errors.message && (
                    <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg shadow-lg shadow-primary/20" 
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Floating WhatsApp Button for Mobile */}
      <a 
        href="https://wa.me/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-green-500 text-white p-4 rounded-full shadow-xl shadow-green-500/30 hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
