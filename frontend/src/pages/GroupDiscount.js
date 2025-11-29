import React, { useState } from 'react';
import { Users, CheckCircle, Award, TrendingDown, Package, ArrowRight, Info, DollarSign } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { useAuth } from '../App';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const GroupDiscount = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    organization_name: '',
    organization_type: '',
    contact_name: '',
    contact_email: '',
    contact_phone: '',
    num_members: '',
    estimated_order_quantity: '',
    additional_info: ''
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
      await axios.post(`${API}/groups/apply`, formData);
      setSubmitted(true);
      toast.success('Application submitted successfully! We will contact you within 24-48 hours to discuss pricing.');
    } catch (error) {
      console.error('Error submitting application:', error);
      toast.error(error.response?.data?.detail || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen" data-testid="groups-page">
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
              <Users size={16} className="text-american-orange" />
              <span className="text-sm font-semibold text-american-orange uppercase tracking-wide">Ride Together, Save Together</span>
            </div>
            
            <h1 className="display-font text-5xl md:text-6xl lg:text-7xl mb-6">
              MOTORCYCLE CLUB
              <span className="block text-american-orange mt-2">GROUP DISCOUNTS</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-primary max-w-3xl mx-auto leading-relaxed mb-8">
              Special pricing for motorcycle clubs, riding groups, and dealerships. The more you order, the more you save. 
              <span className="text-american-orange font-bold"> Get up to 25% off</span> on bulk orders.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-matte-silver">
                <TrendingDown size={18} className="text-american-orange" />
                <span>Volume Pricing</span>
              </div>
              <div className="flex items-center gap-2 text-matte-silver">
                <Package size={18} className="text-american-orange" />
                <span>Bulk Orders Welcome</span>
              </div>
              <div className="flex items-center gap-2 text-matte-silver">
                <Award size={18} className="text-american-orange" />
                <span>Custom Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Group Ordering */}
      <section className="hh-container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Benefits of Group Ordering
          </h2>
          <p className="text-lg text-text-primary max-w-2xl mx-auto">
            Whether you're a riding club, dealership, or motorcycle organization, 
            we offer special pricing to outfit your entire crew.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingDown size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Volume Discounts</h3>
            <p className="text-text-subtle">
              Save 10-25% based on order quantity. The more you buy, the more you save. 
              Discounts apply to all HeelHook products.
            </p>
          </div>

          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Flexible Options</h3>
            <p className="text-text-subtle">
              Mix and match products and finishes. Split shipments or single delivery. 
              Custom packaging available for clubs.
            </p>
          </div>

          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Easy Ordering</h3>
            <p className="text-text-subtle">
              Simple group ordering process. One invoice, multiple payment options. 
              Dedicated support for large orders.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="hh-container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Volume Pricing Tiers
          </h2>
          <p className="text-lg text-text-primary max-w-2xl mx-auto">
            Transparent pricing based on order quantity
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="hh-glass p-8 rounded-2xl border-2 border-steel-blue-tint">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Small Groups</h3>
              <p className="text-text-subtle">5-9 units</p>
            </div>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-american-orange mb-2">10%</div>
              <p className="text-text-subtle">OFF</p>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Perfect for small riding clubs</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Standard shipping</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Email support</span>
              </li>
            </ul>
          </div>

          <div className="hh-glass p-8 rounded-2xl border-2 border-american-orange relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-american-orange text-white px-4 py-1 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Medium Groups</h3>
              <p className="text-text-subtle">10-24 units</p>
            </div>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-american-orange mb-2">15%</div>
              <p className="text-text-subtle">OFF</p>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Great for clubs & groups</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Free shipping</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Priority support</span>
              </li>
            </ul>
          </div>

          <div className="hh-glass p-8 rounded-2xl border-2 border-steel-blue-tint">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Large Groups</h3>
              <p className="text-text-subtle">25+ units</p>
            </div>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-american-orange mb-2">25%</div>
              <p className="text-text-subtle">OFF</p>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Dealerships & large clubs</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Free expedited shipping</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Dedicated account manager</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={20} className="text-american-orange mt-0.5 flex-shrink-0" />
                <span className="text-text-primary">Custom packaging options</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="hh-container py-16">
        <div className="max-w-3xl mx-auto">
          {!submitted ? (
            <div className="hh-glass p-8 md:p-12 rounded-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Apply for Group Discount
                </h2>
                <p className="text-text-subtle">
                  Fill out the form below and we'll get back to you within 24-48 hours with a custom quote.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Organization Name */}
                <div>
                  <label htmlFor="organization_name" className="block text-sm font-semibold text-white mb-2">
                    Organization/Club Name *
                  </label>
                  <input
                    type="text"
                    id="organization_name"
                    name="organization_name"
                    value={formData.organization_name}
                    onChange={handleChange}
                    placeholder="e.g., Iron Riders MC"
                    required
                    className="hh-input w-full"
                  />
                </div>

                {/* Organization Type */}
                <div>
                  <label htmlFor="organization_type" className="block text-sm font-semibold text-white mb-2">
                    Organization Type *
                  </label>
                  <select
                    id="organization_type"
                    name="organization_type"
                    value={formData.organization_type}
                    onChange={handleChange}
                    required
                    className="hh-input hh-select w-full"
                  >
                    <option value="">Select Type</option>
                    <option value="riding-club">Riding Club / MC</option>
                    <option value="dealership">Motorcycle Dealership</option>
                    <option value="tour-company">Tour Company</option>
                    <option value="rental">Rental Company</option>
                    <option value="corporate">Corporate Group</option>
                    <option value="event">Event Organizer</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Contact Name */}
                <div>
                  <label htmlFor="contact_name" className="block text-sm font-semibold text-white mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    id="contact_name"
                    name="contact_name"
                    value={formData.contact_name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="hh-input w-full"
                  />
                </div>

                {/* Contact Email */}
                <div>
                  <label htmlFor="contact_email" className="block text-sm font-semibold text-white mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    id="contact_email"
                    name="contact_email"
                    value={formData.contact_email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="hh-input w-full"
                  />
                </div>

                {/* Contact Phone */}
                <div>
                  <label htmlFor="contact_phone" className="block text-sm font-semibold text-white mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    id="contact_phone"
                    name="contact_phone"
                    value={formData.contact_phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="hh-input w-full"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Number of Members */}
                  <div>
                    <label htmlFor="num_members" className="block text-sm font-semibold text-white mb-2">
                      Number of Members *
                    </label>
                    <input
                      type="number"
                      id="num_members"
                      name="num_members"
                      value={formData.num_members}
                      onChange={handleChange}
                      placeholder="e.g., 15"
                      required
                      min="1"
                      className="hh-input w-full"
                    />
                  </div>

                  {/* Estimated Order Quantity */}
                  <div>
                    <label htmlFor="estimated_order_quantity" className="block text-sm font-semibold text-white mb-2">
                      Estimated Order Quantity *
                    </label>
                    <input
                      type="number"
                      id="estimated_order_quantity"
                      name="estimated_order_quantity"
                      value={formData.estimated_order_quantity}
                      onChange={handleChange}
                      placeholder="e.g., 12"
                      required
                      min="5"
                      className="hh-input w-full"
                    />
                  </div>
                </div>

                {/* Additional Info */}
                <div>
                  <label htmlFor="additional_info" className="block text-sm font-semibold text-white mb-2">
                    Additional Information
                  </label>
                  <textarea
                    id="additional_info"
                    name="additional_info"
                    value={formData.additional_info}
                    onChange={handleChange}
                    placeholder="Tell us about your organization, preferred products, delivery timeline, or any special requirements..."
                    rows="4"
                    className="hh-input w-full resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="hh-btn w-full justify-center py-4 text-lg"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                  <ArrowRight size={20} />
                </button>

                <p className="text-xs text-text-subtle text-center">
                  By submitting this form, you agree to be contacted regarding group pricing and orders.
                </p>
              </form>
            </div>
          ) : (
            <div className="hh-glass p-12 rounded-2xl text-center">
              <div className="w-20 h-20 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Application Received!
              </h2>
              <p className="text-lg text-text-primary mb-8">
                Thank you for your interest! We'll review your application and contact you within 24-48 hours 
                with a custom quote and next steps.
              </p>
              <a href="/products" className="hh-btn inline-flex items-center gap-2">
                Browse Products
                <ArrowRight size={20} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="hh-container py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                What is the minimum order quantity for group discounts?
              </h3>
              <p className="text-text-subtle">
                Group discounts start at 5 units (10% off). You can mix and match different products 
                and finishes to reach the minimum quantity.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                How long does the approval process take?
              </h3>
              <p className="text-text-subtle">
                Most applications are reviewed within 24-48 hours. We'll send you a custom quote 
                via email with pricing details and ordering instructions.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                Can we split the order among members?
              </h3>
              <p className="text-text-subtle">
                Yes! We can ship to multiple addresses or deliver in bulk to one location. 
                Payment can be made individually or as a group. We're flexible!
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                Do dealerships get special pricing?
              </h3>
              <p className="text-text-subtle">
                Yes, we offer special wholesale pricing for authorized dealerships and retailers. 
                Contact us for dealer program details and requirements.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                Can we get custom branding or packaging?
              </h3>
              <p className="text-text-subtle">
                For orders of 50+ units, we can discuss custom packaging options including club logos. 
                Contact us with your requirements for pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hh-container py-16">
        <div className="hh-metallic-gradient rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Outfit Your Crew?
          </h2>
          <p className="text-xl text-text-primary mb-8 max-w-2xl mx-auto">
            Questions about group ordering? Our team is here to help.
          </p>
          <a href="/contact" className="hh-btn inline-flex items-center gap-2">
            Contact Sales Team
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default GroupDiscount;