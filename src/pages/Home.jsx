import React from 'react';
import HeroSection from '../components/HeroSection';

const Home = () => {
  return (
    <main className="container">
      <HeroSection />
      
      {/* Статичний контент для прикладу Home Page */}
      <section style={{ padding: '20px 0' }}>
        <h3>Featured Stones</h3>
        <p>Check out our latest arrivals below.</p>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            {/* Hardcoded card for visual purpose as per Lab 6 requirements (View Only) */}
            <div style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
                <div style={{ height: '120px', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Sample Image
                </div>
                <div style={{ marginTop: '10px' }}>
                    <strong>Sample Diamond</strong>
                    <div>20000 UAH</div>
                </div>
            </div>
             <div style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
                <div style={{ height: '120px', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Ruby Red
                </div>
                <div style={{ marginTop: '10px' }}>
                    <strong>Rare Ruby</strong>
                    <div>15000 UAH</div>
                </div>
            </div>
        </div>
      </section>
    </main>
  );
};

export default Home;