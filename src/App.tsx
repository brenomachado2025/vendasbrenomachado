import React from 'react';
import Header from './components/Header';
import MyStory from './components/MyStory';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <MyStory />
      <SocialProof />
      <Services />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;