
import "react-responsive-carousel/lib/styles/carousel.min.css";
import React, { useState, useEffect } from "react";
import LoadingSpinner from "../components/LoadingSpinner";


import Slider from "../components/Slider";
import FeatureGroup from "../components/FeatureGroup";
import WhyChoose from "../components/WhyChoose";
import FAQ from "../components/FAQ";
import CustomerFed from "../components/CustomerFed";




const Home = () => {

   const [loading, setLoading] = useState(true); // ✅ define loading state

  useEffect(() => {
    // Simulate data fetching or add actual logic here
    const fetchData = async () => {
      // Simulate delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner />; // ✅ use it safely now
  }

  return (
    <div>
      
      <Slider />
      {/* Featured Groups */}
     <FeatureGroup></FeatureGroup>

     <WhyChoose></WhyChoose>
     <FAQ></FAQ>
     <CustomerFed></CustomerFed>

     

     
    </div>
  );
};

export default Home;
