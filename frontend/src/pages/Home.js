import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Wrench, Award, Star, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      type: 'image',
      image: 'https://images.unsplash.com/photo-1607385543300-91ace173bf77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85',
      title: 'Ride Locked In.',
      subtitle: 'American-Made Motorcycle Comfort — Reinvented.',
      body: 'Built by everyday riders who were tired of losing foot position during long rides.',
      cta: 'Shop HeelHook',
      link: '/products'
    }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API}/products`);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const benefits = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Ergonomic Relief",
      description: "Less heel, knee and back fatigue on long rides."
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Easy Installation",
      description: "Tool-free installation in minutes. No modifications required."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Lifetime Warranty",
      description: "Built to last with premium materials and craftsmanship."
    }
  ];

  const features = [
    "Ergonomic heel support design",
    "Reduces fatigue on long rides",
    "Premium materials and construction",
    "Easy installation - no tools required",
    "Compatible with most motorcycles",
    "Lifetime warranty",
    "Made in USA"
  ];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* SECTION A - Enhanced HERO */}
      <section className="relative hh-metallic-gradient">
        <div className="hh-container py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6 animate-fade-in-up">
              <div className="text-sm text-matte-silver uppercase tracking-wider font-semibold">
                PATENT-PENDING • AMERICAN MADE
              </div>
              
              <h1 className="display-font leading-none">
                {heroSlides[currentSlide].title}
              </h1>
              
              <div className="space-y-4">
                <p className="text-xl lg:text-2xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.80)', lineHeight: '1.5' }}>
                  {heroSlides[currentSlide].subtitle}
                </p>
                <p className="text-lg text-primary leading-relaxed">
                  {heroSlides[currentSlide].body}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/products"
                  className="hh-btn inline-flex items-center justify-center gap-2"
                  data-testid="hero-cta-button"
                >
                  Shop HeelHook
                  <ArrowRight size={18} />
                </Link>
                <button 
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hh-btn-ghost inline-flex items-center justify-center gap-2"
                >
                  How It Works
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden bg-deep-asphalt-smoke relative">
                <img
                  src={heroSlides[currentSlide].image}
                  alt="Motorcycle with HeelHook installed on the foot peg"
                  className="w-full h-full object-cover"
                  style={{
                    filter: 'contrast(1.1) brightness(1.1)'
                  }}
                />
                {/* Spotlight effect */}
                <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-gunmetal-black opacity-30"></div>
                {/* Rim light effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-american-orange/10 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Icons Section */}
      <section className="hh-panel">
        <div className="hh-container py-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver">🔧</div>
              <h3 className="text-lg font-semibold text-white">Patent-Pending Technology</h3>
              <p className="text-sm text-primary">Engineered to stabilize your heel and reduce fatigue.</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver">🇺🇸</div>
              <h3 className="text-lg font-semibold text-white">100% American Made</h3>
              <p className="text-sm text-primary">Designed, manufactured, and finished in the United States.</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver">🏍️</div>
              <h3 className="text-lg font-semibold text-white">Built By Riders, For Riders</h3>
              <p className="text-sm text-primary">Created from real on-road frustration and thousands of miles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B - Expanded Benefits */}
      <section style={{ backgroundColor: '#1E1E1E' }}>
        <div className="hh-container py-16">
          <h2 className="text-center mb-12">Why Riders Choose HeelHook</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="text-3xl text-matte-silver mb-4">✔</div>
              <h3 className="text-lg font-semibold text-white mb-3">Reduce Foot Fatigue</h3>
              <p className="text-sm text-primary leading-relaxed">
                Keeps your heel supported so your foot doesn't drift or hover on long rides.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="text-3xl text-matte-silver mb-4">✔</div>
              <h3 className="text-lg font-semibold text-white mb-3">More Stability at Speed</h3>
              <p className="text-sm text-primary leading-relaxed">
                Consistent foot placement translates into more control at highway speeds.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="text-3xl text-matte-silver mb-4">✔</div>
              <h3 className="text-lg font-semibold text-white mb-3">Natural Riding Position</h3>
              <p className="text-sm text-primary leading-relaxed">
                Ergonomic cradle that supports a comfortable, neutral foot position.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="text-3xl text-matte-silver mb-4">✔</div>
              <h3 className="text-lg font-semibold text-white mb-3">Rugged & Simple</h3>
              <p className="text-sm text-primary leading-relaxed">
                No electronics. No maintenance. Just a strong, road-ready design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="hh-metallic-gradient">
        <div className="hh-container py-16">
          <div className="text-center mb-12">
            <h2 className="mb-6">Your Foot Drifts. Fatigue Sets In. Control Drops.</h2>
            <p className="text-xl text-primary max-w-3xl mx-auto">
              Motorcycle pegs weren't designed to hold your foot in place — especially at high speeds or long-distance rides.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-deep-asphalt-smoke">
                <img
                  src="https://images.unsplash.com/photo-1607385543300-91ace173bf77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Rider struggling with foot position"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <p className="text-subtle">Rider struggling to keep foot centered</p>
            </div>
            <div className="text-center space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-deep-asphalt-smoke">
                <img
                  src="https://images.unsplash.com/photo-1750411613610-1e9bf7cd98a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Foot sliding off peg"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <p className="text-subtle">Foot sliding off the peg</p>
            </div>
            <div className="text-center space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-deep-asphalt-smoke">
                <img
                  src="https://images.unsplash.com/photo-1567183128842-c04af276009c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85"
                  alt="Fatigue and discomfort"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <p className="text-subtle">Fatigue and discomfort on long rides</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="hh-container py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Close-Up */}
          <div className="relative">
            <div className="aspect-square rounded-xl overflow-hidden bg-deep-asphalt-smoke relative">
              <img
                src="https://images.unsplash.com/photo-1704747178164-683814546c73?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85"
                alt="HeelHook Close-up"
                className="w-full h-full object-cover"
              />
              {/* Center spotlight */}
              <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-gunmetal-black opacity-20"></div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2>Meet HeelHook — Your New Riding Advantage</h2>
            <p className="text-lg text-primary leading-relaxed">
              HeelHook locks your foot into a natural riding position, reducing fatigue and giving you better stability on the road.
            </p>
            <p className="text-primary">
              No tools. No electronics. Just rugged, American-made engineering that works.
            </p>
            
            <ul className="space-y-3">
              {[
                "Locks your heel in place for consistent foot control",
                "Reduces fatigue on long rides", 
                "Increases stability during acceleration and highway speeds",
                "Fits any boot",
                "Simple slide-on design"
              ].map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                  <span className="text-primary">{feature}</span>
                </li>
              ))}
            </ul>

            <Link to="/products" className="hh-btn inline-flex items-center gap-2">
              Shop Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      {!loading && products.length > 0 && (
        <section className="hh-container py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chrome mb-4">
              Our Products
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Choose from our premium Chrome and Black Chrome finishes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products[0]?.variants.map((variant, index) => (
              <div key={variant.id} className="hh-card animate-fade-in">
                <div className="media aspect-square">
                  <img
                    src={variant.image_url}
                    alt={`HeelHook ${variant.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2 text-chrome">
                    HeelHook {variant.name}
                  </h3>
                  <div className="text-3xl font-bold mb-4 text-accent">
                    ${variant.price}
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    {features.slice(0, 4).map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-muted">
                        <CheckCircle size={16} className="text-accent mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/products/${products[0].id}`}
                    className="hh-btn w-full justify-center"
                    data-testid={`view-product-${variant.name.toLowerCase().replace(' ', '-')}`}
                  >
                    View Details
                  </Link>

                  <div className="hh-madeusa mt-4">
                    <span className="dot"></span>
                    <span>Made in USA</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION C - How It Works */}
      <section id="how-it-works" className="hh-metallic-gradient">
        <div className="hh-container py-16">
          <h2 className="text-center mb-12">How HeelHook Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: "1",
                title: "Slide Your Foot In",
                body: "Your heel naturally drops into the cradle as you take your riding position.",
                image: "https://images.unsplash.com/photo-1607385543300-91ace173bf77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85"
              },
              {
                step: "2", 
                title: "HeelHook Locks Your Heel",
                body: "The ergonomic design stabilizes your heel and minimizes micro-movements.",
                image: "https://images.unsplash.com/photo-1691995456307-053d6c227492?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85"
              },
              {
                step: "3",
                title: "Ride Longer With Less Fatigue",
                body: "Your foot stays where it should be, so you can focus on the road, not your pegs.",
                image: "https://images.unsplash.com/photo-1750411613610-1e9bf7cd98a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85"
              }
            ].map((item, index) => (
              <div key={index} className="text-center space-y-6">
                <div className="aspect-square rounded-lg overflow-hidden bg-deep-asphalt-smoke">
                  <img
                    src={item.image}
                    alt={`Step ${item.step}`}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
                
                <div className="flex items-center justify-center w-12 h-12 bg-american-orange rounded-full mx-auto">
                  <span className="text-gunmetal-black font-bold text-lg">{item.step}</span>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-primary leading-relaxed px-2">
                    {item.body}
                  </p>
                </div>
                
                {/* Divider line except for last item */}
                {index < 2 && (
                  <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-px h-24 bg-matte-silver opacity-20"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D - The HeelHook Story */}
      <section style={{ backgroundColor: '#181818' }} className="relative">
        {/* Light metallic texture overlay */}
        <div className="absolute inset-0 opacity-15" style={{
          backgroundImage: 'radial-gradient(circle at 30% 70%, rgba(209,209,209,0.1) 0%, transparent 50%)'
        }}></div>
        
        <div className="hh-container py-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Left */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-deep-asphalt-smoke">
                <img
                  src="https://images.unsplash.com/photo-1567183128842-c04af276009c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85"
                  alt="Rider standing next to motorcycle at sunset"
                  className="w-full h-full object-cover"
                  style={{ filter: 'sepia(10%) contrast(1.1)' }}
                />
              </div>
            </div>

            {/* Content Right */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-lg">🇺🇸</span>
                <h2>Created by a Rider Who Wanted More</h2>
              </div>
              
              <div className="space-y-4 text-primary leading-relaxed">
                <p>
                  HeelHook was founded by an everyday motorcycle rider who kept losing foot position on long rides. 
                  After thousands of miles of discomfort, shifting foot placement, and fatigue, he designed a simple, 
                  rugged solution that actually works.
                </p>
                
                <div className="space-y-2 pt-4">
                  <p className="font-semibold text-white">American owned. American made.</p>
                  <p className="font-semibold text-white">Patent-pending technology.</p>
                  <p className="font-semibold text-white">Tested on real roads — by real riders.</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 pt-4">
                <div className="px-3 py-1 bg-american-orange/20 border border-american-orange/30 rounded text-sm text-white">
                  Patent-Pending Design
                </div>
                <div className="px-3 py-1 bg-american-orange/20 border border-american-orange/30 rounded text-sm text-white">
                  American Owned & American Made
                </div>
                <div className="px-3 py-1 bg-american-orange/20 border border-american-orange/30 rounded text-sm text-white">
                  Built by Everyday Riders
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E - Patent-Pending / American Made Strip */}
      <section style={{ backgroundColor: '#1E1E1E' }} className="relative">
        {/* Brushed metal texture */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, transparent, rgba(209,209,209,0.1) 1px, transparent 2px)'
        }}></div>
        
        <div className="hh-container py-16 relative z-10">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver mb-4">🛠</div>
              <h3 className="text-xl font-semibold text-white mb-3">Patent-Pending Technology</h3>
              <p className="text-primary text-sm leading-relaxed">
                Innovation engineered to support, stabilize, and reduce fatigue.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver mb-4">🇺🇸</div>
              <h3 className="text-xl font-semibold text-white mb-3">American Made</h3>
              <p className="text-primary text-sm leading-relaxed">
                Every HeelHook is built, assembled, and finished in the USA.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver mb-4">🏍</div>
              <h3 className="text-xl font-semibold text-white mb-3">Built By Riders</h3>
              <p className="text-primary text-sm leading-relaxed">
                Designed from real on-road experience, not a lab sketch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F - Lifestyle Image Gallery */}
      <section style={{ backgroundColor: '#101010' }}>
        <div className="hh-container py-16">
          <div className="text-center mb-12">
            <h2 className="mb-4">Tested on Real Roads</h2>
            <p className="text-xl text-primary">From local rides to long hauls, HeelHook is built for the miles ahead.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: "https://images.unsplash.com/photo-1567183128842-c04af276009c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85",
                alt: "Rider cruising at sunset"
              },
              {
                src: "https://images.unsplash.com/photo-1691995456307-053d6c227492?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxjaHJvbWUlMjBtb3RvcmN5Y2xlfGVufDB8fHx8MTc2MDIxODU4N3ww&ixlib=rb-4.1.0&q=85",
                alt: "Close-up of boot on HeelHook"
              },
              {
                src: "https://images.unsplash.com/photo-1750411613610-1e9bf7cd98a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85",
                alt: "Motorcycle on an open road"
              },
              {
                src: "https://images.unsplash.com/photo-1607385543300-91ace173bf77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85",
                alt: "Group of riders at a bike event"
              }
            ].map((image, index) => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden bg-deep-asphalt-smoke">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  style={{ 
                    filter: 'contrast(1.1) saturate(0.9)',
                    borderRadius: '8px'
                  }}
                />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-lg text-primary font-medium">
              Tested on real roads, trusted by riders nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION G - Reviews / Social Proof */}
      <section style={{ backgroundColor: '#181818' }}>
        <div className="hh-container py-16">
          <h2 className="text-center mb-12">What Riders Are Saying</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                rating: 5,
                quote: "HeelHook made my bike feel more stable. My foot stays exactly where I want it.",
                author: "Mark T.",
                meta: "Cruiser Rider"
              },
              {
                rating: 5,
                quote: "Instant comfort difference. Never realized how much fatigue I had until it disappeared.",
                author: "Jess R.",
                meta: "Touring Rider"
              },
              {
                rating: 5,
                quote: "This should come stock on every cruiser. American made and rock solid.",
                author: "Dave L.",
                meta: "V-Twin Owner"
              }
            ].map((review, index) => (
              <div key={index} className="text-center space-y-4 bg-deep-asphalt-smoke/30 p-6 rounded-lg border border-matte-silver/10">
                <div className="text-2xl mb-4">⭐️⭐️⭐️⭐️⭐️</div>
                <blockquote className="text-primary text-lg italic leading-relaxed">
                  "{review.quote}"
                </blockquote>
                <div className="pt-4 border-t border-matte-silver/20">
                  <cite className="text-white font-semibold not-italic">— {review.author}</cite>
                  <p className="text-subtle text-sm mt-1">{review.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H - Final CTA Section */}
      <section id="shop-heelhook" className="relative" style={{ backgroundColor: '#141414' }}>
        {/* Brushed steel texture */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, rgba(209,209,209,0.05) 1px, transparent 2px)'
        }}></div>
        
        {/* Orange edge glow */}
        <div className="absolute inset-0" style={{
          background: `
            linear-gradient(90deg, rgba(255,106,0,0.15) 0%, transparent 20%, transparent 80%, rgba(255,106,0,0.15) 100%),
            linear-gradient(0deg, rgba(255,106,0,0.08) 0%, transparent 30%)
          `
        }}></div>
        
        {/* Light smoke overlay */}
        <div className="absolute inset-0 opacity-30" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.3) 100%)'
        }}></div>
        
        <div className="hh-container py-20 text-center relative z-10">
          <h2 className="mb-6">Ready to Ride Locked In?</h2>
          <p className="text-xl text-primary mb-8 max-w-lg mx-auto leading-relaxed">
            More comfort. More control. More road.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/products"
              className="hh-btn text-lg px-8 py-4"
              data-testid="final-cta-button"
            >
              Shop HeelHook
            </Link>
            <button 
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              className="hh-btn-ghost text-lg px-8 py-4"
            >
              See How It Works
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;