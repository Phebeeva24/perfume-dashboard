"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  ShoppingBag, 
  User, 
  Heart, 
  ChevronRight, 
  Star, 
  ChevronDown,
  Truck,
  Leaf,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const NavLink = ({ href, children, hasDropdown = false }: { href: string; children: React.ReactNode, hasDropdown?: boolean }) => (
  <Link href={href} className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-foreground/80 hover:text-primary transition-colors group">
    {children}
    {hasDropdown && <ChevronDown size={12} className="group-hover:rotate-180 transition-transform" />}
  </Link>
);

const CategoryItem = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="flex flex-col items-center gap-4 cursor-pointer group"
  >
    <div className="w-20 h-20 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary/5 transition-colors">
      <Icon size={32} className="text-primary/60" />
    </div>
    <div className="text-center">
      <h4 className="text-sm font-bold uppercase tracking-widest">{title}</h4>
      <span className="text-[10px] text-foreground/40 font-medium">Hover effect</span>
    </div>
  </motion.div>
);

const ProductItem = ({ name, price, rating, image }: { name: string; price: string; rating: number; image: string }) => (
  <div className="flex flex-col gap-4 group cursor-pointer">
    <div className="aspect-[4/5] bg-[#F4EBE2] overflow-hidden relative">
      <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
    </div>
    <div className="space-y-1">
      <h4 className="text-sm font-bold">{name}</h4>
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={10} className={cn(i < rating ? "fill-primary text-primary" : "text-primary/20")} />
        ))}
      </div>
      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-bold opacity-70">{price}</span>
        <button className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-4 py-2 hover:bg-primary hover:text-white transition-all">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);

export default function LumaHome() {
  return (
    <div className="flex-1 flex flex-col bg-[#FDFBF8]">
      {/* Announcement */}
      <div className="bg-[#E8DED3]/30 py-2.5 text-center border-b border-primary/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Complete ecommerce homepage design for ultra-realistic website UI</p>
      </div>

      {/* Header */}
      <header className="px-12 py-8 flex items-center justify-between border-b border-primary/5 sticky top-0 z-50 bg-[#FDFBF8]/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold font-grifter tracking-tighter">LumaWear</h1>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          <NavLink href="/">Home</NavLink>
          <NavLink href="#" hasDropdown>Shop</NavLink>
          <NavLink href="#" hasDropdown>Categories</NavLink>
          <NavLink href="#">New Arrivals</NavLink>
          <NavLink href="#">Sale</NavLink>
          <NavLink href="#">Blog</NavLink>
          <NavLink href="#">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <input type="text" placeholder="Search" className="bg-[#F4EBE2] border-none rounded-full py-2 px-6 pl-10 text-xs w-48 focus:outline-none focus:ring-1 focus:ring-primary/20" />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 w-3.5 h-3.5" />
          </div>
          <button className="text-foreground/60 hover:text-primary transition-colors">
            <Heart size={20} />
          </button>
          <Link href="/admin" className="text-foreground/60 hover:text-primary transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[8px] flex items-center justify-center rounded-full font-bold">2</span>
          </Link>
          <button className="text-foreground/60 hover:text-primary transition-colors">
            <User size={20} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-[#F4EBE2]/40">
        <div className="absolute right-0 top-0 w-1/2 h-full">
          <img 
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000" 
            alt="Hero Fashion" 
            className="w-full h-full object-cover opacity-90"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDFBF8] via-[#FDFBF8]/80 to-transparent" />
        
        <div className="container mx-auto px-12 relative z-10 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-md space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-7xl font-grifter text-foreground leading-[1.1] tracking-tighter">Discover Your Style</h2>
              <p className="text-lg text-foreground/60 font-medium italic">Premium clothing for every occasion</p>
            </div>
            <div className="flex gap-4">
              <button className="bg-foreground text-white px-8 py-4 rounded-full text-[11px] font-bold uppercase tracking-widest hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-black/10">
                Shop Collection
              </button>
              <button className="bg-primary/20 text-foreground px-8 py-4 rounded-full text-[11px] font-bold uppercase tracking-widest hover:scale-105 transition-transform active:scale-95 border border-primary/20 backdrop-blur-sm">
                Explore New Arrivals
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 max-w-7xl mx-auto w-full px-12">
        <div className="space-y-16">
          <h3 className="text-3xl font-grifter tracking-tighter">Featured Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12">
            {[
              { title: 'Dresses', icon: Heart },
              { title: 'Tops', icon: Leaf },
              { title: 'Bottoms', icon: ShieldCheck },
              { title: 'Outerwear', icon: Star },
              { title: 'Accessories', icon: User }
            ].map((cat, i) => (
              <CategoryItem key={i} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto w-full px-12 bg-white/30">
        <div className="space-y-16">
          <h3 className="text-3xl font-grifter tracking-tighter">Featured Products</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <ProductItem 
              name="Linen Dress" 
              price="₹9,999" 
              rating={5} 
              image="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=500" 
            />
            <ProductItem 
              name="Silk Blouse" 
              price="₹6,499" 
              rating={4} 
              image="https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?auto=format&fit=crop&q=80&w=500" 
            />
            <ProductItem 
              name="Wide-leg Trousers" 
              price="₹7,999" 
              rating={5} 
              image="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=500" 
            />
            <ProductItem 
              name="Knitted Sweater" 
              price="₹5,249" 
              rating={4} 
              image="https://images.unsplash.com/photo-1576185055363-6d7c88000919?auto=format&fit=crop&q=80&w=500" 
              />
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-20 bg-[#D4B9B0]/40 text-center">
        <h3 className="text-4xl font-grifter tracking-tighter text-foreground italic shadow-sm">Spring Collection — Up to 30% Off</h3>
      </section>

      {/* Why Choose Us & Gallery */}
      <section className="py-24 max-w-7xl mx-auto w-full px-12 grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div className="space-y-12">
          <h4 className="text-2xl font-grifter tracking-tighter">Why Choose Us</h4>
          <div className="grid grid-cols-2 gap-y-12">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><Star size={24} /></div>
              <h5 className="font-bold text-sm uppercase tracking-widest">Premium Quality</h5>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><Leaf size={24} /></div>
              <h5 className="font-bold text-sm uppercase tracking-widest">Eco-friendly</h5>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><Truck size={24} /></div>
              <h5 className="font-bold text-sm uppercase tracking-widest">Global Shipping</h5>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><RotateCcw size={24} /></div>
              <h5 className="font-bold text-sm uppercase tracking-widest">Easy Returns</h5>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <h4 className="text-2xl font-grifter tracking-tighter">Lifestyle Gallery</h4>
          <div className="space-y-6">
            {[
              { name: 'Sophia L.', desc: 'The quality of the silk blouse exceeded my expectations. Elegant and breathable.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100' },
              { name: 'Emily R.', desc: 'Perfect fit and fast shipping. I store my clothes with LumaWear now!', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-6 bg-white rounded-3xl border border-primary/10">
                <img src={item.img} alt={item.name} className="w-14 h-14 rounded-full object-cover flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs text-foreground/70 leading-relaxed italic">"{item.desc}"</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid Gallery Preview */}
      <section className="px-12 pb-24 max-w-7xl mx-auto w-full grid grid-cols-4 gap-4 h-[400px]">
        <div className="col-span-1 row-span-2 overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
        </div>
        <div className="col-span-1 overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
        </div>
        <div className="col-span-1 overflow-hidden rounded-3xl h-1/2 mt-auto">
          <img src="https://images.unsplash.com/photo-1539109132374-348258a6a7b7?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
        </div>
        <div className="col-span-1 overflow-hidden rounded-[40px]">
          <img src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-24 max-w-7xl mx-auto w-full px-12 border-t border-primary/10">
        <div className="space-y-16">
          <h3 className="text-3xl font-grifter tracking-tighter">Blog Preview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Spring Fashion Trends', date: 'March 20, 2026', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=500' },
              { title: 'How to Style Your Wardrobe', date: 'March 15, 2026', img: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&q=80&w=500' },
              { title: 'The Essential Guide to Sustainable Fashion', date: 'March 10, 2026', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=500' }
            ].map((post, i) => (
              <div key={i} className="flex flex-col gap-6 group cursor-pointer">
                <div className="aspect-video overflow-hidden rounded-2xl bg-[#F4EBE2]">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{post.date}</span>
                  <h4 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">{post.title}</h4>
                  <p className="text-xs text-foreground/60 leading-relaxed line-clamp-2">Exploring the latest trends in sustainable fashion and how to make conscious choices for your wardrobe this season.</p>
                  <button className="text-[10px] font-bold uppercase tracking-widest border-b border-primary/20 pb-1 group-hover:border-primary transition-all">Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 max-w-7xl mx-auto w-full px-12 bg-[#F4EBE2]/20">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} className="fill-primary text-primary" />)}
                </div>
                <p className="text-sm italic leading-relaxed text-foreground/70">"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10" />
                  <span className="text-xs font-bold uppercase tracking-widest">Customer {i}</span>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* Footer */}
      <footer className="px-12 py-24 border-t border-primary/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-24">
          <div className="lg:col-span-1 space-y-8">
            <h1 className="text-2xl font-bold font-grifter tracking-tighter">LumaWear</h1>
            <p className="text-xs text-foreground/60 leading-relaxed">Modern, sustainable, and high-quality fashion for a conscious lifestyle. Explore our curated collections designed for the modern individual.</p>
            <div className="flex gap-6">
              <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/5 cursor-pointer transition-colors opacity-50 hover:opacity-100">f</div>
              <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/5 cursor-pointer transition-colors opacity-50 hover:opacity-100">x</div>
              <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/5 cursor-pointer transition-colors opacity-50 hover:opacity-100">ig</div>
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-8">
              <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">About LumaWear</h5>
              <ul className="space-y-4 text-xs font-medium text-foreground/70">
                <li className="hover:text-primary cursor-pointer transition-colors">Our Story</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Sustainability</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Contact Us</li>
              </ul>
            </div>
            <div className="space-y-8">
              <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">Shop</h5>
              <ul className="space-y-4 text-xs font-medium text-foreground/70">
                <li className="hover:text-primary cursor-pointer transition-colors">Dresses</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Tops</li>
                <li className="hover:text-primary cursor-pointer transition-colors">New Arrivals</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Sale</li>
              </ul>
            </div>
            <div className="space-y-8">
              <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">Newsletter Signup</h5>
              <div className="space-y-4">
                <input type="email" placeholder="Enter address" className="w-full bg-[#F4EBE2] border-none rounded-full py-3 px-6 text-xs focus:outline-none focus:ring-1 focus:ring-primary/20" />
                <button className="w-full bg-foreground text-white py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-foreground/90 transition-colors">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-24 border-t border-primary/5 mt-24 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/30">
          <p>© 2026 LUMAWEAR ECOMMERCE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
             <Link href="/admin" className="text-primary hover:underline">Owner Entry</Link>
             <span className="cursor-pointer hover:text-foreground">Privacy Policy</span>
             <span className="cursor-pointer hover:text-foreground">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
