import React from 'react';
import heroImg from '../../assets/hero.png';

const Home: React.FC = () => {
  return (
    <div className="home">
      <h1>Welcome to Velora Finance Manager</h1>
      <p>Simplify and optimize the way you manage your finances.</p>
      <img 
        src={heroImg} 
        alt="Finance management illustration" 
        className="hero-image" 
      />



      
   </div>
  );
};

export default Home;