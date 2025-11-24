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
      title: 'Ride Longer.\\nRide Stronger.',
      subtitle: 'Premium motorcycle heel support engineered for the long haul.',
      cta: 'Shop HeelHook',
      link: '/products'
    },
    {
      type: 'image',
      image: 'https://images.unsplash.com/photo-1750411613610-1e9bf7cd98a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxtb3RvcmN5Y2xlJTIwaGVlbCUyMHN1cHBvcnR8ZW58MHx8fHwxNzYwMjE4NTY5fDA&ixlib=rb-4.1.0&q=85',
      title: 'Made for\\nEvery Journey',
      subtitle: 'From weekend rides to cross-country adventures.',
      cta: 'Learn More',
      link: '/about'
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
      {/* Hero Section */}
      <section className="relative hh-metallic-gradient">
        <div className="hh-container py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8 animate-fade-in-up">
              <h1 className="display-font leading-none">
                Ride Locked In.
              </h1>
              <p className="text-xl lg:text-2xl text-primary leading-relaxed">
                More comfort. More control. More stability on every ride.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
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
                  alt="HeelHook on Motorcycle"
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
              
              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      idx === currentSlide ? 'bg-matte-silver' : 'bg-steel-blue-tint hover:bg-matte-silver'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Icons Section */}
      <section className="hh-panel">
        <div className="hh-container py-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver">🔧</div>
              <h3 className="text-lg font-semibold text-white">Patent-Pending Technology</h3>
            </div>
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver">🇺🇸</div>
              <h3 className="text-lg font-semibold text-white">100% American Made</h3>
            </div>
            <div className="space-y-4">
              <div className="text-4xl text-matte-silver">🏍️</div>
              <h3 className="text-lg font-semibold text-white">Built By Riders, For Riders</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="hh-container py-16">
        <div className="hh-grid hh-grid-3">
          {benefits.map((benefit, index) => (
            <div key={index} className="hh-glass p-6 text-center animate-fade-in">
              <div className="text-accent mb-4 flex justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-chrome">
                {benefit.title}
              </h3>
              <p className="text-muted">
                {benefit.description}
              </p>
            </div>
          ))}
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

      {/* How It Works */}
      <section className="hh-container py-16">
        <div className="hh-glass p-8">
          <h2 className="text-3xl font-bold text-chrome mb-8 text-center">
            Installs in Minutes
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Position", desc: "Place HeelHook on your motorcycle's footpeg or floorboard" },
              { step: "2", title: "Secure", desc: "Tool-free installation with secure mounting system" },
              { step: "3", title: "Ride", desc: "Experience immediate comfort and reduced fatigue" }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-ink font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-chrome">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Badge */}
      <section className="hh-container py-8">
        <div className="text-center">
          <div className="hh-chip hh-chip-accent inline-flex">
            <span>🤝 Proud partner of </span>
            <a href="https://motorcyclemaniausa.com" className="hh-link font-semibold">
              Motorcycle Mania USA
            </a>
          </div>
        </div>
      </section>

      {/* Veterans CTA */}
      <section className="hh-container py-16">
        <div className="hh-glass p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-bold text-chrome mb-2">
                Giving back to those who ride for us
              </h2>
              <p className="text-muted">
                15% off for U.S. Veterans. A portion of proceeds donated to local veteran organizations.
              </p>
            </div>
            <Link
              to="/veterans"
              className="hh-btn flex-shrink-0"
              data-testid="veterans-cta-button"
            >
              Verify & Redeem
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;