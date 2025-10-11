import React from 'react';

const GroupDiscount = () => {
  return (
    <div className="min-h-screen" data-testid="groups-page">
      <div className="hh-container py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-chrome mb-6">
            🏍️ Group Discounts
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            We're always open to working with motorcycle communities and groups. 
            Submit your group application today to discuss volume discounts.
          </p>
        </div>
        
        <div className="hh-glass p-8 rounded-2xl text-center">
          <h2 className="text-2xl font-semibold text-chrome mb-4">
            Motorcycle Community Partnerships
          </h2>
          <p className="text-muted mb-6">
            Whether you're a riding club, dealership, or motorcycle organization, 
            we want to partner with you to bring HeelHook to your community.
          </p>
          <p className="text-accent font-semibold">
            Group application system coming soon...
          </p>
        </div>
      </div>
    </div>
  );
};

export default GroupDiscount;