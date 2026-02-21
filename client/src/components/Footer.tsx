import { Facebook, Instagram, Linkedin, Twitter, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-heading text-3xl font-bold mb-4">Nova.</h3>
            <p className="text-muted-foreground/80 leading-relaxed">
              Crafting digital stories that connect, convert, and inspire. Your vision, our canvas.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-muted-foreground/80">
              <li className="hover:text-primary transition-colors cursor-pointer">Web Design</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Development</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Brand Identity</li>
              <li className="hover:text-primary transition-colors cursor-pointer">SEO Optimization</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3 text-muted-foreground/80">
              <li className="hover:text-primary transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Careers</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Blog</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground/60">
              © {new Date().getFullYear()} Nova Digital Agency. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
