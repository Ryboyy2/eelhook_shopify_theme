import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Wrench, Award, Star, CheckCircle, Flag } from 'lucide-react';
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
                  style={{ borderRadius: '8px' }}
                >
                  How It Works
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div 
                className="aspect-square overflow-hidden bg-deep-asphalt-smoke relative shadow-2xl"
                style={{
                  borderRadius: '24px',
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 106, 0, 0.1)'
                }}
              >
                <img
                  src={heroSlides[currentSlide].image}
                  alt="Motorcycle with HeelHook installed on the foot peg"
                  className="w-full h-full object-cover"
                  style={{
                    filter: 'contrast(1.2) brightness(1.1) saturate(1.1)'
                  }}
                />
                {/* Enhanced glow frame */}
                <div className="absolute inset-0 rounded-3xl" style={{
                  boxShadow: 'inset 0 0 40px rgba(255, 106, 0, 0.15)'
                }}></div>
                {/* Spotlight effect */}
                <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-gunmetal-black opacity-20"></div>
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
              <div className="text-matte-silver mb-4">
                <Wrench size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-white">Patent-Pending Technology</h3>
              <p className="text-sm text-primary">Engineered to stabilize your heel and reduce fatigue.</p>
            </div>
            <div className="space-y-4">
              <div className="text-matte-silver mb-4 flex justify-center">
                <svg width="48" height="32" viewBox="0 0 48 32" fill="currentColor" className="mx-auto">
                  {/* USA Flag in matte silver */}
                  <rect width="48" height="32" fill="currentColor" opacity="0.9"/>
                  <rect width="20" height="14" fill="currentColor" opacity="0.7"/>
                  {/* Stripes */}
                  <rect y="2" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  <rect y="6" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  <rect y="10" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  <rect y="18" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  <rect y="22" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  <rect y="26" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  <rect y="30" width="48" height="2" fill="currentColor" opacity="0.6"/>
                  {/* Stars represented as small rectangles */}
                  <rect x="2" y="2" width="1" height="1" fill="currentColor"/>
                  <rect x="5" y="2" width="1" height="1" fill="currentColor"/>
                  <rect x="8" y="2" width="1" height="1" fill="currentColor"/>
                  <rect x="11" y="2" width="1" height="1" fill="currentColor"/>
                  <rect x="14" y="2" width="1" height="1" fill="currentColor"/>
                  <rect x="17" y="2" width="1" height="1" fill="currentColor"/>
                  <rect x="2" y="5" width="1" height="1" fill="currentColor"/>
                  <rect x="5" y="5" width="1" height="1" fill="currentColor"/>
                  <rect x="8" y="5" width="1" height="1" fill="currentColor"/>
                  <rect x="11" y="5" width="1" height="1" fill="currentColor"/>
                  <rect x="14" y="5" width="1" height="1" fill="currentColor"/>
                  <rect x="17" y="5" width="1" height="1" fill="currentColor"/>
                  <rect x="2" y="8" width="1" height="1" fill="currentColor"/>
                  <rect x="5" y="8" width="1" height="1" fill="currentColor"/>
                  <rect x="8" y="8" width="1" height="1" fill="currentColor"/>
                  <rect x="11" y="8" width="1" height="1" fill="currentColor"/>
                  <rect x="14" y="8" width="1" height="1" fill="currentColor"/>
                  <rect x="17" y="8" width="1" height="1" fill="currentColor"/>
                  <rect x="2" y="11" width="1" height="1" fill="currentColor"/>
                  <rect x="5" y="11" width="1" height="1" fill="currentColor"/>
                  <rect x="8" y="11" width="1" height="1" fill="currentColor"/>
                  <rect x="11" y="11" width="1" height="1" fill="currentColor"/>
                  <rect x="14" y="11" width="1" height="1" fill="currentColor"/>
                  <rect x="17" y="11" width="1" height="1" fill="currentColor"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">100% American Made</h3>
              <p className="text-sm text-primary">Designed, manufactured, and finished in the United States.</p>
            </div>
            <div className="space-y-4">
              <div className="text-matte-silver mb-4">
                <Shield size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-white">Built By Riders — For Riders</h3>
              <p className="text-sm text-primary">Created from real on-road frustration and thousands of miles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B - Expanded Benefits */}
      <section style={{ backgroundColor: '#1E1E1E' }} className="border-t border-matte-silver border-opacity-10">
        <div className="hh-container py-16">
          <h2 className="text-center mb-12">Why Riders Choose HeelHook</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-matte-silver flex items-center justify-center">
                  <CheckCircle size={28} className="text-matte-silver" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Reduce Foot Fatigue</h3>
              <p className="text-sm text-primary leading-relaxed">
                Keeps your heel supported so your foot doesn't drift or hover on long rides.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-matte-silver flex items-center justify-center">
                  <CheckCircle size={28} className="text-matte-silver" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">More Stability at Speed</h3>
              <p className="text-sm text-primary leading-relaxed">
                Consistent foot placement translates into more control at highway speeds.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-matte-silver flex items-center justify-center">
                  <CheckCircle size={28} className="text-matte-silver" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Natural Riding Position</h3>
              <p className="text-sm text-primary leading-relaxed">
                Ergonomic cradle that supports a comfortable, neutral foot position.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-matte-silver flex items-center justify-center">
                  <CheckCircle size={28} className="text-matte-silver" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Rugged & Simple</h3>
              <p className="text-sm text-primary leading-relaxed">
                No electronics. No maintenance. Just a strong, road-ready design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Removed - replaced with new sections per brand guidelines */}

      {/* Product showcase moved to dedicated Products page */}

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
              <div className="text-matte-silver mb-4">
                <Wrench size={56} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Patent-Pending Technology</h3>
              <p className="text-primary text-sm leading-relaxed">
                Innovation engineered to support, stabilize, and reduce fatigue.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-matte-silver mb-4 flex justify-center">
                <svg width="56" height="37" viewBox="0 0 56 37" fill="currentColor" className="mx-auto">
                  {/* USA Flag in matte silver - larger version */}
                  <rect width="56" height="37" fill="currentColor" opacity="0.9"/>
                  <rect width="23" height="16" fill="currentColor" opacity="0.7"/>
                  {/* Stripes */}
                  <rect y="2" width="56" height="2.5" fill="currentColor" opacity="0.6"/>
                  <rect y="7" width="56" height="2.5" fill="currentColor" opacity="0.6"/>
                  <rect y="12" width="56" height="2.5" fill="currentColor" opacity="0.6"/>
                  <rect y="21" width="56" height="2.5" fill="currentColor" opacity="0.6"/>
                  <rect y="26" width="56" height="2.5" fill="currentColor" opacity="0.6"/>
                  <rect y="31" width="56" height="2.5" fill="currentColor" opacity="0.6"/>
                  <rect y="35" width="56" height="2" fill="currentColor" opacity="0.6"/>
                  {/* Stars represented as small rectangles */}
                  <rect x="2" y="2" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="6" y="2" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="10" y="2" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="14" y="2" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="18" y="2" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="2" y="6" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="6" y="6" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="10" y="6" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="14" y="6" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="18" y="6" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="2" y="10" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="6" y="10" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="10" y="10" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="14" y="10" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="18" y="10" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="2" y="14" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="6" y="14" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="10" y="14" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="14" y="14" width="1.5" height="1.5" fill="currentColor"/>
                  <rect x="18" y="14" width="1.5" height="1.5" fill="currentColor"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">American Made</h3>
              <p className="text-primary text-sm leading-relaxed">
                Every HeelHook is built, assembled, and finished in the USA.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-matte-silver mb-4">
                <Shield size={56} className="mx-auto" />
              </div>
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
              <div 
                key={index} 
                className="text-center space-y-4 bg-deep-asphalt-smoke/30 p-6 rounded-lg"
                style={{
                  border: '1px solid rgba(209, 209, 209, 0.08)',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3), 0 2px 10px rgba(0, 0, 0, 0.2)'
                }}
              >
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
        
        {/* Enhanced orange edge glow */}
        <div className="absolute inset-0" style={{
          background: `
            linear-gradient(90deg, rgba(255,106,0,0.25) 0%, transparent 15%, transparent 85%, rgba(255,106,0,0.25) 100%),
            linear-gradient(0deg, rgba(255,106,0,0.15) 0%, transparent 25%),
            linear-gradient(180deg, rgba(255,106,0,0.10) 0%, transparent 25%)
          `
        }}></div>
        
        {/* Light smoke overlay */}
        <div className="absolute inset-0 opacity-30" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.3) 100%)'
        }}></div>
        
        <div className="hh-container py-24 text-center relative z-10">
          <h2 className="mb-6">Ready to Ride Locked In?</h2>
          <p className="text-xl text-primary mb-8 max-w-lg mx-auto leading-relaxed">
            More comfort. More control. More road.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/products"
              className="hh-btn text-xl px-12 py-5"
              data-testid="final-cta-button"
              style={{
                boxShadow: '0 0 40px rgba(255, 106, 0, 0.3), 0 10px 30px rgba(0, 0, 0, 0.4)'
              }}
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