import React from 'react';
import BakeryBanner from '../Components/BakeryBanner';
import OurStory from '../Components/OurStory';
import BakeryShowcase from '../Components/BakeryShowcase';  
import ProductShowcase from '../Components/ProductShowcase';
import StoreLocation from '../Components/StoreLocation';
import AppPromotionSection from '../Components/AppPromotionSection';

const HomePage = () => {
  return (
    <>
      <BakeryBanner />
      <OurStory />
      <BakeryShowcase />
      <ProductShowcase />
      <StoreLocation />
      <AppPromotionSection />
    </>
  );
};

export default HomePage;
