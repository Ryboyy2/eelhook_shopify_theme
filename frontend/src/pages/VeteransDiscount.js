import React from 'react';

const VeteransDiscount = () => {
  return (
    <div className="min-h-screen" data-testid="veterans-page">
      <div className="hh-container py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-chrome mb-6">
            🎖️ Veterans Discount
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Honoring those who served. Get 15% off all HeelHook products with military verification.
          </p>
        </div>
        
        <div className="hh-glass p-8 rounded-2xl text-center">
          <h2 className="text-2xl font-semibold text-chrome mb-4">
            Giving back to those who ride for us
          </h2>
          <p className="text-muted mb-6">
            15% off for U.S. Veterans. A portion of proceeds donated to local veteran organizations.
          </p>
          <p className="text-accent font-semibold">
            Verification system coming soon...
          </p>
        </div>
      </div>
    </div>
  );
};

export default VeteransDiscount;