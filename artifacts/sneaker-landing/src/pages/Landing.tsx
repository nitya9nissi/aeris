import { motion, Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ImageSlider from "@/components/ImageSlider";
import Footer from "@/components/Footer";

const COLLECTIONS = [
  {
    id: "core-black",
    name: "CORE / 01",
    price: "$180",
    image: "/images/hero-1.jpg",
    tag: "Best Seller"
  },
  {
    id: "aero-white",
    name: "AERO-X / 02",
    price: "$210",
    image: "/images/hero-3.jpg",
    tag: "New Release"
  },
  {
    id: "night-run",
    name: "NIGHT RUN / 03",
    price: "$195",
    image: "/images/hero-4.jpg",
    tag: "Limited"
  }
];

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Landing() {
  return (
    <div className="min-h-screen w-full flex flex-col selection:bg-accent selection:text-black">
      <Navbar />

      <main className="flex-1 w-full">
        {/* HERO SECTION */}
        <section id="hero" className="w-full h-[100dvh]">
          <ImageSlider />
        </section>

        {/* MANIFESTO SECTION */}
        <section className="py-24 md:py-48 px-6 md:px-12 bg-background border-b border-border">
          <div className="container mx-auto max-w-5xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter leading-[0.9] text-foreground mb-8">
                Form follows <br/>
                <span className="text-accent italic pr-4">Function.</span><br/>
                Function follows <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">The Street.</span>
              </h2>
              <div className="flex flex-col md:flex-row gap-8 md:gap-16 mt-16">
                <p className="flex-1 text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">
                  We don't build sneakers for the shelf. We build them for the concrete. Every stitch, every overlay, every millimeter of foam is engineered to absorb impact and project intent.
                </p>
                <div className="flex-1">
                  <a 
                    href="#story" 
                    className="inline-flex items-center gap-2 font-display font-bold uppercase tracking-wider text-sm border-b-2 border-accent pb-1 hover:text-accent transition-colors group"
                    data-testid="link-manifesto-story"
                  >
                    Read the Manifesto 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* COLLECTION GRID SECTION */}
        <section id="collections" className="py-24 md:py-32 px-6 md:px-12 bg-muted/30">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter"
              >
                Latest Drops
              </motion.h2>
              <a 
                href="#" 
                className="flex items-center gap-2 font-display font-bold uppercase tracking-wider text-sm hover:text-accent transition-colors group"
                data-testid="link-view-all"
              >
                View All <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {COLLECTIONS.map((item) => (
                <motion.div key={item.id} variants={fadeIn} className="group cursor-pointer flex flex-col">
                  <div className="relative aspect-[4/5] bg-muted overflow-hidden mb-6">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur text-foreground font-display font-bold text-xs uppercase px-3 py-1 tracking-widest">
                      {item.tag}
                    </div>
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-accent text-black font-display font-bold uppercase px-6 py-3 tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        Quick Add
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-display font-bold text-xl uppercase tracking-tight">{item.name}</h3>
                    <span className="font-mono text-muted-foreground">{item.price}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* TECH SPLIT SECTION */}
        <section id="technology" className="w-full border-y border-border">
          <div className="flex flex-col lg:flex-row w-full h-auto min-h-[80vh]">
            <div className="flex-1 relative min-h-[50vh] lg:min-h-full">
              <img 
                src="/images/tech.jpg" 
                alt="Exploded view of Aeris sneaker technology" 
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex-1 bg-background flex flex-col justify-center p-12 md:p-24">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-accent font-mono text-sm tracking-widest mb-6">X-CORE™ PLATFORM</div>
                <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
                  Gravity is a <br/> Suggestion.
                </h2>
                <div className="space-y-8">
                  <div>
                    <h4 className="font-display font-bold uppercase text-lg mb-2">Kinetic Return Foam</h4>
                    <p className="text-muted-foreground">Proprietary mid-sole density that returns 87% of impact energy. More stride, less fatigue.</p>
                  </div>
                  <div className="h-px w-full bg-border" />
                  <div>
                    <h4 className="font-display font-bold uppercase text-lg mb-2">Carbon Fiber Plate</h4>
                    <p className="text-muted-foreground">Integrated torsion bar provides uncompromising stability on uneven concrete surfaces.</p>
                  </div>
                  <div className="h-px w-full bg-border" />
                  <div>
                    <h4 className="font-display font-bold uppercase text-lg mb-2">Ballistic Mesh Upper</h4>
                    <p className="text-muted-foreground">Military-grade breathability. Tough enough for the street, light enough for the track.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* LIFESTYLE FULL WIDTH */}
        <section className="relative w-full h-[80vh] md:h-[100dvh] overflow-hidden">
          <img 
            src="/images/lifestyle.jpg" 
            alt="Person wearing Aeris sneakers in an urban environment"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white font-display text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-6">
                Own The <br/> Pavement
              </h2>
              <button 
                className="bg-accent text-black font-display font-bold text-lg uppercase tracking-widest px-10 py-5 hover:bg-white transition-colors"
                data-testid="button-shop-lifestyle"
              >
                Shop Now
              </button>
            </motion.div>
          </div>
        </section>

        {/* DETAILS GRID */}
        <section className="py-24 px-6 md:px-12 bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="order-2 md:order-1 pr-0 md:pr-12"
              >
                <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
                  Obsessive Details.
                </h2>
                <p className="text-xl text-muted-foreground mb-8 font-medium">
                  We don't do 'good enough'. Every material is sourced for durability and aesthetic weight. The contrast stitching. The matte rubber. The exact hue of our signature neon. It's not a shoe, it's an architectural feat.
                </p>
                <ul className="space-y-4 font-mono text-sm tracking-wider uppercase text-foreground">
                  <li className="flex items-center gap-4"><div className="w-2 h-2 bg-accent rounded-full"/> Water-resistant suede overlays</li>
                  <li className="flex items-center gap-4"><div className="w-2 h-2 bg-accent rounded-full"/> Reflective 3M accents for night visibility</li>
                  <li className="flex items-center gap-4"><div className="w-2 h-2 bg-accent rounded-full"/> Anti-slip vulcanized rubber tread</li>
                </ul>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="order-1 md:order-2 aspect-square bg-muted"
              >
                <img 
                  src="/images/hero-2.jpg" 
                  alt="Macro detail shot of Aeris sneaker materials"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}