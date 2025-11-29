import React, { useState } from 'react';
import { Shield, CheckCircle, Award, Heart, Users, ArrowRight, Info } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { useAuth } from '../App';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const VeteransDiscount = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    military_branch: '',
    service_years: '',
    discharge_type: '',
    verification_document: ''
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
    
    if (!user) {
      toast.error('Please log in to apply for veterans discount');
      return;
    }

    setSubmitting(true);

    try {
      await axios.post(`${API}/veterans/apply`, formData);
      setSubmitted(true);
      toast.success('Application submitted successfully! We will review and get back to you within 24-48 hours.');
    } catch (error) {
      console.error('Error submitting application:', error);
      toast.error(error.response?.data?.detail || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen" data-testid="veterans-page">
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
              <Shield size={16} className="text-american-orange" />
              <span className="text-sm font-semibold text-american-orange uppercase tracking-wide">Honoring Our Heroes</span>
            </div>
            
            <h1 className="display-font text-5xl md:text-6xl lg:text-7xl mb-6">
              VETERANS
              <span className="block text-american-orange mt-2">DISCOUNT PROGRAM</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-primary max-w-3xl mx-auto leading-relaxed mb-8">
              A special thank you to those who served. Get <span className="text-american-orange font-bold">15% off</span> all HeelHook products 
              with military verification. Because your service deserves recognition.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-matte-silver">
                <CheckCircle size={18} className="text-american-orange" />
                <span>All Branches Welcome</span>
              </div>
              <div className="flex items-center gap-2 text-matte-silver">
                <Shield size={18} className="text-american-orange" />
                <span>Quick Verification</span>
              </div>
              <div className="flex items-center gap-2 text-matte-silver">
                <Heart size={18} className="text-american-orange" />
                <span>Lifetime Discount</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Support Veterans */}
      <section className="hh-container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why We Support Our Veterans
          </h2>
          <p className="text-lg text-text-primary max-w-2xl mx-auto">
            At HeelHook, we believe in giving back to those who've given so much. 
            Many veterans ride, and we want to make your journey more comfortable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">15% Off Forever</h3>
            <p className="text-text-subtle">
              Once verified, you'll receive 15% off all HeelHook products for life. No expiration date.
            </p>
          </div>

          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Giving Back</h3>
            <p className="text-text-subtle">
              A portion of every veteran purchase is donated to organizations supporting veterans and their families.
            </p>
          </div>

          <div className="hh-glass p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-american-orange bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-american-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Community First</h3>
            <p className="text-text-subtle">
              Join a community of veteran riders. Share stories, tips, and adventures with fellow service members.
            </p>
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
                  Apply for Veterans Discount
                </h2>
                <p className="text-text-subtle">
                  Complete the form below to get verified. Process typically takes 24-48 hours.
                </p>
              </div>

              {!user && (
                <div className="mb-8 p-4 bg-american-orange bg-opacity-10 border border-american-orange rounded-xl flex items-start gap-3">
                  <Info size={20} className="text-american-orange flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-text-primary">
                    <strong>Please log in or create an account</strong> to apply for the veterans discount. 
                    This helps us keep track of your application and apply the discount automatically to your account.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Military Branch */}
                <div>
                  <label htmlFor="military_branch" className="block text-sm font-semibold text-white mb-2">
                    Branch of Service *
                  </label>
                  <select
                    id="military_branch"
                    name="military_branch"
                    value={formData.military_branch}
                    onChange={handleChange}
                    required
                    disabled={!user}
                    className="hh-input hh-select w-full"
                  >
                    <option value="">Select Branch</option>
                    <option value="army">U.S. Army</option>
                    <option value="navy">U.S. Navy</option>
                    <option value="air-force">U.S. Air Force</option>
                    <option value="marines">U.S. Marine Corps</option>
                    <option value="coast-guard">U.S. Coast Guard</option>
                    <option value="space-force">U.S. Space Force</option>
                    <option value="national-guard">National Guard</option>
                    <option value="reserves">Reserves</option>
                  </select>
                </div>

                {/* Service Years */}
                <div>
                  <label htmlFor="service_years" className="block text-sm font-semibold text-white mb-2">
                    Years of Service *
                  </label>
                  <input
                    type="text"
                    id="service_years"
                    name="service_years"
                    value={formData.service_years}
                    onChange={handleChange}
                    placeholder="e.g., 2010-2015"
                    required
                    disabled={!user}
                    className="hh-input w-full"
                  />
                </div>

                {/* Discharge Type */}
                <div>
                  <label htmlFor="discharge_type" className="block text-sm font-semibold text-white mb-2">
                    Discharge Type *
                  </label>
                  <select
                    id="discharge_type"
                    name="discharge_type"
                    value={formData.discharge_type}
                    onChange={handleChange}
                    required
                    disabled={!user}
                    className="hh-input hh-select w-full"
                  >
                    <option value="">Select Discharge Type</option>
                    <option value="honorable">Honorable</option>
                    <option value="general">General</option>
                    <option value="medical">Medical</option>
                    <option value="other">Other</option>
                    <option value="active">Currently Active</option>
                  </select>
                </div>

                {/* Verification Document */}
                <div>
                  <label htmlFor="verification_document" className="block text-sm font-semibold text-white mb-2">
                    Verification Document (Optional)
                  </label>
                  <input
                    type="text"
                    id="verification_document"
                    name="verification_document"
                    value={formData.verification_document}
                    onChange={handleChange}
                    placeholder="DD-214 number, VA ID number, or service number"
                    disabled={!user}
                    className="hh-input w-full"
                  />
                  <p className="text-xs text-text-subtle mt-2">
                    Providing a verification document helps speed up the approval process. 
                    You can also upload documents after submitting this form.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!user || submitting}
                  className="hh-btn w-full justify-center py-4 text-lg"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                  <ArrowRight size={20} />
                </button>

                <p className="text-xs text-text-subtle text-center">
                  By submitting this form, you confirm that the information provided is accurate 
                  and you are eligible for veteran benefits.
                </p>
              </form>
            </div>
          ) : (
            <div className="hh-glass p-12 rounded-2xl text-center">
              <div className="w-20 h-20 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Application Submitted!
              </h2>
              <p className="text-lg text-text-primary mb-8">
                Thank you for your service! We've received your application and will review it within 24-48 hours. 
                You'll receive an email once your discount is activated.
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
                Who is eligible for the veterans discount?
              </h3>
              <p className="text-text-subtle">
                All U.S. military veterans, active duty service members, and reservists from all branches 
                (Army, Navy, Air Force, Marines, Coast Guard, Space Force, National Guard) are eligible.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                How long does verification take?
              </h3>
              <p className="text-text-subtle">
                Most applications are reviewed within 24-48 hours. You'll receive an email notification 
                once your discount is approved and activated on your account.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                What documents do I need?
              </h3>
              <p className="text-text-subtle">
                While not required for initial application, having your DD-214, VA ID card, or military ID 
                can speed up verification. You can provide these details in the form or upload them later.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                Can family members use the discount?
              </h3>
              <p className="text-text-subtle">
                The 15% discount is for the verified veteran's personal use. However, purchases made by 
                the veteran can be gifts for family members. Contact us for family member discount inquiries.
              </p>
            </div>

            <div className="hh-glass p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-2">
                Is there a limit on how many times I can use the discount?
              </h3>
              <p className="text-text-subtle">
                No! Once verified, you receive 15% off all HeelHook products for life with no purchase limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hh-container py-16">
        <div className="hh-metallic-gradient rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Thank You for Your Service
          </h2>
          <p className="text-xl text-text-primary mb-8 max-w-2xl mx-auto">
            Questions about the veterans discount program? We're here to help.
          </p>
          <a href="/contact" className="hh-btn inline-flex items-center gap-2">
            Contact Support
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default VeteransDiscount;