import React from 'react';

const Navbar = () => (
  <nav className="flex items-center justify-between px-8 py-4 bg-shringar-plum text-shringar-cream sticky top-0 z-50 shadow-md">
    <div className="text-2xl font-bold tracking-tighter">SHRINGAR SANSAR</div>
    <div className="hidden md:flex space-x-8 uppercase text-sm tracking-widest font-medium">
      <a href="#" className="hover:text-shringar-gold transition">Shop</a>
      <a href="#" className="hover:text-shringar-gold transition">Categories</a>
      <a href="/checkout" className="hover:text-shringar-gold transition">Checkout</a>
      <a href="#" className="hover:text-shringar-gold transition">Contact</a>
    </div>
    <div className="flex items-center space-x-4">
      <button className="px-3 py-1 border border-shringar-gold text-shringar-gold text-xs rounded hover:bg-shringar-gold hover:text-shringar-plum transition">NE / EN</button>
      <a href="/login" className="bg-shringar-gold text-shringar-plum px-4 py-2 text-xs font-bold uppercase rounded tracking-widest">Login</a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-shringar-plum to-[#63143e]">
    <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
    <div className="relative z-10 text-center px-4">
      <h1 className="text-5xl md:text-7xl font-bold text-shringar-cream mb-4 tracking-tight">Your Beauty, <span className="text-shringar-gold italic">Our Passion.</span></h1>
      <p className="text-shringar-rose text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light leading-relaxed">
        Discover the finest collection of Skincare, Makeup, and Fragrance. Shringar Sansar brings Narayanghat's best beauty secrets to your doorstep.
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <button className="bg-shringar-gold text-shringar-plum px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition shadow-lg">Shop Now</button>
        <button className="border-2 border-shringar-rose text-shringar-rose px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-shringar-rose hover:text-shringar-plum transition">Explore Categories</button>
      </div>
    </div>
  </section>
);

const CategoryCard = ({ title, img }: { title: string, img: string }) => (
  <div className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer">
    <img src={img} alt={title} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-shringar-plum/80 to-transparent"></div>
    <div className="absolute bottom-6 left-6">
      <h3 className="text-shringar-cream text-2xl font-bold uppercase tracking-tight">{title}</h3>
      <p className="text-shringar-gold text-sm font-medium">Explore Collection &rarr;</p>
    </div>
  </div>
);

const ShopDetails = () => (
  <section className="bg-shringar-cream py-20 px-8 text-shringar-plum">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-6 tracking-tight">Visit Us in <span className="text-shringar-gold">Bharatpur</span></h2>
        <p className="text-lg mb-8 leading-relaxed opacity-90">
          Located in the heart of Narayanghat at Sahid Chowk, Indradev Marga. We are conveniently situated inside <strong>The Mobile Solution</strong>. 
          Experience beauty in person.
        </p>
        <div className="space-y-4 text-sm font-medium">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 flex items-center justify-center bg-shringar-plum text-shringar-cream rounded-full text-xs">📍</span>
            <span>Narayanghat Sahid Chowk, Indradev Marga, Bharatpur</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 flex items-center justify-center bg-shringar-plum text-shringar-cream rounded-full text-xs">📞</span>
            <span>985-5015832</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 flex items-center justify-center bg-shringar-plum text-shringar-cream rounded-full text-xs">⏰</span>
            <span>Opens at 8:30 AM Daily</span>
          </div>
        </div>
      </div>
      <div className="bg-shringar-rose/20 p-8 rounded-2xl border border-shringar-rose/30">
        <h4 className="text-xl font-bold mb-4 uppercase tracking-widest text-shringar-plum">Quick Stats</h4>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <span className="text-4xl font-bold text-shringar-gold">500+</span>
            <p className="text-xs uppercase tracking-widest opacity-70">Happy Customers</p>
          </div>
          <div>
            <span className="text-4xl font-bold text-shringar-gold">100%</span>
            <p className="text-xs uppercase tracking-widest opacity-70">Authentic Products</p>
          </div>
          <div>
            <span className="text-4xl font-bold text-shringar-gold">7</span>
            <p className="text-xs uppercase tracking-widest opacity-70">Provinces Covered</p>
          </div>
          <div>
            <span className="text-4xl font-bold text-shringar-gold">24/7</span>
            <p className="text-xs uppercase tracking-widest opacity-70">Support Access</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-shringar-cream font-sans selection:bg-shringar-gold selection:text-shringar-plum">
      <Navbar />
      <Hero />
      
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-shringar-gold uppercase tracking-[0.3em] text-xs font-bold mb-2 block">Our Collections</span>
            <h2 className="text-4xl font-bold text-shringar-plum">Shop by Category</h2>
          </div>
          <button className="text-shringar-plum font-bold border-b-2 border-shringar-gold pb-1 hover:text-shringar-gold transition">View All</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CategoryCard title="Skincare" img="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80" />
          <CategoryCard title="Makeup" img="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80" />
          <CategoryCard title="Haircare" img="https://images.unsplash.com/photo-1527799822340-47405ed2faa7?auto=format&fit=crop&q=80" />
          <CategoryCard title="Fragrance" img="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80" />
        </div>
      </section>

      <ShopDetails />
      
      <footer className="bg-shringar-plum text-shringar-cream/50 py-12 px-8 text-center text-sm">
        <p>&copy; 2026 Shringar Sansar. All rights reserved. Bharatpur, Nepal.</p>
      </footer>
    </main>
  );
}
