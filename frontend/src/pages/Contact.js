import React, { useState } from 'react';
import { Mail, MapPin, Clock, Send, MessageCircle, HelpCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitted(true);
      toast.success('Message sent successfully! We will get back to you within 24 hours.');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(error.response?.data?.detail || 'Failed to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen" data-testid="contact-page">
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
              <MessageCircle size={16} className="text-american-orange" />
              <span className="text-sm font-semibold text-american-orange uppercase tracking-wide">We're Here to Help</span>
            </div>
            
            <h1 className="display-font text-5xl md:text-6xl lg:text-7xl mb-6">
              GET IN TOUCH
              <span className="block text-american-orange mt-2">WITH HEELHOOK</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-primary max-w-3xl mx-auto leading-relaxed">
              Questions about our products? Need help with an order? Want to partner with us? 
              We're riders just like you, and we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="hh-container py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
            <p className="text-text-subtle mb-4">
              We typically respond within 24 hours
            </p>
            <a href="mailto:heelhookusa@gmail.com" className="text-american-orange hover:underline font-semibold">
              heelhookusa@gmail.com
            </a>
          </div>

          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Location</h3>
            <p className="text-text-subtle mb-4">
              Proudly designed and manufactured in the USA
            </p>
            <span className="text-american-orange font-semibold">
              🇺🇸 Made in America
            </span>
          </div>

          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Response Time</h3>
            <p className="text-text-subtle mb-4">
              Monday - Friday: Within 24 hours
            </p>
            <span className="text-american-orange font-semibold">
              Weekends: Within 48 hours
            </span>
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="hh-container py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            {!submitted ? (
              <div className="hh-glass p-8 md:p-12 rounded-2xl">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Send Us a Message
                </h2>
                <p className="text-text-subtle mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="hh-input w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="hh-input w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-white mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="hh-input hh-select w-full"
                    >
                      <option value="">Select a subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="order-support">Order Support</option>
                      <option value="technical-support">Technical Support</option>
                      <option value="veterans-discount">Veterans Discount</option>
                      <option value="group-order">Group Order</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      rows="6"
                      required
                      className="hh-input w-full resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="hh-btn w-full justify-center py-4 text-lg"
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                    <Send size={20} />
                  </button>
                </form>
              </div>
            ) : (
              <div className="hh-glass p-12 rounded-2xl text-center">
                <div className="w-20 h-20 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={48} className="text-green-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Message Sent!
                </h2>
                <p className="text-lg text-text-primary mb-8">
                  Thanks for reaching out! We've received your message and will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="hh-btn inline-flex items-center gap-2"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Quick Links & FAQ */}
          <div className="space-y-8">
            <div className="hh-glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <HelpCircle size={24} className="text-american-orange" />
                Quick Answers
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Product Questions?</h4>
                  <p className="text-text-subtle mb-3">
                    Check out our product pages for detailed specifications, installation guides, and FAQs.
                  </p>
                  <a href="/products" className="text-american-orange hover:underline inline-flex items-center gap-1">
                    View Products <ArrowRight size={16} />
                  </a>
                </div>

                <div className="border-t border-industrial-steel pt-6">
                  <h4 className="text-lg font-semibold text-white mb-2">Order Support?</h4>
                  <p className="text-text-subtle mb-3">
                    For order status, shipping info, or returns, please email us with your order number.
                  </p>
                  <a href="mailto:heelhookusa@gmail.com" className="text-american-orange hover:underline inline-flex items-center gap-1">
                    Email Support <ArrowRight size={16} />
                  </a>
                </div>

                <div className="border-t border-industrial-steel pt-6">
                  <h4 className="text-lg font-semibold text-white mb-2">Veterans Discount?</h4>
                  <p className="text-text-subtle mb-3">
                    Active military and veterans receive 15% off. Apply through our veterans page.
                  </p>
                  <a href="/veterans" className="text-american-orange hover:underline inline-flex items-center gap-1">
                    Apply Now <ArrowRight size={16} />
                  </a>
                </div>

                <div className="border-t border-industrial-steel pt-6">
                  <h4 className="text-lg font-semibold text-white mb-2">Group Orders?</h4>
                  <p className="text-text-subtle mb-3">
                    Motorcycle clubs and organizations can get bulk discounts starting at 10% off.
                  </p>
                  <a href="/groups" className="text-american-orange hover:underline inline-flex items-center gap-1">
                    Learn More <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>

            <div className="hh-glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <ShoppingBag size={24} className="text-american-orange" />
                Business Inquiries
              </h3>
              <p className="text-text-subtle mb-4">
                Interested in becoming a dealer, distributor, or partnership opportunity? 
                We'd love to hear from you.
              </p>
              <a href="mailto:heelhookusa@gmail.com?subject=Business Inquiry" className="hh-btn inline-flex items-center gap-2">
                Contact Sales Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hh-container py-16">
        <div className="hh-metallic-gradient rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prefer to Shop Now?
          </h2>
          <p className="text-xl text-text-primary mb-8 max-w-2xl mx-auto">
            Browse our premium motorcycle accessories and experience the HeelHook difference.
          </p>
          <a href="/products" className="hh-btn inline-flex items-center gap-2">
            View All Products
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;