import React from 'react';
import { Award, Heart, Shield, Users, Wrench, Flag, CheckCircle, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen" data-testid="about-page">
      {/* Hero Section */}
      <section className="hh-metallic-gradient relative py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)'
          }}></div>
        </div>
        
        <div className="hh-container relative z-10">
          <div className="text-center animate-fade-in-up max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-american-orange bg-opacity-10 border border-american-orange mb-6">
              <Flag size={16} className="text-american-orange" />
              <span className="text-sm font-semibold text-american-orange uppercase tracking-wide">Est. 2024 • Made in USA</span>
            </div>
            
            <h1 className="display-font text-5xl md:text-6xl lg:text-7xl mb-6">
              BUILT BY RIDERS,
              <span className="block text-american-orange mt-2">FOR RIDERS</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-primary max-w-3xl mx-auto leading-relaxed">
              HeelHook was born from a simple idea: long rides shouldn't mean uncomfortable rides. 
              We're everyday riders who got tired of heel, knee, and back fatigue stealing the joy from our journeys.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="hh-container py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="hh-glass p-8 rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1558981852-426c6c22a060?w=800&h=600&fit=crop" 
              alt="Motorcycle rider on open road"
              className="w-full h-96 object-cover rounded-xl mb-6"
            />
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              The Story Behind HeelHook
            </h2>
            <div className="space-y-4 text-text-primary text-lg leading-relaxed">
              <p>
                It started on a cross-country ride. Mile 300, somewhere in the Southwest. 
                That familiar ache in the heel, radiating up the leg. We'd tried everything—different 
                boots, insoles, highway pegs—but nothing solved the real problem: our heels were 
                hanging in space.
              </p>
              <p>
                We're not designers or engineers by trade. We're riders. Weekenders, long-haulers, 
                commuters. And we knew there had to be a better way. So we built one.
              </p>
              <p>
                After months of prototyping, testing on real rides, and refining the design, HeelHook 
                was born. A simple, elegant solution to a problem millions of riders face. Ergonomic 
                support that reduces fatigue, installs in seconds, and lasts a lifetime.
              </p>
              <p className="text-american-orange font-semibold">
                Made in America. Built to last. Designed by riders who get it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gunmetal-black py-16">
        <div className="hh-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Mission & Values
            </h2>
            <p className="text-lg text-text-primary max-w-2xl mx-auto">
              Everything we do is guided by a simple principle: make riding better.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="hh-glass p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-american-orange" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Quality First</h3>
              <p className="text-text-subtle">
                Aircraft-grade materials. American manufacturing. Lifetime warranty. We don't cut corners.
              </p>
            </div>

            <div className="hh-glass p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={32} className="text-american-orange" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Rider-Focused</h3>
              <p className="text-text-subtle">
                Built by riders, for riders. Every decision is made with your comfort and experience in mind.
              </p>
            </div>

            <div className="hh-glass p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Flag size={32} className="text-american-orange" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">American Made</h3>
              <p className="text-text-subtle">
                Proudly manufactured in the USA. Supporting American jobs and craftsmanship.
              </p>
            </div>

            <div className="hh-glass p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-american-orange" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Community</h3>
              <p className="text-text-subtle">
                We're more than a company. We're part of the riding community, giving back to those who serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose HeelHook */}
      <section className="hh-container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Riders Choose HeelHook
          </h2>
          <p className="text-lg text-text-primary max-w-2xl mx-auto">
            Thousands of riders have discovered the difference proper heel support makes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="hh-glass p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <Shield size={28} className="text-american-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Built to Last Forever</h3>
                <p className="text-text-subtle">
                  Made from aircraft-grade aluminum with a lifetime warranty. This isn't a temporary 
                  fix—it's a permanent upgrade to your bike.
                </p>
              </div>
            </div>
          </div>

          <div className="hh-glass p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <Wrench size={28} className="text-american-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Install in Seconds</h3>
                <p className="text-text-subtle">
                  No drilling, no permanent modifications, no tools required. Fits most motorcycles 
                  and can be moved between bikes.
                </p>
              </div>
            </div>
          </div>

          <div className="hh-glass p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <Target size={28} className="text-american-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Proven Results</h3>
                <p className="text-text-subtle">
                  Reduces heel, knee, and back fatigue on long rides. Riders report significant 
                  improvement in comfort after 100+ miles.
                </p>
              </div>
            </div>
          </div>

          <div className="hh-glass p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <CheckCircle size={28} className="text-american-orange flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Risk-Free Trial</h3>
                <p className="text-text-subtle">
                  30-day money-back guarantee. If HeelHook doesn't improve your ride, 
                  return it for a full refund. No questions asked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* By The Numbers */}
      <section className="bg-gunmetal-black py-16">
        <div className="hh-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              HeelHook By The Numbers
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-american-orange mb-2">10K+</div>
              <div className="text-text-subtle">Riders Supported</div>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-american-orange mb-2">500K+</div>
              <div className="text-text-subtle">Miles Tested</div>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-american-orange mb-2">100%</div>
              <div className="text-text-subtle">Made in USA</div>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-american-orange mb-2">Lifetime</div>
              <div className="text-text-subtle">Warranty</div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Commitment */}
      <section className="hh-container py-16">
        <div className="hh-glass p-12 rounded-2xl text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            Our Commitment to the Community
          </h2>
          <p className="text-lg text-text-primary mb-8">
            We believe in giving back to those who've given so much. That's why we offer special 
            discounts for veterans and support organizations that help riders in need.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/veterans" className="hh-btn">
              🎖️ Veterans Discount
            </a>
            <a href="/groups" className="hh-btn">
              🏍️ Club Discounts
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hh-container py-16">
        <div className="hh-metallic-gradient rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Ride?
          </h2>
          <p className="text-xl text-text-primary mb-8 max-w-2xl mx-auto">
            Join thousands of riders who've discovered the HeelHook difference.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/products" className="hh-btn">
              Shop Now
            </a>
            <a href="/contact" className="hh-btn-outline">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;