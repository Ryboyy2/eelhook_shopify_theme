import React from 'react';

const LiquidBackground = () => {
  return (
    <div 
      className="fixed inset-0 z-0"
      style={{
        background: `
          radial-gradient(1200px 800px at 10% 20%, rgba(255,255,255,0.06), transparent 60%),
          radial-gradient(900px 600px at 80% 0%, rgba(191,195,199,0.08), transparent 70%),
          radial-gradient(800px 700px at 20% 100%, rgba(108,112,120,0.06), transparent 65%),
          linear-gradient(180deg, var(--ink) 0%, var(--graphite) 50%, var(--ink) 100%)
        `,
        filter: 'contrast(1.02) saturate(0.92)',
        animation: 'hh-drift 24s linear infinite'
      }}
    >
      <style jsx>{`
        @keyframes hh-drift {
          0% { background-position: 0 0, 0 0, 0 0, 0 0; }
          50% { background-position: 40px -20px, -30px 25px, 25px 35px, 0 0; }
          100% { background-position: 0 0, 0 0, 0 0, 0 0; }
        }
      `}</style>
    </div>
  );
};

export default LiquidBackground;